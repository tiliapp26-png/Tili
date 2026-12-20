// Shared helpers for Tili Edge Functions: CORS, JSON responses, admin client, email.
import { createClient, type SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";

export const allowedOrigins = (Deno.env.get("TILI_ALLOWED_ORIGINS") ??
  Deno.env.get("TULI_AI_ALLOWED_ORIGINS") ??
  "https://tiliapp.co.il,https://www.tiliapp.co.il,https://tiliapp.vercel.app,http://localhost:5173,http://localhost:5174,http://127.0.0.1:5173")
  .split(",").map((o) => o.trim()).filter(Boolean);

// Vercel preview deployments of this project, e.g. https://tiliapp-2yavh6t4y-tili-app.vercel.app
const PREVIEW_ORIGIN = /^https:\/\/tiliapp-[a-z0-9]+-tili-app\.vercel\.app$/;

export function isAllowedOrigin(origin: string): boolean {
  return allowedOrigins.includes(origin) || PREVIEW_ORIGIN.test(origin);
}

export function corsHeaders(origin: string | null): Headers {
  const h = new Headers({ Vary: "Origin" });
  if (origin && isAllowedOrigin(origin)) {
    h.set("Access-Control-Allow-Origin", origin);
    h.set("Access-Control-Allow-Headers", "authorization, x-client-info, apikey, content-type");
    h.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  }
  return h;
}

export function json(body: unknown, status: number, origin: string | null): Response {
  const h = corsHeaders(origin);
  h.set("Content-Type", "application/json; charset=utf-8");
  return new Response(JSON.stringify(body), { status, headers: h });
}

/** Handles OPTIONS + origin check. Returns a Response to send back early, or null to continue. */
export function preflight(req: Request): Response | null {
  const origin = req.headers.get("Origin");
  if (origin && !isAllowedOrigin(origin)) return new Response("Origin not allowed", { status: 403 });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
  if (req.method !== "POST") return json({ error: "שיטת הבקשה אינה נתמכת." }, 405, origin);
  return null;
}

export function adminClient(): SupabaseClient {
  return createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** The signed-in user behind the request's Authorization header, or null. */
export async function requestUser(req: Request) {
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data } = await adminClient().auth.getUser(token);
  return data.user ?? null;
}

// Topic → Hebrew label used in the email subject tag, e.g. "[Tili · עסק חדש]".
export const TOPIC_LABELS: Record<string, string> = {
  business_signup: "עסק חדש",
  business_payment: "תשלום עסק",
  pro_payment: "מנוי Pro",
  feedback: "משוב",
  bug_report: "תקלה באתר",
  place_suggestion: "הצעת מקום",
  place_correction: "תיקון מידע",
  contact: "צור קשר",
  support: "תמיכה",
  partnership: "שיתוף פעולה",
  accessibility: "נגישות",
};

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

/** Sends a topic-tagged email to the owner's inbox via Resend. Returns true on success. */
export async function emailOwner(opts: {
  topic: string;
  subject: string;
  rows: [string, unknown][];
  replyTo?: string | null;
}): Promise<boolean> {
  const key = Deno.env.get("RESEND_API_KEY");
  const to = Deno.env.get("FORMS_TO_EMAIL");
  if (!key || !to) {
    console.warn("RESEND_API_KEY / FORMS_TO_EMAIL not set; email skipped (submission is still stored).");
    return false;
  }
  const label = TOPIC_LABELS[opts.topic] ?? opts.topic;
  const rows = opts.rows
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(([k, v]) =>
      `<tr><td style="padding:6px 10px;color:#6B8E7F;white-space:nowrap;vertical-align:top">${esc(k)}</td>` +
      `<td style="padding:6px 10px;color:#1A1A1A;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("");
  const html = `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:640px">
    <div style="background:#2D4A2F;color:#FDFAF4;padding:14px 18px;border-radius:10px 10px 0 0">
      <b>Tili</b> · ${esc(label)}</div>
    <table style="width:100%;border-collapse:collapse;background:#FDFAF4;border-radius:0 0 10px 10px">${rows}</table>
    <p style="color:#6B8E7F;font-size:12px">נשלח אוטומטית מאתר Tili. אפשר להשיב ישירות למייל הזה.</p></div>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: Deno.env.get("FORMS_FROM_EMAIL") ?? "Tili <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      reply_to: opts.replyTo || undefined,
      subject: `[Tili · ${label}] ${opts.subject}`.slice(0, 200),
      html,
    }),
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text().catch(() => ""));
  return res.ok;
}
