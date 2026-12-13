// grow-checkout: creates a Grow (Meshulam) hosted payment page for a product and returns its URL.
// Pro plans require a signed-in user. Business plans may be paid without an account (payer details required).
// Docs: https://developers.grow.business/reference/create-payment-process-9 (multipart/form-data).
import { adminClient, json, preflight, requestUser } from "../_shared/http.ts";
import { growBase, isProductKey, PRODUCTS } from "../_shared/products.ts";

const clean = (v: unknown, max = 80) =>
  typeof v === "string" ? v.replace(/[<>"'`;{}\\]/g, "").trim().slice(0, max) : ""; // Grow rejects special chars

Deno.serve(async (req) => {
  const early = preflight(req);
  if (early) return early;
  const origin = req.headers.get("Origin");

  const pageCode = Deno.env.get("GROW_PAGE_CODE");
  const userId = Deno.env.get("GROW_USER_ID");
  const siteUrl = (Deno.env.get("SITE_URL") ?? origin ?? "https://tiliapp.vercel.app").replace(/\/$/, "");
  if (!pageCode || !userId) return json({ error: "התשלומים עדיין לא הופעלו באתר." }, 503, origin);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "בקשה לא תקינה." }, 400, origin); }
  if (!isProductKey(body.product)) return json({ error: "מוצר לא מוכר." }, 400, origin);
  const product = PRODUCTS[body.product];

  const user = await requestUser(req);
  if (product.kind === "pro" && !user) return json({ error: "יש להתחבר כדי לשדרג ל-Pro." }, 401, origin);

  const fullName = clean(body.fullName) || clean(user?.user_metadata?.full_name);
  const phone = clean(body.phone, 20).replace(/[^\d]/g, "");
  const email = clean(body.email, 120) || user?.email || "";
  if (fullName.split(/\s+/).length < 2) return json({ error: "נא להזין שם מלא (שם פרטי ומשפחה)." }, 400, origin);
  if (!/^05\d{8}$/.test(phone)) return json({ error: "נא להזין מספר נייד ישראלי תקין (05XXXXXXXX)." }, 400, origin);

  const db = adminClient();
  const { data: payment, error } = await db.from("payments").insert({
    user_id: user?.id ?? null, product: body.product, amount: product.sum,
    payer_name: fullName, payer_email: email, payer_phone: phone,
    business_submission_id: typeof body.businessSubmissionId === "string" ? body.businessSubmissionId : null,
  }).select("id").single();
  if (error) return json({ error: "לא הצלחנו לפתוח תשלום. נסו שוב." }, 500, origin);

  const form = new FormData();
  form.set("pageCode", pageCode);
  form.set("userId", userId);
  form.set("chargeType", "1");
  form.set("sum", product.sum.toFixed(2));
  form.set("description", clean(product.label, 60));
  form.set("successUrl", `${siteUrl}/payment/success?p=${payment.id}`);
  form.set("cancelUrl", `${siteUrl}/payment/cancel?p=${payment.id}`);
  form.set("notifyUrl", `${Deno.env.get("SUPABASE_URL")}/functions/v1/grow-webhook`);
  form.set("pageField[fullName]", fullName);
  form.set("pageField[phone]", phone);
  if (email) form.set("pageField[email]", email);
  form.set("cField1", payment.id); // our payment id comes back in the callback
  form.set("saveCardToken", "0");

  let res: Response;
  try {
    res = await fetch(`${growBase()}/createPaymentProcess`, { method: "POST", body: form, signal: AbortSignal.timeout(20_000) });
  } catch {
    return json({ error: "שירות התשלומים לא זמין כרגע." }, 502, origin);
  }
  const out = await res.json().catch(() => null) as Record<string, any> | null;
  // Response layout is not formally published: read defensively.
  const data = out?.data ?? out ?? {};
  const url: string | undefined = data.url ?? out?.url;
  if (!res.ok || out?.status === 0 || !url) {
    console.error("Grow createPaymentProcess failed", res.status, JSON.stringify(out?.err ?? out)?.slice(0, 300));
    await db.from("payments").update({ status: "failed", raw: out }).eq("id", payment.id);
    return json({ error: "לא הצלחנו ליצור דף תשלום. נסו שוב בעוד רגע." }, 502, origin);
  }
  await db.from("payments").update({
    process_id: String(data.processId ?? ""), process_token: String(data.processToken ?? ""),
  }).eq("id", payment.id);

  return json({ url, paymentId: payment.id }, 200, origin);
});
