// tuli-ai: Tili's site assistant. Claude (streamed as Server-Sent Events) with the whole-site
// knowledge base as a prompt-cached system prompt. Free users get a few site-help messages a day;
// Pro users get full trip planning. Set ANTHROPIC_API_KEY (and optionally TULI_MODEL) as secrets.
import Anthropic from "npm:@anthropic-ai/sdk";
import { adminClient, corsHeaders, json, preflight, requestUser } from "../_shared/http.ts";
import { FREE_MODE_NOTE, TULI_SYSTEM } from "./knowledge.ts";

const FREE_DAILY = Number(Deno.env.get("TULI_FREE_DAILY") ?? 5);
const PRO_DAILY = Number(Deno.env.get("TULI_PRO_DAILY") ?? 80);
const client = new Anthropic(); // reads ANTHROPIC_API_KEY

type Msg = { role: "user" | "assistant"; text: string };

Deno.serve(async (req) => {
  const early = preflight(req);
  if (early) return early;
  const origin = req.headers.get("Origin");

  const user = await requestUser(req);
  if (!user) return json({ error: "התחברו כדי לשוחח עם טולי.", code: "login_required" }, 401, origin);
  if (!Deno.env.get("ANTHROPIC_API_KEY")) return json({ error: "טולי עדיין לא הופעלה בשרת." }, 503, origin);

  let payload: { messages?: unknown };
  try { payload = await req.json(); } catch { return json({ error: "בקשה לא תקינה." }, 400, origin); }
  const raw = Array.isArray(payload.messages) ? payload.messages.slice(-14) : [];
  const messages = raw.filter((m): m is Msg =>
    !!m && typeof m === "object" && ((m as Msg).role === "user" || (m as Msg).role === "assistant") &&
    typeof (m as Msg).text === "string" && (m as Msg).text.trim().length > 0 && (m as Msg).text.length <= 1500
  );
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return json({ error: "ההודעה ריקה או לא תקינה." }, 400, origin);
  }
  while (messages[0]?.role !== "user") messages.shift(); // API requires the first turn to be the user's

  // Entitlement + daily quota (server-side; the client cannot bypass it).
  const db = adminClient();
  const { data: isPro } = await db.rpc("is_pro_active", { uid: user.id });
  const today = new Date().toISOString().slice(0, 10);
  const { data: usage } = await db.from("ai_usage").select("messages").eq("user_id", user.id).eq("day", today).maybeSingle();
  const used = usage?.messages ?? 0;
  const limit = isPro ? PRO_DAILY : FREE_DAILY;
  if (used >= limit) {
    return json({
      error: isPro ? "הגעתם למכסת ההודעות היומית. נתראה מחר!" : `ניצלתם את ${FREE_DAILY} שאלות העזרה של היום. עם Tili Pro טולי זמינה לתכנון מלא.`,
      code: isPro ? "daily_limit" : "pro_required",
    }, 429, origin);
  }
  await db.from("ai_usage").upsert({ user_id: user.id, day: today, messages: used + 1 });

  const stream = client.messages.stream({
    model: Deno.env.get("TULI_MODEL") ?? "claude-opus-5-5",
    max_tokens: 2000,
    output_config: { effort: "low" }, // chat: fast, short answers
    // Stable knowledge first and cached; the per-plan note comes after the breakpoint.
    system: [
      { type: "text", text: TULI_SYSTEM, cache_control: { type: "ephemeral" } },
      { type: "text", text: isPro ? "המשתמש מנוי Tili Pro: עזרי בתכנון מלא." : FREE_MODE_NOTE },
    ],
    messages: messages.map((m) => ({ role: m.role, content: m.text.trim() })),
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") send({ t: event.delta.text });
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") send({ t: "\nאין לי אפשרות לעזור בזה. אפשר לפנות לצוות Tili בטופס צור קשר." });
        send({ done: true, remaining: Math.max(0, limit - used - 1), pro: !!isPro });
      } catch (err) {
        console.error("tuli stream failed", err instanceof Error ? err.name : "unknown");
        send({ error: "טולי לא זמינה כרגע. נסו שוב בעוד רגע." });
      } finally {
        controller.close();
      }
    },
    cancel() { stream.abort(); },
  });

  const headers = corsHeaders(origin);
  headers.set("Content-Type", "text/event-stream; charset=utf-8");
  headers.set("Cache-Control", "no-cache");
  return new Response(body, { status: 200, headers });
});
