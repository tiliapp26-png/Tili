import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";

/** Coupons anyone signed in can open without Pro. The server is the source of truth
 *  (coupon_codes.pro_only, read through coupon_access()); this list is the fallback
 *  when the server can't be reached, and matches supabase/migrations/004_free_coupons.sql. */
export const FALLBACK_FREE_COUPONS = [
  "coupon-1", "coupon-3", "coupon-5",
  "place-card-1", "place-card-4", "place-card-6", "place-card-10",
];

let cache: Set<string> | null = null;
let inflight: Promise<Set<string>> | null = null;

async function loadFreeCoupons(): Promise<Set<string>> {
  if (cache) return cache;
  if (!inflight) {
    inflight = (async () => {
      if (!supabase) {
        // Local demo mode: the admin screen keeps its coupon settings in localStorage.
        try {
          const raw = localStorage.getItem("tili-demo-coupons");
          if (raw) {
            const rows = JSON.parse(raw) as { couponId: string; proOnly: boolean; active: boolean }[];
            return new Set(rows.filter((r) => !r.proOnly && r.active).map((r) => r.couponId));
          }
        } catch { /* use the fallback */ }
        return new Set(FALLBACK_FREE_COUPONS);
      }
      const { data, error } = await supabase.rpc("coupon_access" as never);
      if (error || !Array.isArray(data)) return new Set(FALLBACK_FREE_COUPONS);
      return new Set((data as { coupon_id: string; pro_only: boolean }[]).filter((r) => !r.pro_only).map((r) => r.coupon_id));
    })().then((set) => (cache = set));
  }
  return inflight;
}

/** Call after the admin changes a coupon, so the site asks the server again. */
export function resetFreeCouponsCache() {
  cache = null;
  inflight = null;
}

/** The coupon id used on the server for a place card ("card-4" → "place-card-4"). */
export const placeCouponId = (placeId: string) => `place-${placeId}`;

/** Returns isFree(couponId). Starts from the fallback list, then the server's answer. */
export function useFreeCoupons() {
  const [free, setFree] = useState<Set<string>>(() => cache ?? new Set(FALLBACK_FREE_COUPONS));
  useEffect(() => {
    let alive = true;
    void loadFreeCoupons().then((set) => { if (alive) setFree(set); });
    return () => { alive = false; };
  }, []);
  return (couponId: string) => free.has(couponId);
}
