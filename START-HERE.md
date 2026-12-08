# ‏🚀 START HERE — Tili Professional Website Build‏

‏טילי בנינו אתר מקצועי עם "5 Hacks to Build Professional Websites with Claude Code."  
‏כאן תמצא כל מה שצריך להתחיל.‏

---

## ‏📁 What's Here‏

```
/Users/dwdkhn/tiliapp/
├── CLAUDE.md                           ← **START HERE #1**: Read this first
├── DESIGN-SYSTEM.md                    ← **START HERE #2**: Design specs
├── 5-HACKS-IMPLEMENTATION.md           ← **START HERE #3**: How-to guide
├── index-example.html                  ← **START HERE #4**: Example site
└── PROFESSIONAL-SITE-BUILD-SUMMARY.md  ← Full summary
```

---

## ‏📖 Read in This Order‏

### ‏1️⃣ CLAUDE.md (5 min read)‏

**What:** System prompt for the entire project  
**Why:** Every page Claude Code builds will reference this  
**Contains:**
- ‏Brand identity (5 colors)‏
- ‏Typography (Playfair + Inter)‏
- ‏Design rules (spacing, shadows, animations)‏
- ‏Workflow rules (before code, deploy strategy)‏

**Action:** Open it. See your brand colors. That's your foundation.

---

### ‏2️⃣ DESIGN-SYSTEM.md (15 min read)‏

**What:** Detailed design documentation  
**Why:** Reference when building new pages  
**Contains:**
- ‏Color palette with WCAG contrast ratios‏
- ‏Typography hierarchy‏
- ‏Spacing scale‏
- ‏Shadows system‏
- ‏7 reusable components (with copy-paste code)‏
- ‏Animations specs‏
- ‏Responsive breakpoints‏
- ‏Accessibility checklist‏

**Action:** Bookmark this. Copy components from here.

---

### ‏3️⃣ 5-HACKS-IMPLEMENTATION.md (20 min read)‏

**What:** Complete how-to guide  
**Why:** Learn HOW to use the 5 Hacks  
**Contains:**
- ‏Hack #0: CLAUDE.md explanation‏
- ‏Hack #1: Frontend Design Skill‏
- ‏Hack #2: Screenshot Loop‏
- ‏Hack #3: Clone competitor sites‏
- ‏Hack #4: Individual components‏
- ‏Deployment (GitHub → Vercel)‏
- ‏Quick-start scenarios‏
- ‏Best practices‏

**Action:** Read scenarios. Know how to prompt Claude Code.

---

### ‏4️⃣ index-example.html (Visual)‏

**What:** Working landing page example  
**Why:** See 5 Hacks in action  
**View locally:**
```bash
# Server already running on port 8000
open http://localhost:8000/index-example.html
```

**Contains:**
- ‏Sticky navigation‏
- ‏Hero with video + scroll animations‏
- ‏6 feature cards‏
- ‏Testimonials section‏
- ‏CTA section‏
- ‏Footer‏

**Test:**
- ‏Scroll — See hero video scale + fade‏
- ‏Mobile — See responsive layout‏
- ‏Hover — See button animations‏

---

## ‏🎯 Quick Start: Build a New Page‏

### ‏Scenario: Places Directory Page‏

**Step 1: Prompt Claude Code**
```
"I want to build a Places Directory page for Tili.
Before writing any code, 
read my CLAUDE.md and invoke the frontend design skill.

Target: Jewish families finding kosher restaurants and scenic spots.

Sections:
- Hero (image/video background)
- Search/Filter UI
- Featured places grid (cards with ratings)
- Map integration (optional)
- CTA: 'Add Your Place'

Use my brand colors (#2D4A2F, #C8963E, #FDFAF4).
Fonts: Playfair + Inter.
Animations: Scroll-linked, spring easing.
RTL: Full Hebrew support.
Accessibility: WCAG 2.1 AA."
```

**Step 2: Claude Code**
- ✅ Reads CLAUDE.md‏
- ✅ Uses design system‏
- ✅ Builds with animations‏
- ✅ Includes accessibility‏
- ✅ RTL support‏

**Step 3: You Test Locally**
```bash
npm run dev
# Open localhost:5173
# Scroll, test on mobile, give feedback
```

**Step 4: Deploy**
```bash
git add .
git commit -m "feat: places directory page"
git push origin main
# Vercel auto-deploys
# Live!
```

---

## ‏🎨 Brand Colors at a Glance‏

```css
--primary: #2D4A2F;      /* Forest Green — Authority, nature, tradition */
--secondary: #C8963E;    /* Warm Gold — Celebration, warmth, abundance */
--accent: #FDFAF4;       /* Cream — Cleanliness, accessibility, light */
--text: #1A1A1A;         /* Dark — Readability, contrast */
--muted: #6B8E7F;        /* Sage — Secondary text, borders */
```

