# ‏🎬 Verify Video Hero Section is Working‏

‏בדיקה שהווידאו בהרו עובד בהצלחה עם כל 5 Hacks.‏

---

## ‏✅ Checklist‏

### ‏1. שרווים פעילים?‏

```bash
# Check if dev server is running
lsof -i :5173 | grep LISTEN
# Should show: node 88644 listening on localhost:5173
```

**If not running:**
```bash
cd /Users/dwdkhn/tiliapp
npm run dev
```

---

### ‏2. בדוק את הקובץ‏

‏פתח את דפדפן:**

```
http://localhost:5173
```

**What you should see:**

✅ **Hero Section (Top of page):**
- ‏Left side: Text "נופשים, מבלים וחוסכים" in large font‏
- ‏Right side: **Family hiking video** (should be visible & playing)
- ‏Video: Outdoors, nature, family walking on trail‏
- ‏Video: Should be **muted** (no sound)‏
- ‏Video: Should be **looping** (plays continuously)‏

❌ **If you see:**
- ‏Only poster image (static): Video might not be loading‏
- ‏Blank space: CSS might be hiding it‏
- ‏Error in console: Check browser DevTools (F12)‏

---

### ‏3. Test Animations (Hack #1)‏

**Scroll Down:**
- ‏Hero video should **scale up slightly** (1.0 → 1.02)‏
- ‏Hero video should **fade out** gradually‏
- ‏Smooth transition (0.3s ease-out)‏
- ‏No jank or stuttering‏

**Hover Buttons:**
- ‏"גלו מקומות בסביבה" button: Lifts up slightly on hover‏
- ‏"לקופוני השבוע" button: Same lift effect‏

**Touch on Mobile:**
- ‏Swipe up/down on video: Slight Y-delta effect‏
- ‏Release: Smooth bounce back‏

---

### ‏4. Check Browser Console (F12)‏

**Expected:**
- ‏No red errors‏
- ‏No CORS warnings for /videos/hero-hiking.mp4‏

**Common Issues:**
```
❌ Error: CORS origin denied
  → Video file not accessible
  → Check public/videos/ folder

❌ Error: failed to fetch resource
  → File path is wrong
  → Should be: /videos/hero-hiking.mp4

❌ Warning: Passive listener will not block scroll
  → This is OK! It's a performance optimization
```

---

### ‏5. Test Responsive (F12 → Toggle Device Toolbar)‏

**Mobile (375px):**
- ‏Video aspect ratio: 3:2 (wider)‏
- ‏Text and video stacked properly‏
- ‏No horizontal scroll‏

**Tablet (768px):**
- ‏Video aspect ratio: 4:3‏
- ‏2-column layout (text left, video right)‏

**Desktop (1920px):**
- ‏6-6 grid split‏
- ‏Full-screen hero section‏

---

### ‏6. Accessibility Check (Hack #1 included)‏

**Keyboard Navigation:**
```
1. Press Tab
   → Should focus buttons
   → Gold outline should appear

2. Press Enter on buttons
   → Should smoothly scroll to section
   → Or open modal (if implemented)
```

**Motion Preference:**
```
1. Open Settings → Accessibility → Display
2. Enable "Reduce motion"
3. Reload browser
4. Video animations should be DISABLED
5. Everything still works (accessible)
```

---

## ‏🔧 If Video Doesn't Show‏

### ‏Check 1: Video Files Exist‏

```bash
ls -lh /Users/dwdkhn/tiliapp/public/videos/
# Should show:
# hero-hiking.mp4  (2.0 MB)
# hero-hiking.webm (4.3 MB)
```

**If missing:** Copy them:
```bash
cp /path/to/videos/*.mp4 /Users/dwdkhn/tiliapp/public/videos/
cp /path/to/videos/*.webm /Users/dwdkhn/tiliapp/public/videos/
npm run dev
```

---

### ‏Check 2: Video Showcase Component‏

