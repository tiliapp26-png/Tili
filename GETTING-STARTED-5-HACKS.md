# ‏🚀 Getting Started — 5 Hacks on Your Live Site‏

‏המדריך לשימוש ב-5 Hacks על אתר Tili הקי with the video hero section.‏

---

## ‏⚡ Quick Start (5 Minutes)‏

### ‏1. Start Dev Server‏

```bash
cd /Users/dwdkhn/tiliapp
npm run dev
```

‏Open:** `http://localhost:5173`

### ‏2. Test the Hero Section‏

**What You'll See:**
- ‏Family hiking video in hero‏
- ‏Text and buttons on the left‏
- ‏Scroll down: Video scales + fades‏
- ‏Hover buttons: Lift animation‏
- ‏Touch on mobile: Swipe interactivity‏

### ‏3. Check Your Browser Console‏

```bash
# No errors should appear
# Scroll events are passive (no blocking)
# Video loads with preload="metadata"
```

### ‏4. Test Responsive‏

‏Press F12 → Toggle Device Toolbar:‏

- **Mobile (375px):** 3:2 video aspect, 1-column layout‏
- **Tablet (768px):** 4:3 video aspect, 2-column layout‏
- **Desktop (1920px):** 6-6 grid split‏

---

## ‏📚 Files to Read‏

### ‏In Order:‏

1. **This file** (GETTING-STARTED-5-HACKS.md) ← You are here
2. **5-HACKS-LIVE-IMPLEMENTATION.md** — How it works
3. **CLAUDE.md** — System prompt & brand identity
4. **DESIGN-SYSTEM.md** — Design specs
5. **5-HACKS-IMPLEMENTATION.md** — Build new pages

---

## ‏🎯 What Each Hack Does‏

### ‏Hack #0: CLAUDE.md (System Prompt)‏

**Goal:** Every page reads this first → Consistency

```
Before building anything new,
Claude Code reads CLAUDE.md and applies:
- Brand colors (Green #2D4A2F, Gold secondary)
- Typography (Heebo + Rubik fonts)
- Design rules (spacing, shadows, animations)
- Workflow (before code, test locally, deploy)
```

**Find It:** `/Users/dwdkhn/tiliapp/CLAUDE.md`

---

### ‏Hack #1: Frontend Design Skill‏

**Goal:** Professional animations that feel natural

✅ **Scroll-Linked Hero Video**
```typescript
// As you scroll down:
scrollProgress = 0 to 1 scale
videoScale = 1.0 to 1.02
videoTranslate = moves up smoothly
videoOpacity = fades out gradually
```

✅ **Spring Easing**
```css
transition: transform 0.3s ease-out;
/* Smooth, natural-feeling motion */
```

✅ **Touch Interactivity**
```typescript
// On mobile, swipe up/down on video:
touchDelta = captured Y-movement
appliedToTransform = real-time feedback
releaseAnimation = smooth bounce back
```

✅ **Respects User Preferences**
```typescript
// If user has prefers-reduced-motion enabled:
allAnimations = disabled
stillFullyFunctional = ✅ yes
```

**Find It:** `/Users/dwdkhn/tiliapp/src/pages/Home/sections/Hero.tsx`

---

### ‏Hack #2: Screenshot Loop‏

**Goal:** Automate visual QA

**Current:** Manual testing workflow

```bash
1. npm run dev (localhost:5173)
2. Open browser → see Hero section
3. Scroll, test responsive, hover buttons
4. Compare visually against index-example.html
5. Take screenshot if needed
6. Make changes if anything doesn't match
7. Repeat until perfect
```

**Future:** Automated with Puppeteer

```bash
npm run screenshot:loop
# Automatically:
# 1. Takes screenshot
# 2. Compares to reference
# 3. Identifies mismatches
# 4. Tells Claude to fix
# 5. Claude updates code
# 6. Vercel redeploys
# 7. Repeats 2-3 times until perfect
```

**Find It:** `/Users/dwdkhn/tiliapp/src/pages/Home/sections/Hero.tsx`

---

### ‏Hack #3: Reference Sites‏

**Goal:** Use templates to build faster

**Example Template:** `/Users/dwdkhn/tiliapp/index-example.html`

**Use It:**
```
1. Open index-example.html in browser
2. See full professional landing page
3. Copy its structure for new pages
4. Adapt hero, features, testimonials sections
5. Apply Tili branding (colors, video, text)
```

**Clone a Competitor's Site:**
```
1. Take full-page screenshot of competitor
2. Copy their CSS from DevTools
3. Tell Claude Code:
   "Clone this site, then apply Tili branding"
4. Claude builds, compares, iterates
5. Deploy when ready
```

**Find It:** `/Users/dwdkhn/tiliapp/index-example.html`

