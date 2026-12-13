-- Tili 002: Free/Pro entitlements, Grow payments, categorized form inbox, locked coupon codes, AI usage.
-- Idempotent. Run in the Supabase SQL editor after 001.

-- ============================================================================
-- 0. Fix 001: the profiles UPDATE policy referenced EXCLUDED (invalid in a policy).
--    Users may edit their own name/avatar; billing columns are protected by a trigger.
-- ============================================================================
DROP POLICY IF EXISTS "Users can update own profile metadata" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.protect_billing_columns()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF coalesce(auth.role(), '') <> 'service_role' AND (
       NEW.is_pro IS DISTINCT FROM OLD.is_pro OR
       NEW.pro_plan IS DISTINCT FROM OLD.pro_plan OR
       NEW.pro_expires_at IS DISTINCT FROM OLD.pro_expires_at) THEN
    RAISE EXCEPTION 'billing fields can only be changed by the server';
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS protect_billing_columns ON public.profiles;
CREATE TRIGGER protect_billing_columns BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_billing_columns();

-- 001 fired the profile trigger on every auth.users UPDATE (each sign-in). Insert only.
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Pro is active when the flag is set and it has not expired.
CREATE OR REPLACE FUNCTION public.is_pro_active(uid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT coalesce((SELECT is_pro AND (pro_expires_at IS NULL OR pro_expires_at > now())
                   FROM public.profiles WHERE id = uid), false);
$$;

-- ============================================================================
-- 1. Form inbox: every site form lands here AND is emailed, tagged by topic.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.form_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic TEXT NOT NULL CHECK (topic IN (
    'business_signup', 'business_payment', 'pro_payment', 'feedback', 'bug_report',
    'place_suggestion', 'place_correction', 'contact', 'support', 'partnership', 'accessibility')),
  name TEXT,
  email TEXT,
  phone TEXT,
  subject TEXT,
  message TEXT,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  page_url TEXT,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'done', 'spam')),
  emailed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;
-- No client policies: only the submit-form Edge Function (service role) writes/reads.
CREATE INDEX IF NOT EXISTS idx_form_submissions_topic ON public.form_submissions(topic, created_at DESC);

-- ============================================================================
-- 2. Payments (Grow / Meshulam)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  product TEXT NOT NULL CHECK (product IN ('pro_monthly', 'pro_annual', 'business_basic', 'business_featured')),
  amount NUMERIC(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'cancelled')),
  payer_name TEXT,
  payer_email TEXT,
  payer_phone TEXT,
  business_submission_id UUID,
  process_id TEXT,
  process_token TEXT,
  transaction_id TEXT,
  asmachta TEXT,
  raw JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  paid_at TIMESTAMPTZ
);
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users read own payments" ON public.payments;
CREATE POLICY "Users read own payments" ON public.payments FOR SELECT USING (auth.uid() = user_id);
CREATE INDEX IF NOT EXISTS idx_payments_process ON public.payments(process_id);

-- ============================================================================
-- 3. Coupons: the list is public, the codes are not. Codes are revealed by RPC,
--    only to Pro members (or for coupons marked free), and every reveal is logged.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.coupon_codes (
  coupon_id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  pro_only BOOLEAN NOT NULL DEFAULT true,
  active BOOLEAN NOT NULL DEFAULT true
);
ALTER TABLE public.coupon_codes ENABLE ROW LEVEL SECURITY; -- no policies: unreadable from the client

INSERT INTO public.coupon_codes (coupon_id, code, pro_only) VALUES
  ('coupon-featured-deal', 'TILI-WEEK-40', true),
  ('coupon-1', 'TILI-PLAY-11', true),
  ('coupon-2', 'TILI-MEAT-22', true),
  ('coupon-3', 'TILI-FARM-33', true),
  ('coupon-4', 'TILI-SPA-44', true),
  ('coupon-5', 'TILI-FISH-55', true),
  ('coupon-6', 'TILI-WINE-66', true),
  ('coupon-7', 'TILI-VIP-77', true),
  ('place-card-1', 'BS-MEAT-101', true),
  ('place-card-2', 'ASH-FISH-202', true),
  ('place-card-3', 'REH-DAIRY-303', true),
  ('place-card-4', 'BS-PLAY-404', true),
  ('place-card-5', 'REH-FARM-505', true),
  ('place-card-6', 'BS-NATURE-606', true),
  ('place-card-7', 'ASH-SPA-707', true),
  ('place-card-8', 'BS-WINE-808', true),
  ('place-card-9', 'REH-ART-909', true),
  ('place-card-10', 'BS-TRACK-010', true),
  ('place-card-11', 'ASH-DUNE-011', true),
  ('place-card-12', 'REH-HILL-012', true)
ON CONFLICT (coupon_id) DO NOTHING;

CREATE OR REPLACE FUNCTION public.reveal_coupon(p_coupon_id text)
RETURNS json LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.coupon_codes;
BEGIN
  IF auth.uid() IS NULL THEN RETURN json_build_object('error', 'login_required'); END IF;
  SELECT * INTO c FROM public.coupon_codes WHERE coupon_id = p_coupon_id AND active;
  IF NOT FOUND THEN RETURN json_build_object('error', 'not_found'); END IF;
  IF c.pro_only AND NOT public.is_pro_active(auth.uid()) THEN
    RETURN json_build_object('error', 'pro_required');
  END IF;
  INSERT INTO public.coupon_redemptions (user_id, coupon_id, code) VALUES (auth.uid(), c.coupon_id, c.code);
  RETURN json_build_object('code', c.code);
END $$;
REVOKE ALL ON FUNCTION public.reveal_coupon(text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.reveal_coupon(text) TO authenticated;

-- ============================================================================
-- 4. AI usage counter (daily limits for the Tuli assistant)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.ai_usage (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  day DATE NOT NULL DEFAULT current_date,
  messages INT NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
ALTER TABLE public.ai_usage ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users read own ai usage" ON public.ai_usage;
CREATE POLICY "Users read own ai usage" ON public.ai_usage FOR SELECT USING (auth.uid() = user_id);
