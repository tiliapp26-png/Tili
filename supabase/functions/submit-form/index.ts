// submit-form: one endpoint for every form on the site.
// Validates, stores in public.form_submissions (categorized by topic) and emails the owner
// with a "[Tili · <topic>]" subject so the inbox can be filtered/labelled per topic.
import { adminClient, emailOwner, json, preflight, requestUser, TOPIC_LABELS } from "../_shared/http.ts";

const recent = new Map<string, number[]>(); // best-effort per-IP rate limit (per instance)

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

Deno.serve(async (req) => {
  const early = preflight(req);
  if (early) return early;
  const origin = req.headers.get("Origin");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (hits.length >= 8) return json({ error: "נשלחו יותר מדי פניות. נסו שוב בעוד כמה דקות." }, 429, origin);
  recent.set(ip, [...hits, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "תוכן הבקשה אינו תקין." }, 400, origin);
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (str(body.website_hp, 200)) return json({ ok: true }, 200, origin);

  const topic = str(body.topic, 40);
  if (!(topic in TOPIC_LABELS)) return json({ error: "נושא הפנייה אינו תקין." }, 400, origin);
  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const phone = str(body.phone, 40);
  const subject = str(body.subject, 200);
  const message = str(body.message, 5000);
  const pageUrl = str(body.pageUrl, 500);
  const fields = typeof body.fields === "object" && body.fields !== null ? body.fields as Record<string, unknown> : {};

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "כתובת האימייל אינה תקינה." }, 400, origin);
  }
  if (!message && Object.keys(fields).length === 0) {
    return json({ error: "הפנייה ריקה." }, 400, origin);
  }

  const user = await requestUser(req);
  const db = adminClient();
  const { data: row, error } = await db.from("form_submissions").insert({
    topic, name, email: email || user?.email || null, phone, subject, message,
    payload: fields, page_url: pageUrl, user_id: user?.id ?? null,
  }).select("id").single();
  if (error) {
    console.error("insert failed", error.message);
    return json({ error: "לא הצלחנו לשמור את הפנייה. נסו שוב בעוד רגע." }, 500, origin);
  }

  const extra = Object.entries(fields).map(([k, v]) => [k, typeof v === "object" ? JSON.stringify(v) : v] as [string, unknown]);
  const emailed = await emailOwner({
    topic,
    subject: subject || name || email || "פנייה חדשה",
    replyTo: email || user?.email,
    rows: [
      ["שם", name], ["אימייל", email || user?.email], ["טלפון", phone], ["נושא", subject],
      ["הודעה", message], ...extra, ["עמוד", pageUrl], ["משתמש רשום", user?.email], ["מזהה פנייה", row.id],
    ],
  });
  if (emailed) await db.from("form_submissions").update({ emailed: true }).eq("id", row.id);

  return json({ ok: true, id: row.id }, 200, origin);
});