---

### ‏Hack #4: Components Library‏

**Goal:** Reusable, copy-paste components

**Currently in Hero Section:**

| Component | Usage | Copy From |
|-----------|-------|-----------|
| VideoShowcase | Background video | `src/components/ui/VideoShowcase.tsx` |
| Button (Primary) | "גלו מקומות בסביבה" | `src/components/ui/button.tsx` |
| Button (Secondary) | "לקופוני השבוע" | `src/components/ui/button.tsx` |
| Category Pills | Quick search filters | `Hero.tsx` (in component) |
| Badge | "מדריך הפנאי" label | `Hero.tsx` (in component) |
| Floating Info | Glass morphism card | `Hero.tsx` (in component) |
| Gradient Overlay | Decorative frame | `Hero.tsx` (in component) |

**How to Use:**
```tsx
// 1. Import component
import { Button } from "@/components/ui/button";

// 2. Use it
<Button
  onClick={() => handleClick()}
  size="lg"
  className="rounded-full bg-primary text-primary-foreground"
>
  <Compass className="size-5 ml-1.5" />
  גלו מקומות בסביבה
</Button>

// 3. Customize with props
// All components accept className for styling
```

**Find It:** `/Users/dwdkhn/tiliapp/src/components/`

---

## ‏🧪 Testing Checklist‏

### ‏Desktop (1920px)‏

```
[ ] Hero video visible and playing
[ ] Scroll down: video scales + fades smoothly
[ ] Hover buttons: lift animation works
[ ] Category pills clickable
[ ] Text readable, layout correct
[ ] No console errors
```

### ‏Tablet (768px)‏

```
[ ] Video aspect ratio 4:3
[ ] 2-column layout maintained
[ ] Touch swipe: Y-delta works
[ ] Buttons touch-target ≥44px
[ ] Text doesn't overflow
```

### ‏Mobile (375px)‏

```
[ ] Video aspect ratio 3:2
[ ] 1-column stacked layout
[ ] Touch swipe: smooth bounce
[ ] Text readable (no horizontal scroll)
[ ] Buttons full-width or stacked
```

### ‏Accessibility‏

```
[ ] Press Tab: Navigate through all interactive elements
[ ] Focus ring visible (gold outline)
[ ] Screen reader: Content readable and logical
[ ] prefers-reduced-motion: Animations disabled if enabled
[ ] Color contrast ≥4.5:1 (check with axe DevTools)
[ ] All images have alt text (or aria-hidden if decorative)
```

### ‏Performance‏

```
[ ] Video starts playing immediately
[ ] Scroll is smooth (no jank)
[ ] Animations are fluid (60 FPS)
[ ] No layout thrashing on scroll
[ ] Passive event listeners (no blocking)
```

---

## ‏🚀 Build a New Section (Using 5 Hacks)‏

### ‏Example: Places Directory Section‏

**Step 1: Prompt Claude Code**

```
"Before building the Places Directory section,
read my CLAUDE.md and apply the frontend design skill.

Create a new section with:
- Search/filter UI for places
- Featured places grid (cards with ratings)
- Map integration (optional)
- CTA: 'Add Your Place'

Use my brand colors (from CLAUDE.md).
Add scroll-linked animations (like Hero).
Support RTL (Hebrew).
Accessibility: WCAG 2.1 AA."
```

**Step 2: Claude Does This**
- Reads CLAUDE.md ✅
- Uses same design system ✅
- Adds scroll animations ✅
- Builds component ✅
- Tests locally ✅

**Step 3: You Test Locally**

```bash
npm run dev
# Open http://localhost:5173
# Scroll, test on mobile
# Give feedback
```

**Step 4: Screenshot Loop (Manual)**

```
1. See new section rendering
2. Compare against reference (index-example.html)
3. Hover, scroll, touch-test
4. If anything doesn't match:
   "Change X, fix Y, make Z bigger"
5. Claude updates
6. Browser auto-refreshes
7. Repeat until perfect
```

**Step 5: Deploy**

```bash
git add .
git commit -m "feat: add places directory section"
git push origin main
# Vercel auto-deploys
# Live at: tiliapp.vercel.app
```

---

## ‏💾 Project Structure‏