**File:** `/Users/dwdkhn/tiliapp/src/components/ui/VideoShowcase.tsx`

**Should have:**
```tsx
<source src={mp4Src} type="video/mp4" />
{webmSrc && <source src={webmSrc} type="video/webm" />}
```

---

### ‏Check 3: Hero Component Props‏

**File:** `/Users/dwdkhn/tiliapp/src/pages/Home/sections/Hero.tsx`

**Should have:**
```tsx
<VideoShowcase
  mp4Src="/videos/hero-hiking.mp4"
  webmSrc="/videos/hero-hiking.webm"
  posterSrc="/images/topics/family-hiking-nature.webp"
  muted={true}
  autoPlay={true}
  loop={true}
  preload="metadata"
  alt="משפחה טיילת ביער..."
/>
```

---

### ‏Check 4: Clear Browser Cache‏

```bash
# Hard refresh (bypass cache)
# Windows/Linux: Ctrl+Shift+R
# Mac: Cmd+Shift+R

# Or:
# 1. F12 → Application → Cache Storage
# 2. Delete all caches
# 3. Reload page (F5)
```

---

### ‏Check 5: Rebuild & Restart‏

```bash
# Stop dev server (Ctrl+C)
pkill -f "npm run dev"

# Clean build
rm -rf node_modules/.vite
npm run build

# Start fresh
npm run dev

# Open http://localhost:5173
```

---

## ‏📊 Video Technical Specs‏

**File:** `hero-hiking.mp4`
- Format: H.264 (MP4)
- Codec: H.264 video + AAC audio
- Resolution: 1920x1080 (or 1280x720)
- Frame Rate: 24 FPS
- Bitrate: ~500 kbps
- Size: 2.0 MB
- Duration: ~6 seconds

**File:** `hero-hiking.webm`
- Format: VP9 (WebM)
- Codec: VP9 video + Opus audio
- Resolution: Same as MP4
- Frame Rate: 24 FPS
- Bitrate: ~800 kbps
- Size: 4.3 MB
- Duration: ~6 seconds

**Browser Support:**
- ✅ MP4 (H.264): Chrome, Safari, Firefox, Edge, all mobile
- ✅ WebM (VP9): Chrome, Firefox, modern edge

**Fallback:** If neither plays, poster image shown instead

---

## ‏🎯 Expected Result‏

‏כשהכל עובד:‏

1. ‏**Page loads** → Poster image visible immediately‏
2. ‏**Video auto-plays** → Family hiking video visible‏
3. ‏**Muted** → No sound‏
4. ‏**Looping** → Video restarts when finished‏
5. ‏**Scroll down** → Video scales + fades smoothly‏
6. ‏**Hover buttons** → Lift animation‏
7. ‏**Mobile** → Video responsive (3:2 aspect)‏
8. ‏**Accessibility** → Tab works, prefers-reduced-motion respected‏

---

## ‏🚀 Deploy to Vercel When Ready‏

```bash
git push origin main
# Vercel auto-deploys
# Live at: tiliapp.vercel.app

# Then test on production:
# 1. Open tiliapp.vercel.app
# 2. Scroll, test animations
# 3. Check on mobile device
# 4. Verify video plays
```

---

## ‏📝 Final Checklist‏

```
[ ] Dev server running (npm run dev)
[ ] http://localhost:5173 opens
[ ] Hero section visible
[ ] Video playing (muted, looping)
[ ] Scroll animations working
[ ] Hover animations working
[ ] Mobile responsive (F12 device toggle)
[ ] Keyboard navigation (Tab, Enter)
[ ] No console errors (F12)
[ ] prefers-reduced-motion tested
[ ] Browser cache cleared
[ ] Ready to deploy to Vercel
```

---

‏**Version:** 1.0  
‏**Date:** December 8, 2024  
‏**Status:** Verification Guide  

‏Open http://localhost:5173 and scroll down. You should see the hero video! 🎬‏
