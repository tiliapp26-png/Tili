# Tili Quickstart Guide

## 🚀 Quick Links

- **Live Site:** https://tiliapp.vercel.app
- **GitHub:** https://github.com/tiliapp26-png/Tili
- **Documentation:** See `DESIGN_SYSTEM.md`, `FEATURE_UPDATE.md`, `IMPLEMENTATION_COMPLETE.md`

---

## 📱 Testing Demo Mode (No Setup Required)

1. Visit https://tiliapp.vercel.app
2. Click **"התחברות עם Google"** → Demo user signs in instantly
3. Click **"פרסם את העסק שלך"** → BusinessSignupModal opens
4. Try the **quick-filter pills** in the Hero section
5. Browse the **directory** with category/city filters
6. Click **"עדכון ל-Pro"** in the user menu → Pro upgrade modal shows

✅ All features work in demo mode without backend setup!

---

## ⚙️ Configuration for Production

### Option 1: Supabase OAuth + Form Backend

**Step 1: Supabase Project Setup**
1. Create project at https://supabase.com
2. Enable Google OAuth:
   - Go: Authentication → Providers → Google
   - Add OAuth credentials
   - Set URL Configuration (e.g., https://tiliapp.vercel.app)
3. Create table `business_submissions`:
   ```sql
   CREATE TABLE business_submissions (
     id UUID PRIMARY KEY,
     business_name TEXT,
     contact_name TEXT,
     phone TEXT,
     email TEXT,
     business_type TEXT,
     city TEXT,
     deal_offer TEXT,
     created_at TIMESTAMP
   );
   ```
4. Enable RLS (Row Level Security) for public INSERT

**Step 2: Environment Variables**
```bash
# In Vercel Dashboard > Settings > Environment Variables:
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-from-project-settings
```

**Step 3: Redeploy**
- Vercel automatically redeploys when env vars change
- Visit https://tiliapp.vercel.app → Real OAuth flow now works!

---

### Option 2: Formspree (Simple Email Backend)

**Step 1: Create Formspree Form**
1. Go https://formspree.io/
2. Create new form
3. Copy the form ID (e.g., `f/xyzabc123`)

**Step 2: Environment Variable**
```bash
# In Vercel Dashboard:
VITE_FORMSPREE_ID=xyzabc123
```

**Step 3: Redeploy**
- Business form submissions → Email to your address
- No table setup needed!

---

### Option 3: Custom Webhook (Your Own Backend)

**Step 1: Create Endpoint**
Create POST endpoint that accepts JSON:
```json
{
  "businessName": "...",
  "contactName": "...",
  "phone": "...",
  "email": "...",
  "businessType": "restaurant",
  "city": "bet_shemesh",
  "dealOffer": "..."
}
```

**Step 2: Environment Variable**
```bash
# In Vercel Dashboard:
VITE_WEBHOOK_URL=https://your-api.com/submit-business
```

**Step 3: Redeploy**
- Business form → Sends to your webhook
- Handle it however you like!

---

## 💳 Payment Integration (Pro Tier)

### Stripe Checkout

```bash
# In Vercel Dashboard:
VITE_PAYMENT_LINK_URL=https://buy.stripe.com/test_...
```

### LemonSqueezy

```bash
# In Vercel Dashboard:
VITE_LEMON_SQUEEZY_URL=https://tiliapp.lemonsqueezy.com/checkout/buy/...
```

### PayPlus (Israeli Provider)

```bash
# In Vercel Dashboard:
VITE_PAYPLUS_LINK=https://www.payplus.co.il/...
```

**After configuring payment link:**
1. Go to Pro Upgrade Modal
2. Click "שדרגו ל-Pro" → Redirect to payment provider
3. After payment → Success page → Update user membership in Supabase

---

## 🔑 All Environment Variables

```env
# AUTHENTICATION
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=anon-key-here

# FORM SUBMISSION (pick one)
VITE_FORMSPREE_ID=f/xyzabc123          # OR
VITE_WEBHOOK_URL=https://api.com/submit  # OR
VITE_EMAILJS_SERVICE_ID=service_123    # (+ TEMPLATE_ID, USER_ID)

# PAYMENT (pick one)
VITE_PAYMENT_LINK_URL=https://checkout.com/...
VITE_STRIPE_CHECKOUT_URL=https://buy.stripe.com/...
VITE_LEMON_SQUEEZY_URL=https://...
VITE_PAYPLUS_LINK=https://...

# OPTIONAL
VITE_GA_ID=GA-123456789               # Google Analytics
VITE_SENTRY_DSN=https://key@sentry.io/... # Error tracking
```

**All variables are optional.** App works without them (demo mode).

---

## 📖 Feature Checklist

### Authentication
- [x] Google OAuth (Supabase)
- [x] Demo mode (works without Supabase)
- [x] Persistent session (localStorage)
- [x] Sign in / Sign out

### Business Registration
- [x] Popup modal (not page redirect)
- [x] Form validation
- [x] Multi-backend support (Formspree, Supabase, Webhook, EmailJS)
- [x] Success confirmation

### Directory & Search
- [x] Interactive place grid (3 col desktop, 2 col tablet, 1 col mobile)
- [x] Category filters (5 pills)
- [x] City dropdown (Bet Shemesh, Ashdod, Rehovot)
- [x] Accessibility checkbox
- [x] Star rating (1-5 stars)
- [x] Coupon modal

### Pro Membership
- [x] Free vs. Pro comparison modal
- [x] Monthly/Annual pricing toggle
- [x] Benefit list with lock icons
- [x] Payment link integration
- [x] Instant upgrade in demo mode

### Navigation
- [x] "גלו מקומות בסביבה" → Smooth scroll to directory
- [x] "לקופוני השבוע" → Smooth scroll to coupons
- [x] Quick-filter pills → Auto-apply category filter
- [x] "פרסם את העסק שלך" → Open BusinessSignupModal
- [x] User menu → Dropdown with options

### Design System
- [x] Cream/Green/Gold palette
- [x] Full RTL support (Hebrew)
- [x] Responsive layout (mobile-first)
- [x] Design system compliance
- [x] Zero 10Web references

---

## 🧪 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build production
npm run build

# Preview production build
npm run preview
```

---

## 🐛 Troubleshooting

### "אנא בדקו את השדות המסומנים באדום" (Form validation error)

✓ Check all required fields (business name, contact, phone, email, etc.)  
✓ Phone must be 9+ digits with allowed characters  
✓ Email must be valid format

### Sign-in doesn't work

✓ Check if Supabase credentials are set in environment variables  
✓ If not set, demo mode activates automatically  
✓ Check browser console for errors

### Business form submission fails silently

✓ Check Vercel function logs  
✓ Verify backend configuration (Formspree ID, Webhook URL, etc.)  
✓ Check CORS settings if using custom webhook  
✓ Try submitting again (may be transient network error)

### Payment link redirect doesn't work

✓ Check if `VITE_PAYMENT_LINK_URL` (or provider-specific URL) is configured  
✓ Verify URL is correct format  
✓ Check browser console for errors

---

## 📞 Support

For questions or issues:

1. Check `IMPLEMENTATION_COMPLETE.md` for detailed docs
2. Review `DESIGN_SYSTEM.md` for visual/styling guidelines
3. Check git commit history for change details
4. Review environment variable template in `.env.example`

---

## 🚀 Deployment

**Vercel Auto-Deploy (Already Configured)**

```bash
# Push to main → Automatic Vercel deployment
git push origin main

# Check deployment status at:
# https://vercel.com/tiliapp26-1089/tili
```

**To add environment variables:**
1. Go to Vercel Dashboard → Project Settings
2. Environment Variables section
3. Add each variable
4. Redeploy (or just push again to trigger auto-deploy)

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `DESIGN_SYSTEM.md` | Colors, typography, RTL, component specs |
| `FEATURE_UPDATE.md` | Detailed feature documentation |
| `IMPLEMENTATION_COMPLETE.md` | Complete feature summary |
| `QUICKSTART.md` | This file - quick reference |
| `.env.example` | Configuration template |

---

**Status: ✅ Production Ready**  
**Build: ✓ 0 errors**  
**Live: https://tiliapp.vercel.app**

Happy building! 🎉
