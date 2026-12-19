/**
 * Coupon codes for the admin screen (supabase/migrations/004_free_coupons.sql).
 * Without Supabase (local demo mode) it runs against a copy kept in localStorage.
 */
import { supabase } from "@/lib/supabase/client";
import { FALLBACK_FREE_COUPONS, resetFreeCouponsCache } from "@/lib/billing/freeCoupons";

export interface CouponRecord {
  couponId: string;
  code: string;
  proOnly: boolean;
  active: boolean;
}

/** Names for the coupons of the "hot coupons" section (place coupons take the place's name). */
export const SECTION_COUPON_NAMES: Record<string, string> = {
  "coupon-featured-deal": "דיל השבוע למשפחה",
  "coupon-1": "פארק משחקים לדוגמה (1+1 בכניסה)",
  "coupon-2": "מסעדה לדוגמה א׳ (20% הנחה)",
  "coupon-3": "חוות חיות לדוגמה (כרטיס ילד שני חינם)",
  "coupon-4": "מרכז ספא לדוגמה (50 ש\"ח הנחה)",
  "coupon-5": "מסעדה לדוגמה ב׳ (15% הנחה)",
  "coupon-6": "יקב בוטיק לדוגמה (בקבוק יין שי)",
  "coupon-7": "חבילה משפחתית בלעדית",
};

const DEMO_KEY = "tili-demo-coupons";
const DEMO_CODES: Record<string, string> = {
  "coupon-featured-deal": "TILI-WEEK-40", "coupon-1": "TILI-PLAY-11", "coupon-2": "TILI-MEAT-22",
  "coupon-3": "TILI-FARM-33", "coupon-4": "TILI-SPA-44", "coupon-5": "TILI-FISH-55",
  "coupon-6": "TILI-WINE-66", "coupon-7": "TILI-VIP-77",
  ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`place-card-${i + 1}`, `DEMO-${String(i + 1).padStart(3, "0")}`])),
};

function demoLoad(): CouponRecord[] {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (raw) return JSON.parse(raw) as CouponRecord[];
  } catch { /* fall through to the seed */ }
  return Object.entries(DEMO_CODES).map(([couponId, code]) => ({
    couponId, code, proOnly: !FALLBACK_FREE_COUPONS.includes(couponId), active: true,
  }));
}

export async function listCoupons(): Promise<CouponRecord[]> {
  if (!supabase) return demoLoad();
  const { data, error } = await supabase.rpc("admin_list_coupons" as never);
  if (error) throw new Error("לא הצלחנו לטעון את הקופונים. אם זו הפעם הראשונה, צריך להריץ את עדכון 004 ב־Supabase.");
  return (data as { coupon_id: string; code: string; pro_only: boolean; active: boolean }[]).map((r) => ({
    couponId: r.coupon_id, code: r.code, proOnly: r.pro_only, active: r.active,
  }));
}

export async function saveCoupon(c: CouponRecord): Promise<void> {
  if (!c.code.trim()) throw new Error("צריך לכתוב קוד קופון.");
  if (!supabase) {
    const list = demoLoad().filter((x) => x.couponId !== c.couponId);
    localStorage.setItem(DEMO_KEY, JSON.stringify([...list, { ...c, code: c.code.trim() }]));
    return;
  }
  const { error } = await supabase.rpc("admin_save_coupon" as never, {
    p_coupon_id: c.couponId, p_code: c.code.trim(), p_pro_only: c.proOnly, p_active: c.active,
  } as never);
  if (error) throw new Error("השמירה לא הצליחה. נסו שוב.");
  resetFreeCouponsCache();
}
