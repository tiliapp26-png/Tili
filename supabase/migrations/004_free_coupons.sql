-- Tili 004: some coupons are free for every signed-in user; the rest stay Pro-only.
-- The page reads which coupons are free through coupon_access() (ids and the Pro flag only, never codes).
-- To change which coupons are free later: UPDATE public.coupon_codes SET pro_only = false/true WHERE coupon_id = '...';

UPDATE public.coupon_codes SET pro_only = false
WHERE coupon_id IN ('coupon-1', 'coupon-3', 'coupon-5', 'place-card-1', 'place-card-4', 'place-card-6', 'place-card-10');

CREATE OR REPLACE FUNCTION public.coupon_access()
RETURNS TABLE (coupon_id text, pro_only boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT c.coupon_id, c.pro_only FROM public.coupon_codes c WHERE c.active;
$$;
REVOKE ALL ON FUNCTION public.coupon_access() FROM public;
GRANT EXECUTE ON FUNCTION public.coupon_access() TO anon, authenticated;

-- Admin screen (/admin → "קופונים"): list every coupon with its code, and switch it free/Pro,
-- on/off, or change its code. Admins only (public.is_admin()); codes never reach other users.
CREATE OR REPLACE FUNCTION public.admin_list_coupons()
RETURNS TABLE (coupon_id text, code text, pro_only boolean, active boolean)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'admin only'; END IF;
  RETURN QUERY SELECT c.coupon_id, c.code, c.pro_only, c.active FROM public.coupon_codes c ORDER BY c.coupon_id;
END $$;
REVOKE ALL ON FUNCTION public.admin_list_coupons() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_coupons() TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_save_coupon(p_coupon_id text, p_code text, p_pro_only boolean, p_active boolean)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.is_admin() THEN RAISE EXCEPTION 'admin only'; END IF;
  IF coalesce(trim(p_code), '') = '' THEN RAISE EXCEPTION 'code required'; END IF;
  INSERT INTO public.coupon_codes (coupon_id, code, pro_only, active)
  VALUES (p_coupon_id, trim(p_code), p_pro_only, p_active)
  ON CONFLICT (coupon_id) DO UPDATE
    SET code = excluded.code, pro_only = excluded.pro_only, active = excluded.active;
END $$;
REVOKE ALL ON FUNCTION public.admin_save_coupon(text, text, boolean, boolean) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.admin_save_coupon(text, text, boolean, boolean) TO authenticated;
