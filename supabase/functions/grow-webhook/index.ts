// grow-webhook: Grow's server-to-server notification (notifyUrl). Not called by browsers.
// Security: the payment row is matched by our own id (cField1) AND Grow's processId, the sum must
// equal what we charged, and only then do we approve the transaction with Grow and grant access.
// Deploy with --no-verify-jwt (Grow does not send a Supabase JWT).
import { adminClient, emailOwner } from "../_shared/http.ts";
import { growBase, PRODUCTS, type ProductKey } from "../_shared/products.ts";

/** Grow posts form data (not JSON). Flattens "data[x]" / "data[customFields][cField1]" too. */
async function readPayload(req: Request): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  const type = req.headers.get("content-type") ?? "";
  if (type.includes("application/json")) {
    const j = await req.json().catch(() => ({}));
    const walk = (o: Record<string, unknown>) => {
      for (const [k, v] of Object.entries(o ?? {})) {
        if (v && typeof v === "object") walk(v as Record<string, unknown>);
        else out[k] = String(v ?? "");
      }
    };
    walk(j);
    return out;
  }
  const form = await req.formData().catch(() => null);
  form?.forEach((v, k) => {
    const leaf = k.match(/\[([^\]]+)\]$/)?.[1] ?? k; // data[customFields][cField1] -> cField1
    out[leaf] = String(v);
  });
  return out;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("ok");
  const p = await readPayload(req);
  const paymentId = p.cField1;
  const db = adminClient();
  if (!paymentId) return new Response("missing reference", { status: 400 });

  const { data: pay } = await db.from("payments").select("*").eq("id", paymentId).single();
  if (!pay) return new Response("unknown payment", { status: 404 });
  if (pay.status === "paid") return new Response("ok"); // Grow retries: be idempotent

  const sumOk = Math.abs(Number(p.sum) - Number(pay.amount)) < 0.01;
  const processOk = !pay.process_id || !p.processId || pay.process_id === p.processId;
  if (!sumOk || !processOk || !p.transactionId) {
    console.error("payment mismatch", { paymentId, sum: p.sum, processId: p.processId });
    await db.from("payments").update({ status: "failed", raw: p }).eq("id", paymentId);
    return new Response("mismatch", { status: 400 });
  }

  // Never trust the notification alone (anyone can POST here): ask Grow directly whether this
  // process was paid. statusCode 2 = paid. Fails closed: no confirmation, no access.
  const info = new FormData();
  info.set("pageCode", Deno.env.get("GROW_PAGE_CODE") ?? "");
  info.set("processId", pay.process_id ?? p.processId ?? "");
  info.set("processToken", pay.process_token ?? p.processToken ?? "");
  const verified = await fetch(`${growBase()}/getPaymentProcessInfo`, { method: "POST", body: info })
    .then((r) => r.json())
    .then((j) => {
      const d = j?.data ?? j ?? {};
      const code = String(d.statusCode ?? d.transactions?.[0]?.statusCode ?? "");
      const paidSum = Number(d.sum ?? d.transactions?.[0]?.sum ?? NaN);
      return code === "2" && Math.abs(paidSum - Number(pay.amount)) < 0.01;
    })
    .catch(() => false);
  if (!verified) {
    console.error("payment not verified with Grow", paymentId);
    return new Response("not verified", { status: 409 }); // Grow will retry later
  }

  // Confirm receipt with Grow (required, otherwise Grow keeps retrying / may not settle).
  const approve = new FormData();
  approve.set("pageCode", Deno.env.get("GROW_PAGE_CODE") ?? "");
  approve.set("transactionId", p.transactionId);
  await fetch(`${growBase()}/approveTransaction`, { method: "POST", body: approve }).catch((e) =>
    console.error("approveTransaction failed", e?.name)
  );

  await db.from("payments").update({
    status: "paid", paid_at: new Date().toISOString(), transaction_id: p.transactionId,
    asmachta: p.asmachta ?? null, raw: p,
  }).eq("id", paymentId);

  const product = PRODUCTS[pay.product as ProductKey];
  if (product?.kind === "pro" && pay.user_id) {
    const { data: prof } = await db.from("profiles").select("pro_expires_at").eq("id", pay.user_id).single();
    const base = prof?.pro_expires_at && new Date(prof.pro_expires_at) > new Date() ? new Date(prof.pro_expires_at) : new Date();
    base.setMonth(base.getMonth() + product.months);
    await db.from("profiles").update({
      is_pro: true, pro_plan: product.months === 12 ? "annual" : "monthly", pro_expires_at: base.toISOString(),
    }).eq("id", pay.user_id);
  }

  await emailOwner({
    topic: product?.kind === "pro" ? "pro_payment" : "business_payment",
    subject: `${product?.label ?? pay.product} — ₪${pay.amount} — ${pay.payer_name ?? ""}`,
    replyTo: pay.payer_email,
    rows: [["מוצר", product?.label], ["סכום", `₪${pay.amount}`], ["שם", pay.payer_name], ["טלפון", pay.payer_phone],
      ["אימייל", pay.payer_email], ["אסמכתא", p.asmachta], ["מזהה עסקה", p.transactionId], ["מזהה תשלום", paymentId]],
  });

  return new Response("ok");
});