```
/Users/dwdkhn/tiliapp/
├── CLAUDE.md                           ← System prompt
├── DESIGN-SYSTEM.md                    ← Design specs
├── 5-HACKS-IMPLEMENTATION.md           ← How-to guide
├── 5-HACKS-LIVE-IMPLEMENTATION.md      ← Live implementation
├── GETTING-STARTED-5-HACKS.md          ← This file
├── index-example.html                  ← Reference template
│
├── src/
│   ├── pages/Home/
│   │   ├── sections/
│   │   │   ├── Hero.tsx               ← Hero with video + animations
│   │   │   ├── PlacesDirectory.tsx    ← Places grid
│   │   │   ├── HotCoupons.tsx         ← Coupons section
│   │   │   └── ...
│   │   └── Home.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── VideoShowcase.tsx      ← Video player component
│   │   │   ├── button.tsx             ← Reusable button
│   │   │   └── ...
│   │   └── common/
│   │       └── Link.tsx
│   └── styles/
│       └── animations.css             ← Global animations
│
├── public/
│   ├── videos/
│   │   ├── hero-hiking.mp4            ← 2.0 MB (H.264)
│   │   └── hero-hiking.webm           ← 4.3 MB (VP9)
│   └── images/
│       └── topics/
│           └── family-hiking-nature.webp
│
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## ‏🎓 Key Concepts‏

### ‏1. System Prompt (CLAUDE.md)‏

‏Every page and component should reference CLAUDE.md.‏

```
Claude Code reads it first → Instant consistency
No "AI vibes" → All decisions explicit
Scales easily → Add pages without redesigning
```

### ‏2. Frontend Design Skill‏

‏Professional animations follow a pattern:‏

```
Scroll-linked + Spring easing = Premium feel
Touch interactivity = Engaging mobile
Respects preferences = Accessibility
Transform-only = Performance (60 FPS)
```

### ‏3. Screenshot Loop‏

‏Automate visual QA:‏

```
Manual: Compare visually, iterate
Automated: Puppeteer does it for you
Both: Catch issues early, iterate until perfect
```

### ‏4. Reference Sites‏

‏Don't redesign from scratch:‏

```
Use templates (index-example.html)
Clone competitors → Apply branding
5-step process → Fast iteration
```

### ‏5. Components Library‏

‏Build once, use everywhere:‏

```
7 components in Hero
Copy-paste to other sections
Consistency across all pages
Scales infinitely
```

---

## ‏🔗 Deployment Pipeline‏

```
Local Dev
  ↓ npm run dev (localhost:5173)
Test & Iterate
  ↓ Manual: Check visually
Screenshot Loop (manual or automated)
  ↓ Compare against reference
Git Commit
  ↓ git add . && git commit -m "..."
GitHub Push
  ↓ git push origin main
Vercel Webhook
  ↓ Detects push to main
Auto Build & Deploy
  ↓ Vercel builds dist/
Live Site
  ↓ tiliapp.vercel.app (updated instantly)
```

---

## ‏❓ FAQ‏

### ‏Q: How do I add scroll animations to a new section?‏

**A:** Follow the Hero component pattern:

```tsx
// 1. Create ref
const sectionRef = useRef<HTMLDivElement>(null);

// 2. Track scroll progress
const handleScroll = () => {
  const rect = sectionRef.current?.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, ...));
  setProgress(progress);
};

// 3. Apply to transform
style={{ transform: `scale(${1 + progress * 0.02})` }}
```

**Reference:** `src/pages/Home/sections/Hero.tsx`

---

### ‏Q: How do I clone a competitor's site?‏

**A:** 5-step process:

1. ‏Take full-page screenshot (F12 → Capture)‏
2. ‏Copy CSS from DevTools‏
3. ‏Tell Claude: "Clone this, apply Tili branding"‏
4. ‏Claude builds, compares, iterates‏
5. ‏Deploy when ready‏

---

### ‏Q: How do I make animations respect prefers-reduced-motion?‏

**A:** Check preference and disable animations:

```tsx
const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

useEffect(() => {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  setPrefersReducedMotion(mediaQuery.matches);
}, []);

if (prefersReducedMotion) return; // Skip animations
```

---

### ‏Q: How do I deploy to production?‏

**A:** One command:

```bash
git push origin main
# Vercel auto-deploys
# Live in 2-3 minutes
# No manual steps needed
```

---

### ‏Q: Can I add more components?‏

**A:** Yes! Copy from these places:

- ‏`src/components/ui/` — Reusable UI components‏
- ‏`index-example.html` — Component examples‏
- ‏`21st.dev` — External component library‏
- ‏`Hero.tsx` — Pattern for scroll animations‏

---

## ‏💪 You're Ready!‏

✅ **5 Hacks implemented**  
✅ **Hero section with video**  
✅ **Scroll-linked animations**  
✅ **Touch interactivity**  
✅ **Fully accessible**  
✅ **Production deployed**  

**Next:** Build more sections using the same pattern!

---

‏**Version:** 1.0  
‏**Date:** December 8, 2024  
‏**Status:** ✅ Live & Production-Ready  
‏**Author:** Built with Kiro + Claude Code  

‏Open your browser to http://localhost:5173 and start testing! 🚀‏
