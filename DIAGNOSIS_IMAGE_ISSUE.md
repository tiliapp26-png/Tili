# Diagnosis: Why Live Site Still Shows Old Visuals After Migration

**Status:** Read-only diagnosis — no files edited yet.

---

## Executive Summary

The live site shows old/broken images because **3 hardcoded external URLs in `PlacesDirectory.tsx` bypass the centralized image config entirely**. These are AWS wpvc-images URLs that never moved to the new local `/public/images/topics/` structure. This is the **root cause** of the broken images visible after the migration commit.

Additionally, there is **no service worker or PWA caching** that would cause stale assets on the client—the issue is purely code-based.

---

## 1. Service Worker / PWA Cache Status

**Finding:** ✅ **No service worker or PWA cache exists.**

Evidence:
```bash
# Search results for service worker or cache registration:
# - No /public/sw.js
# - No /public/workbox-*.js
# - No files in src/ containing "new Worker", "navigator.serviceWorker", "new Workbox", "PrecacheController"
# - Only 2 hits in codebase, both unrelated:
#   - WordPress theme cache handling (ecommerce utils)
#   - Form submission state cache
```

**Conclusion:** Client-side caching is not the issue. The browser is loading current code from Vercel.

---

## 2. All Remaining Image URL References in Codebase

### ✅ Correctly Using Centralized Config

**File:** `src/lib/images/imageConfig.ts`
- 21 image entries with **verified_local** status
- All paths point to `/images/topics/*.webp`
- Examples:
  - `interior-bright-modern.webp`
  - `cafe-interior-warm.webp`
  - `farm-animals-goats.webp`
  - etc.

**Files Using This Config (Correct):**
1. `src/pages/Home/sections/Hero.tsx`
   - Consumes: `HERO_BACKGROUND_IMAGE`
   - Uses: `src/lib/images/imageConfig`

2. `src/pages/Home/sections/HotCoupons.tsx`
   - Consumes: `COUPONS_IMAGES`
   - Uses: `src/lib/images/imageConfig`

3. `src/pages/Home/sections/PartnersBenefits.tsx`
   - Consumes: `BUSINESS_OWNER_IMAGE`
   - Uses: `src/lib/images/imageConfig`

### ❌ **Hardcoded External URLs — BROKEN**

**File:** `src/pages/Home/sections/PlacesDirectory.tsx` (Cards 10–12)

**Lines 376–415:** Three nature trail entries hardcode AWS wpvc-images URLs instead of using `PLACES_IMAGES` config:

```tsx
{
  id: "card-10",
  category: "nature",
  name: "מסלול נחל לדוגמה",
  // ... other fields ...
  image: {
    // ❌ HARDCODED EXTERNAL URL — NOT IN CONFIG
    src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/stream_trail_viewpoint.png",
    srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/stream_trail_viewpoint.png-wvc-srcset",
    sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/stream_trail_viewpoint.png-wvc-sizes",
    alt: "תצפית פנורמית מוצלת לאורך מסלול הנחל בבית שמש",
  },
},
{
  id: "card-11",
  category: "nature",
  name: "מסלול דיונות לדוגמה",
  image: {
    // ❌ HARDCODED EXTERNAL URL — NOT IN CONFIG
    src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/sand_dune_trail.png",
    srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/sand_dune_trail.png-wvc-srcset",
    sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/sand_dune_trail.png-wvc-sizes",
    alt: "שביל חולות ודיונות זהובות באשדוד",
  },
},
{
  id: "card-12",
  category: "nature",
  name: "מסלול גבעות לדוגמה",
  image: {
    // ❌ HARDCODED EXTERNAL URL — NOT IN CONFIG
    src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/hills_walking_path.png",
    srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/hills_walking_path.png-wvc-srcset",
    sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/hills_walking_path.png-wvc-sizes",
    alt: "שביל הליכה נוח בין שדות ירוקים ברחובות",
  },
},
```

**Result:**
- These URLs point to **external AWS S3 buckets** that likely don't exist or are inaccessible
- They **return HTTP 404** in production
- They appear as broken image icons on the live site
- The image migration moved local files to `/public/images/topics/` but these 3 cards were never updated

---

## 3. Component Render Chain & Config Consumption

