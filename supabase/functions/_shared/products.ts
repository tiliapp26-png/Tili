// Server-authoritative price list. The client only sends a product key; the amount comes from here.
// Keep in sync with src/lib/billing/plans.ts (display only).
export const PRODUCTS = {
  pro_monthly: { sum: 19, label: "Tili Pro — חודשי", months: 1, kind: "pro" },
  pro_annual: { sum: 159, label: "Tili Pro — שנתי", months: 12, kind: "pro" },
  business_basic: { sum: 149, label: "Tili לעסקים — בסיסי (חודש)", months: 1, kind: "business" },
  business_featured: { sum: 299, label: "Tili לעסקים — מומלץ (חודש)", months: 1, kind: "business" },
} as const;

export type ProductKey = keyof typeof PRODUCTS;
export const isProductKey = (k: unknown): k is ProductKey => typeof k === "string" && k in PRODUCTS;

export const growBase = () =>
  (Deno.env.get("GROW_API_BASE") ?? "https://sandbox.meshulam.co.il/api/light/server/1.0").replace(/\/$/, "");
