/// <reference types="vite/client" />
/**
 * Client for Tili's Supabase Edge Functions: forms, payments, coupon reveal, Tuli.
 * All secrets (email address, Grow keys, Anthropic key) live on the server, never here.
 */
import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";

export type FormTopic =
  | "business_signup" | "feedback" | "bug_report" | "place_suggestion" | "place_correction"
  | "contact" | "support" | "partnership" | "accessibility";

export const CONTACT_TOPICS: { value: FormTopic; label: string }[] = [
  { value: "feedback", label: "משוב על האתר" },
  { value: "bug_report", label: "דיווח על תקלה" },
  { value: "place_suggestion", label: "הצעת מקום חדש" },
  { value: "place_correction", label: "תיקון מידע על מקום" },
  { value: "support", label: "תמיכה, חשבון ותשלומים" },
  { value: "partnership", label: "שיתוף פעולה" },
  { value: "accessibility", label: "נגישות" },
  { value: "contact", label: "אחר" },
];

const functionsUrl = () => `${import.meta.env.VITE_SUPABASE_URL as string}/functions/v1`;

async function authHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    apikey: import.meta.env.VITE_SUPABASE_ANON_KEY as string,
  };
  const { data } = (await supabase?.auth.getSession()) ?? { data: { session: null } };
  headers.Authorization = `Bearer ${data.session?.access_token ?? (import.meta.env.VITE_SUPABASE_ANON_KEY as string)}`;
  return headers;
}

export async function callFunction<T>(name: string, body: unknown): Promise<{ ok: true; data: T } | { ok: false; error: string; code?: string; status: number }> {
  if (!isSupabaseConfigured) return { ok: false, error: "השירות יפעל לאחר חיבור השרת (Supabase).", status: 0 };
  try {
    const res = await fetch(`${functionsUrl()}/${name}`, { method: "POST", headers: await authHeaders(), body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, error: data?.error ?? "משהו השתבש. נסו שוב.", code: data?.code, status: res.status };
    return { ok: true, data: data as T };
  } catch {
    // A missing/blocked server function also lands here, so only blame the connection when offline.
    const error = navigator.onLine
      ? "השירות לא זמין כרגע. נסו שוב בעוד כמה דקות, הפרטים שמילאתם נשמרו בטופס."
      : "אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב.";
    return { ok: false, error, status: 0 };
  }
}

export interface FormPayload {
  topic: FormTopic;
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  fields?: Record<string, unknown>;
  website_hp?: string; // honeypot
}

/** Sends any site form. Stored + emailed to the owner, tagged by topic. */
export function submitForm(payload: FormPayload) {
  return callFunction<{ ok: true; id: string }>("submit-form", { ...payload, pageUrl: window.location.href });
}

export type ProductKey = "pro_monthly" | "pro_annual" | "business_basic" | "business_featured";

/** Opens Grow's secure payment page for a product. Returns the URL to redirect to. */
export function startCheckout(body: { product: ProductKey; fullName: string; phone: string; email?: string; businessSubmissionId?: string }) {
  return callFunction<{ url: string; paymentId: string }>("grow-checkout", body);
}

/** Reveals a coupon code (server checks login + Pro). */
export async function revealCoupon(couponId: string): Promise<{ code?: string; error?: "login_required" | "pro_required" | "not_found" | "unavailable" }> {
  if (!supabase) return { error: "unavailable" };
  const { data, error } = await supabase.rpc("reveal_coupon" as never, { p_coupon_id: couponId } as never);
  if (error) return { error: "unavailable" };
  return data as { code?: string; error?: "login_required" | "pro_required" | "not_found" };
}

/** Streams a Tuli reply. Calls onText for each chunk; resolves with remaining quota or an error. */
export async function streamTuli(
  messages: { role: "user" | "assistant"; text: string }[],
  onText: (chunk: string) => void,
  signal?: AbortSignal,
): Promise<{ ok: true; remaining?: number } | { ok: false; error: string; code?: string }> {
  if (!isSupabaseConfigured) return { ok: false, error: "טולי תפעל לאחר חיבור השרת." };
  let res: Response;
  try {
    res = await fetch(`${functionsUrl()}/tuli-ai`, { method: "POST", headers: await authHeaders(), body: JSON.stringify({ messages }), signal });
  } catch {
    return { ok: false, error: navigator.onLine ? "טולי לא זמינה כרגע. נסו שוב בעוד כמה דקות." : "אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב." };
  }
  if (!res.ok || !res.body) {
    const data = await res.json().catch(() => ({}));
    return { ok: false, error: data?.error ?? "טולי לא זמינה כרגע.", code: data?.code };
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let remaining: number | undefined;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";
    for (const ev of events) {
      const line = ev.split("\n").find((l) => l.startsWith("data: "));
      if (!line) continue;
      const msg = JSON.parse(line.slice(6));
      if (msg.t) onText(msg.t);
      if (msg.error) return { ok: false, error: msg.error };
      if (msg.done) remaining = msg.remaining;
    }
  }
  return { ok: true, remaining };
}