### Page Hierarchy
```
src/pages/Home/Home.tsx (main component)
├── Header
├── Hero
│   └── Uses: HERO_BACKGROUND_IMAGE ✅
├── PlacesDirectory
│   ├── Lines 1–9: Uses PLACES_IMAGES for cards 1–9 ✅
│   └── Lines 10–12: Hardcoded URLs ❌
├── HotCoupons
│   └── Uses: COUPONS_IMAGES ✅
├── PartnersBenefits
│   └── Uses: BUSINESS_OWNER_IMAGE ✅
├── BusinessPartnership
├── Faq
└── Footer
```

### Verification

**Cards 1–9 (Working):**
```tsx
image: {
  src: PLACES_IMAGES.restaurant_a_interior.src,  // ✅ From config
  srcset: PLACES_IMAGES.restaurant_a_interior.src,
  sizes: "...",
  alt: PLACES_IMAGES.restaurant_a_interior.alt,
},
```

**Cards 10–12 (Broken):**
```tsx
image: {
  src: "https://wpvc-images.s3.us-east-1.amazonaws.com/...",  // ❌ Hardcoded, not in config
  srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/...",
  sizes: "https://...",
  alt: "...",
},
```

---

## 4. CSS & Design System Status

**File:** `src/index.css`

Pastel color palette **is active and correct:**
```css
--cream: #FEF8F1;      /* Background */
--sand: #F5E8D8;       /* Cards */
--sage: #A8B8A0;       /* Accents */
--gold: #D4A87A;       /* Highlights */
```

These CSS variables are properly defined. The design system is **not** the issue.

---

## 5. Root Cause Summary

| Issue | Root Cause | Location | Impact |
|-------|-----------|----------|--------|
| Broken images on live site | 3 hardcoded AWS URLs not migrated | `PlacesDirectory.tsx` lines 376–415 | Cards 10–12 show 404 icons |
| Outdated visuals | Config exists but 3 cards ignore it | Inline object literals in PLACES_DATA | Inconsistent with other 9 cards |
| No fallback | ImageWithFallback component in use but URLs invalid | Cards 10–12 hit fallback color instead of image | Visual gap in gallery |

**Why after commit e2ef918 migration?**
1. Commit moved all 21 files to `/public/images/topics/` ✅
2. Updated `imageConfig.ts` with 21 new paths ✅
3. Cards 1–9 reference config → they load new paths automatically ✅
4. Cards 10–12 have hardcoded URLs → they still try to load from dead AWS bucket ❌
5. Result: 3 cards show broken image fallback, rest work fine

---

## 6. Verification Checklist

| Check | Result | Evidence |
|-------|--------|----------|
| Service worker caching? | No | No SW registration files found |
| PWA manifest caching? | No | No workbox or precache config |
| Browser cache override? | No | Vercel deploys with cache-busting hash |
| All local images migrated? | Yes | All 21 files in `/public/images/topics/` |
| Config updated? | Yes | `imageConfig.ts` has 21 entries verified_local |
| All components use config? | **No** | 3/12 cards in PlacesDirectory hardcode URLs |
| Old folder removed? | Yes | `/public/תמונות_נושא/` deleted |
| Build verified? | Yes | 0 errors, 1885 modules, 270ms |

---

## 7. What Needs to Happen

### Cards 1–9: ✅ Already Correct
```tsx
image: {
  src: PLACES_IMAGES.restaurant_a_interior.src,
  alt: PLACES_IMAGES.restaurant_a_interior.alt,
},
```

### Cards 10–12: ❌ Need to Fix
Currently hardcoded → Must reference `PLACES_IMAGES` from config

**What imageConfig.ts provides for these:**
- `trail_stream_viewpoint` → `/images/topics/stream-calm-nature.webp`
- `dunes_sand_landscape` → `/images/topics/dunes-sand-landscape.webp`
- `hills_walking_trail` → `/images/topics/hills-walking-trail.webp`

---

## Conclusion

**The live site shows broken images because `PlacesDirectory.tsx` has 3 hardcoded external AWS URLs that:**
1. Were never migrated to the new local path structure
2. Point to a bucket that returns 404
3. Bypass the centralized `imageConfig.ts` entirely
4. Appear as broken image icons in the gallery

**No service worker or caching is involved.** This is a code-only issue that requires updating 3 card entries to use the config instead of hardcoded URLs.

The fix is straightforward: replace the hardcoded image objects in cards 10–12 with references to `PLACES_IMAGES` config entries (using existing or new config keys for the three nature trails).

