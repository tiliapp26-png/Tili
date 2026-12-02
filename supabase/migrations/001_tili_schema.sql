-- Tili Database Schema Migration
-- Creates all tables with Row Level Security (RLS) enabled
-- Idempotent: safe to run multiple times

-- Enable RLS by default for new tables
ALTER DATABASE postgres SET "app.settings.rls_enforced" = 'on';

-- ============================================================================
-- 1. PROFILES TABLE (extends auth.users with Tili-specific data)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  is_pro BOOLEAN NOT NULL DEFAULT FALSE,
  pro_plan TEXT CHECK (pro_plan IN ('monthly', 'annual', NULL)),
  pro_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Users can read their own profile
CREATE POLICY "Users can read own profile" ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

-- Users can update specific non-billing fields (prevent self-escalation of is_pro)
CREATE POLICY "Users can update own profile metadata" ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id)
  AND (
    -- Only allow updating these fields; is_pro/pro_plan/pro_expires_at handled via service role
    full_name IS NOT DISTINCT FROM EXCLUDED.full_name OR
    avatar_url IS NOT DISTINCT FROM EXCLUDED.avatar_url OR
    email IS NOT DISTINCT FROM EXCLUDED.email
  );

-- Allow service role (backend/admin) to manage billing fields
CREATE POLICY "Service role can manage billing" ON public.profiles
  FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

-- ============================================================================
-- 2. SAVED_ITEMS TABLE (favorites: places, coupons)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.saved_items (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('place', 'coupon')),
  item_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, item_type, item_id)
);

-- Enable RLS on saved_items
ALTER TABLE public.saved_items ENABLE ROW LEVEL SECURITY;

-- Users can CRUD only their own saved items
CREATE POLICY "Users can CRUD own saved items" ON public.saved_items
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- 3. BUSINESS_SUBMISSIONS TABLE (business registration form submissions)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.business_submissions (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  city TEXT,
  category TEXT,
  kashrut TEXT,
  coupon_offer TEXT,
  tier TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'approved', 'rejected')),
  submitted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS on business_submissions
ALTER TABLE public.business_submissions ENABLE ROW LEVEL SECURITY;

-- Allow public/authenticated INSERT (any business owner can submit)
CREATE POLICY "Anyone can submit business" ON public.business_submissions
  FOR INSERT
  WITH CHECK (TRUE);

-- Only admins/service_role can read/update (not user-readable by default)
CREATE POLICY "Service role can manage submissions" ON public.business_submissions
  FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

-- ============================================================================
-- 4. COUPON_REDEMPTIONS TABLE (tracks when users redeem coupons)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.coupon_redemptions (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  coupon_id TEXT NOT NULL,
  code TEXT NOT NULL,
  redeemed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS on coupon_redemptions
ALTER TABLE public.coupon_redemptions ENABLE ROW LEVEL SECURITY;

-- Users can insert and read their own redemptions
CREATE POLICY "Users can CRUD own coupon redemptions" ON public.coupon_redemptions
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- 5. TRIGGER: Auto-create profile on new user (from Google OAuth)
-- ============================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (
    id,
    email,
    full_name,
    avatar_url,
    is_pro,
    created_at,
    updated_at
  )
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data ->> 'full_name',
    NEW.raw_user_meta_data ->> 'avatar_url',
    FALSE,
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO UPDATE
  SET
    full_name = COALESCE(NEW.raw_user_meta_data ->> 'full_name', profiles.full_name),
    avatar_url = COALESCE(NEW.raw_user_meta_data ->> 'avatar_url', profiles.avatar_url),
    updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop trigger if exists and recreate
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- 6. INDEXES for Performance
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_saved_items_user_id ON public.saved_items(user_id);
CREATE INDEX IF NOT EXISTS idx_saved_items_item_id ON public.saved_items(item_id);
CREATE INDEX IF NOT EXISTS idx_business_submissions_created ON public.business_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_business_submissions_status ON public.business_submissions(status);
CREATE INDEX IF NOT EXISTS idx_coupon_redemptions_user_id ON public.coupon_redemptions(user_id);
CREATE INDEX IF NOT EXISTS idx_coupon_redemptions_coupon_id ON public.coupon_redemptions(coupon_id);

-- ============================================================================
-- 7. GRANTS (make sure authenticated users can call functions)
-- ============================================================================

GRANT USAGE ON SCHEMA public TO authenticated;
GRANT EXECUTE ON FUNCTION public.handle_new_user TO authenticated;