‏Every page should use ONLY these colors. No Tailwind defaults.‏

---

## ‏📱 Responsive Breakpoints‏

```css
Mobile:  320px - 767px   (default)
Tablet:  768px - 1023px  (6-column grid)
Desktop: 1024px+         (12-column grid)
```

‏Test on:‏
- ‏Mobile: 375px wide‏
- ‏Tablet: 768px wide‏
- ‏Desktop: 1920px wide‏

---

## ‏🎬 Animations Ready to Use‏

| Animation | Where | Trigger |
|-----------|-------|---------|
| Fade-in-up | Hero text | On load |
| Slide-in-up | CTA button | On load (0.6s delay) |
| Scale + translateY | Hero video | On scroll |
| TranslateY | Touch | On mobile swipe |
| Hover effects | Cards, buttons | On hover |

**All use spring easing:** `cubic-bezier(0.34, 1.56, 0.64, 1)`

---

## ‏♿ Accessibility Built-In‏

✅ **Color contrast:** 4.5:1 (WCAG AAA)  
✅ **Focus states:** 2px gold outline  
✅ **Semantic HTML:** `<nav>`, `<main>`, `<section>`  
✅ **Skip link:** "דלג לתוכן"  
✅ **ARIA labels:** On interactive elements  
✅ **Motion:** Respects `prefers-reduced-motion: reduce`  
✅ **Alt text:** Required on all images  
✅ **Keyboard:** Tab, Enter, Escape fully supported  

---

## ‏🚀 Deploy to Vercel (1 min)‏

```bash
# 1. Push to GitHub
cd /Users/dwdkhn/tiliapp
git push origin main

# 2. Go to Vercel.com
# 3. Click "Add New Project"
# 4. Select tiliapp repository
# 5. Click "Deploy"

# Live at: tiliapp.vercel.app
```

**Auto-deploy on every push:** Future changes are live instantly.

---

## ‏💡 Pro Tips‏

### ‏✅ Do This‏

1. ‏Always reference CLAUDE.md in your prompts to Claude Code‏
2. ‏Test locally before pushing (localhost:5173)‏
3. ‏Use feature branches for big changes‏
4. ‏Copy components from DESIGN-SYSTEM.md‏
5. ‏Test on mobile, tablet, desktop‏
6. ‏Check accessibility with Lighthouse‏
7. ‏Optimize images (WebP) and videos (MP4 + WebM)‏

### ‏❌ Don't Do This‏

1. ‏Don't hardcode colors — use CSS variables‏
2. ‏Don't skip RTL testing‏
3. ‏Don't use Tailwind defaults‏
4. ‏Don't auto-deploy without testing‏
5. ‏Don't skip alt text on images‏
6. ‏Don't add heavy animations without testing on mobile‏

---

## ‏📞 Need Help?‏

| Question | Answer |
|----------|--------|
| "What colors should I use?" | Check CLAUDE.md or DESIGN-SYSTEM.md |
| "How do I build a new page?" | Read 5-HACKS-IMPLEMENTATION.md → Scenario section |
| "Can I see an example?" | Open index-example.html in browser |
| "How do I deploy?" | Read 5-HACKS-IMPLEMENTATION.md → Deployment Pipeline |
| "What's the spacing scale?" | DESIGN-SYSTEM.md → Spacing & Layout |
| "How do I make it accessible?" | DESIGN-SYSTEM.md → Accessibility section |
| "How do I test locally?" | `npm run dev` → localhost:5173 |

---

## ‏🎯 Your Next Step‏

**Choose One:**

1. **Learn the system** → Read DESIGN-SYSTEM.md (15 min)‏
2. **Build a new page** → Follow 5-HACKS-IMPLEMENTATION.md scenario (30 min)‏
3. **See it in action** → Open index-example.html in browser (5 min)‏
4. **Deploy** → Push to Vercel (5 min)‏

---

## ‏📊 Project Status‏

✅ CLAUDE.md written (System prompt ready)  
✅ DESIGN-SYSTEM.md documented (All specs ready)  
✅ index-example.html built (Example live)  
✅ 5-HACKS-IMPLEMENTATION.md completed (How-to ready)  
✅ Git committed (Clean history)  
✅ Ready for production deployment  

**Next:** Add more pages following the same 5 Hacks pattern.

---

‏**Version:** 1.0  
‏**Date:** December 8, 2024  
‏**Status:** ✅ Ready to Build  

‏*All files are in this directory. Everything you need is here.* 🚀‏
