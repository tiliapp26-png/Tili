# Supabase Integration Setup Guide

This guide walks you through setting up Supabase for Tili with Google OAuth, database schema, and cloud synchronization.

## 📋 Prerequisites

- Supabase account (free tier is sufficient): https://supabase.com
- Node.js and npm installed
- Tili cloned and running locally

## 🚀 Step 1: Create Supabase Project

1. Go to https://supabase.com and sign in/create account
2. Click **"New Project"**
3. Fill in:
   - **Name:** `tili` (or your preference)
   - **Database Password:** Generate strong password, save it securely
   - **Region:** Choose closest to users (e.g., `eu-west-1` for Europe)
4. Click **"Create new project"** and wait (5-10 minutes)
5. Once ready, go to **Project Settings > API** (or Database icon in sidebar)
6. Copy and save:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **Anon Public Key** → `VITE_SUPABASE_ANON_KEY`

## 🗄️ Step 2: Run Database Migrations

1. In Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **"New Query"**
3. Copy the entire contents of `supabase/migrations/001_tili_schema.sql` from your Tili repo
4. Paste into the SQL Editor
5. Click **"Run"** (or Cmd+Enter)
6. Wait for completion (should see green checkmark)
7. Verify tables created:
   - Go to **Table Editor** (left sidebar)
   - Should see: `profiles`, `saved_items`, `business_submissions`, `coupon_redemptions`

## 🔐 Step 3: Enable Google OAuth

1. In Supabase dashboard, go to **Authentication > Providers** (left sidebar)
2. Find **Google** and click to enable
3. You need Google OAuth credentials:
   - Go to https://console.cloud.google.com
   - Create new project (or use existing)
   - Enable **Google+ API**
   - Go to **Credentials > Create OAuth 2.0 Client ID**
   - Application type: **Web Application**
   - Authorized redirect URIs: Add these:
     - `https://[YOUR_SUPABASE_URL].supabase.co/auth/v1/callback`
     - `http://localhost:5173/` (for local dev)
   - Copy **Client ID** and **Client Secret**
4. Back in Supabase, in Google provider settings, paste:
   - **Client ID**
   - **Client Secret**
5. Click **"Save"**

## 🌐 Step 4: Configure App URL (Redirect URI)

1. In Supabase, go to **Authentication > URL Configuration** (left sidebar)
2. Set **Site URL:**
   - Local: `http://localhost:5173`
   - Production: `https://tiliapp.vercel.app` (or your domain)
3. Add **Redirect URLs:**
   - `http://localhost:5173`
   - `https://tiliapp.vercel.app`
4. Click **"Save"**

## 📝 Step 5: Add Environment Variables

### Local Development

1. In your Tili project, copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and fill in:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

4. Test sign-in: Visit http://localhost:5173, click "התחברות עם Google"

### Production (Vercel)

1. Go to Vercel dashboard: https://vercel.com
2. Select your Tili project
3. Go to **Settings > Environment Variables**
4. Add:
   - **Name:** `VITE_SUPABASE_URL`
   - **Value:** `https://your-project.supabase.co`
5. Add:
   - **Name:** `VITE_SUPABASE_ANON_KEY`
   - **Value:** your anon key
6. Click **"Save"**
7. Redeploy: Go to **Deployments**, click menu on latest, select **Redeploy**

Alternatively, push to main branch (auto-deploy):
```bash
git push origin main
```

## ✅ Verification Checklist

- [ ] Supabase project created and URL/keys copied
- [ ] Database migrations ran successfully (all 4 tables visible)
- [ ] Google OAuth configured with credentials
- [ ] App URLs set in Supabase authentication settings
- [ ] `.env.local` has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- [ ] `npm run dev` starts without errors
- [ ] Can click "התחברות עם Google" and sign in with Google account
- [ ] After sign-in, user menu shows real name and avatar
- [ ] Supabase dashboard shows new row in `profiles` table with user data
- [ ] Environment variables set in Vercel
- [ ] Production site shows real Google auth (not demo mode)

## 🔧 Troubleshooting

### "Authentication error: invalid_redirect_uri"

**Cause:** App URL not in Supabase redirect list

**Fix:**
1. Go to Supabase **Authentication > URL Configuration**
2. Add your app URL to **Redirect URLs**
3. If local, also add `http://localhost:5173`

### User can sign in but menu says "מצב דמו"

**Cause:** Environment variables not set or Supabase not initialized

**Fix:**
1. Check `.env.local` has both variables
2. Restart dev server (`npm run dev`)
3. Check browser console for errors
4. Verify `VITE_SUPABASE_URL` doesn't have trailing slash

### Business form submissions not saving

**Cause:** `business_submissions` table RLS policy not allowing inserts

**Fix:**
1. Go to Supabase **SQL Editor**
2. Run:
   ```sql
   ALTER TABLE public.business_submissions ENABLE ROW LEVEL SECURITY;
   
   CREATE POLICY "Anyone can submit business" ON public.business_submissions
     FOR INSERT
     WITH CHECK (TRUE);
   ```

### Profile not showing after sign-in

**Cause:** `handle_new_user` trigger not creating profile

**Fix:**
1. Go to Supabase **Table Editor > profiles**
2. Manually create a row with your user's ID (from `auth.users`)
3. Or re-run the trigger manually:
   ```sql
   SELECT public.handle_new_user(ROW(id, email, raw_user_meta_data)::auth.users)
   FROM auth.users WHERE email = 'your-email@example.com';
   ```

## 🎯 Next Steps

1. **Customize Schema:** Edit `supabase/migrations/001_tili_schema.sql` to add more tables/fields
2. **Set Up Webhooks:** Create Vercel Functions to handle payment confirmations → update `is_pro` in profiles
3. **Enable Real-time:** In Supabase dashboard, enable realtime on `saved_items`, `profiles` for live updates
4. **Seed Data:** Add test places/coupons to database (or keep using local typed data)

## 📚 Resources

- Supabase Docs: https://supabase.com/docs
- Supabase Auth: https://supabase.com/docs/guides/auth/social-login
- Next.js + Supabase: https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
- RLS Guide: https://supabase.com/docs/guides/auth/row-level-security

## 💬 Support

If you encounter issues:
1. Check browser console for errors
2. Check Supabase dashboard **Logs** (SQL Editor > Logs tab)
3. Verify all environment variables are set correctly
4. Try signing out and signing in again
5. Check this guide against your Supabase setup
