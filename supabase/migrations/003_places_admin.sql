-- Places directory managed from the /admin screen.
-- Adds: the admins list, an is_admin() check, the places table, and the place-images bucket.
-- Idempotent: safe to run more than once. Seed rows are in 003b_places_seed.sql.

-- ============================================================================
-- 1. ADMINS: who may edit places. Only the service role (Supabase dashboard / SQL) adds people.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.admins (
  user_id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
-- No client policies: nobody can read or change this list from the browser.

-- Is the signed-in person an admin? SECURITY DEFINER so it can read the locked admins table.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.admins WHERE user_id = auth.uid());
$$;
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- ============================================================================
-- 2. PLACES
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.places (
  id TEXT NOT NULL PRIMARY KEY DEFAULT ('p-' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)),
  category TEXT NOT NULL CHECK (category IN ('restaurants', 'family', 'adults', 'nature')),
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  city TEXT NOT NULL,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  foods TEXT[] NOT NULL DEFAULT '{}',
  description TEXT NOT NULL DEFAULT '',
  kashrut TEXT NOT NULL DEFAULT '',
  shabbat TEXT NOT NULL DEFAULT '',
  accessible BOOLEAN NOT NULL DEFAULT FALSE,
  access_text TEXT NOT NULL DEFAULT '',
  deal TEXT NOT NULL DEFAULT '',
  caption TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  image_alt TEXT NOT NULL DEFAULT '',
  price_level SMALLINT CHECK (price_level BETWEEN 1 AND 3),
  -- [{ "label": "כניסה למבוגר", "price": "45 ₪" }, ...]
  prices JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(prices) = 'array'),
  rating NUMERIC(2, 1) NOT NULL DEFAULT 5 CHECK (rating BETWEEN 0 AND 5),
  published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS places_published_sort_idx ON public.places (published, sort_order);

CREATE OR REPLACE FUNCTION public.places_touch_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS places_touch_updated_at ON public.places;
CREATE TRIGGER places_touch_updated_at
  BEFORE UPDATE ON public.places
  FOR EACH ROW EXECUTE FUNCTION public.places_touch_updated_at();

ALTER TABLE public.places ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read published places" ON public.places;
CREATE POLICY "Anyone can read published places" ON public.places
  FOR SELECT USING (published OR public.is_admin());

DROP POLICY IF EXISTS "Admins can add places" ON public.places;
CREATE POLICY "Admins can add places" ON public.places
  FOR INSERT TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can edit places" ON public.places;
CREATE POLICY "Admins can edit places" ON public.places
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete places" ON public.places;
CREATE POLICY "Admins can delete places" ON public.places
  FOR DELETE TO authenticated USING (public.is_admin());

-- ============================================================================
-- 3. PLACE IMAGES: a public bucket (images show on the site); only admins upload or delete.
-- ============================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('place-images', 'place-images', TRUE, 5242880, ARRAY['image/webp', 'image/jpeg', 'image/png'])
ON CONFLICT (id) DO UPDATE
  SET public = EXCLUDED.public,
      file_size_limit = EXCLUDED.file_size_limit,
      allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Admins upload place images" ON storage.objects;
CREATE POLICY "Admins upload place images" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'place-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins replace place images" ON storage.objects;
CREATE POLICY "Admins replace place images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'place-images' AND public.is_admin())
  WITH CHECK (bucket_id = 'place-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins delete place images" ON storage.objects;
CREATE POLICY "Admins delete place images" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'place-images' AND public.is_admin());

-- To make someone an admin (run in the Supabase SQL editor, with their sign-in email):
--   INSERT INTO public.admins (user_id)
--   SELECT id FROM auth.users WHERE email = 'name@example.com'
--   ON CONFLICT DO NOTHING;
