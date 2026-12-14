// tuli-ai: Tili's site assistant, streamed to the site as Server-Sent Events ({t} chunks, then {done}).
// Runs on Google Gemini (GEMINI_API_KEY; model TULI_GEMINI_MODEL, default gemini-flash-latest) with the
// whole-site knowledge base as its system instruction. If only ANTHROPIC_API_KEY is set, it runs on Claude.
// Free users get a few site-help messages a day; Pro users get full trip planning.
import Anthropic from "npm:@anthropic-ai/sdk";
import { adminClient, corsHeaders, json, preflight, requestUser } from "../_shared/http.ts";
import { FREE_MODE_NOTE, TULI_SYSTEM } from "./knowledge.ts";

const FREE_DAILY = Number(Deno.env.get("TULI_FREE_DAILY") ?? 5);
const PRO_DAILY = Number(Deno.env.get("TULI_PRO_DAILY") ?? 80);
const GEMINI_KEY = Deno.env.get("GEMINI_API_KEY");
const GEMINI_MODEL = Deno.env.get("TULI_GEMINI_MODEL") ?? "gemini-flash-latest";
// The free tier sometimes queues the stronger models for minutes; if the reply has not started by then,
// Tuli answers from the fast model instead of leaving the user waiting.
const GEMINI_FAST_MODEL = Deno.env.get("TULI_GEMINI_FAST_MODEL") ?? "gemini-flash-lite-latest";
const FIRST_TOKEN_MS = Number(Deno.env.get("TULI_FIRST_TOKEN_MS") ?? 15000);
const REFUSAL = "\nאין לי אפשרות לעזור בזה. אפשר לפנות לצוות Tili בטופס צור קשר.";

type Msg = { role: "user" | "assistant"; text: string };

Deno.serve(async (req) => {
  const early = preflight(req);
  if (early) return early;
  const origin = req.headers.get("Origin");

  const user = await requestUser(req);
  if (!user) return json({ error: "התחברו כדי לשוחח עם טולי.", code: "login_required" }, 401, origin);
  if (!GEMINI_KEY && !Deno.env.get("ANTHROPIC_API_KEY")) return json({ error: "טולי עדיין לא הופעלה בשרת." }, 503, origin);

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

  const planNote = isPro ? "המשתמש מנוי Tili Pro: עזרי בתכנון מלא." : FREE_MODE_NOTE;
  const remaining = Math.max(0, limit - used - 1);
  const encoder = new TextEncoder();
  const controllerAbort = new AbortController();
  const body = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      try {
        if (GEMINI_KEY) {
          await streamGeminiWithFallback(messages, planNote, (t) => send({ t }), controllerAbort.signal);
        } else {
          await streamClaude(messages, planNote, (t) => send({ t }), controllerAbort.signal);
        }
        send({ done: true, remaining, pro: !!isPro });
      } catch (err) {
        console.error("tuli stream failed", err instanceof Error ? err.message.slice(0, 200) : "unknown");
        send({ error: "טולי לא זמינה כרגע. נסו שוב בעוד רגע." });
      } finally {
        controller.close();
      }
    },
    cancel() { controllerAbort.abort(); },
  });

  const headers = corsHeaders(origin);
  headers.set("Content-Type", "text/event-stream; charset=utf-8");
  headers.set("Cache-Control", "no-cache");
  return new Response(body, { status: 200, headers });
});

/** Gemini: streamGenerateContent as SSE; each event carries candidates[0].content.parts[].text. */
class SlowStart extends Error {}

async function streamGeminiWithFallback(messages: Msg[], planNote: string, emit: (t: string) => void, signal: AbortSignal) {
  if (GEMINI_FAST_MODEL === GEMINI_MODEL || !(FIRST_TOKEN_MS > 0)) return streamGemini(GEMINI_MODEL, messages, planNote, emit, signal);
  let started = false;
  const attempt = new AbortController();
  const onAbort = () => attempt.abort();
  signal.addEventListener("abort", onAbort);
  const timer = setTimeout(() => { if (!started) attempt.abort(new SlowStart()); }, FIRST_TOKEN_MS);
  try {
    await streamGemini(GEMINI_MODEL, messages, planNote, (t) => { started = true; emit(t); }, attempt.signal);
  } catch (err) {
    // Only a reply that never started is retried: a half-sent answer must not be repeated.
    if (started || signal.aborted) throw err;
    console.warn("tuli-ai: main model slow or failed, using fast model", err instanceof SlowStart ? "slow" : String(err).slice(0, 120));
    await streamGemini(GEMINI_FAST_MODEL, messages, planNote, emit, signal);
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", onAbort);
  }
}

async function streamGemini(model: string, messages: Msg[], planNote: string, emit: (t: string) => void, signal: AbortSignal) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`,
    {
      method: "POST",
      signal,
      headers: { "x-goog-api-key": GEMINI_KEY!, "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `${TULI_SYSTEM}\n\n${planNote}` }] },
        contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.text.trim() }] })),
        // Chat wants a quick, complete answer: little thinking, so the output budget goes to the reply.
        generationConfig: { maxOutputTokens: 2048, temperature: 0.7, thinkingConfig: { thinkingLevel: Deno.env.get("TULI_THINKING") ?? "low" } },
      }),
    },
  );
  if (!res.ok || !res.body) throw new Error(`gemini ${res.status}: ${(await res.text().catch(() => "")).slice(0, 160)}`);
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "", blocked = false;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += value;
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (!line.startsWith("data:")) continue;
      let ev: { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] }; finishReason?: string }[]; promptFeedback?: { blockReason?: string } };
      try { ev = JSON.parse(line.slice(5)); } catch { continue; }
      if (ev.promptFeedback?.blockReason) blocked = true;
      const cand = ev.candidates?.[0];
      for (const part of cand?.content?.parts ?? []) if (part.text && !part.thought) emit(part.text);
      if (cand?.finishReason && /SAFETY|PROHIBITED|BLOCKLIST|SPII/.test(cand.finishReason)) blocked = true;
    }
  }
  if (blocked) emit(REFUSAL);
}

/** Claude fallback (when only ANTHROPIC_API_KEY is set): the knowledge base is prompt-cached. */
async function streamClaude(messages: Msg[], planNote: string, emit: (t: string) => void, signal: AbortSignal) {
  const client = new Anthropic(); // reads ANTHROPIC_API_KEY
  const stream = client.messages.stream({
    model: Deno.env.get("TULI_MODEL") ?? "claude-opus-5-5",
    max_tokens: 2000,
    output_config: { effort: "low" }, // chat: fast, short answers
    system: [
      { type: "text", text: TULI_SYSTEM, cache_control: { type: "ephemeral" } },
      { type: "text", text: planNote },
    ],
    messages: messages.map((m) => ({ role: m.role, content: m.text.trim() })),
  });
  signal.addEventListener("abort", () => stream.abort());
  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") emit(event.delta.text);
  }
  const final = await stream.finalMessage();
  if (final.stop_reason === "refusal") emit(REFUSAL);
}
