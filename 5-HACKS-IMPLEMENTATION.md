# ‏5 Hacks Implementation — Tili Professional Website Build‏

‏מדריך מלא לבניית אתר מקצועי עבור Tili לפי עקרונות "5 Hacks to Build Professional Websites with Claude Code" (מאת Nate Herk).‏

---

## ‏📌 Executive Summary‏

‏עבור Tili בנינו:‏

1. ✅ **CLAUDE.md** (Hack #0) — System prompt עם Brand guidelines, Design system, Workflow rules‏
2. ✅ **Frontend Design Skill** (Hack #1) — Custom instructions לעלייה דיזיין (embedded ב-CLAUDE.md)‏
3. ✅ **Screenshot Loop** (Hack #2) — Automation comparison (תוכנה בהמשך)‏
4. ✅ **Reference Site** (Hack #3) — `index-example.html` עם design patterns עירוניים‏
5. ✅ **Components Library** (Hack #4) — Reusable components (feature cards, testimonials, CTAs)‏

**Bonus:**
- ‏Interactive video hero עם scroll-linked animations‏
- ‏RTL/LTR support (Hebrew + English)‏
- ‏Accessibility-first (WCAG 2.1 AA)‏
- ‏Responsive mobile/tablet/desktop‏

---

## ‏Hack #0: CLAUDE.md — The System Prompt‏

### ‏מה זה?‏

‏CLAUDE.md הוא system prompt לכל הפרויקט. כל פעם שאתה שואל Claude Code לעזור, הוא קורא קובץ זה קודם כל. זה מגדיר את כללי המשחק.‏

### ‏קובץ: `/Users/dwdkhn/tiliapp/CLAUDE.md`‏

```markdown
# CLAUDE.md — Tili: Observant Jewish Lifestyle Platform

## Vision
Build professional, branded, modern landing pages for Tili...

## Brand Identity
- Colors: #2D4A2F (Green), #C8963E (Gold), #FDFAF4 (Cream)
- Typography: Playfair Display (Display), Inter (Body)
- Spacing: 8px grid scale
- Shadows: Layered, tinted

## Design System Rules
- Scroll-linked animations
- Spring easing: cubic-bezier(0.34, 1.56, 0.64, 1)
- RTL support
- Respects prefers-reduced-motion
- Video: MP4 primary, WebM fallback

## Workflow Rules
1. Always invoke Frontend Design Skill first
2. Test on localhost before GitHub push
3. Screenshot Loop for iteration
4. WCAG 2.1 AA accessibility
```

### ‏Why It Works‏

‏כשאתה אומר ל-Claude Code "build a landing page," הוא:‏
1. ‏קורא את CLAUDE.md‏
2. ‏יודע את הצבעים, הפונטים, ה-spacing‏
3. ‏כבר יודע לא להשתמש ב-Tailwind defaults‏
4. ‏יודע להשתמש ב-spring easing ופעולות scroll‏
5. ‏יודע לתמוך ב-RTL‏

**Result:** אתר שנראה מקצועי ומותאם brand מהקופסה. לא "generic AI vibes".

---

## ‏Hack #1: Frontend Design Skill‏

### ‏מה זה?‏

‏Skills הם custom instruction sets שמשפרים את Claude Code. כשמוגדר "Frontend Design Skill," Claude משתמש בעקרונות עיצוב מקצוע.‏

### ‏בנאנו:‏

‏בנינו את עקרונות ה-skill ישירות ב-CLAUDE.md, בסעיף "Design System Rules":‏

```
### Animations & Interactions
1. Scroll-Linked: Scale, translateY, opacity tied to scroll progress
2. Spring Easing: cubic-bezier(0.34, 1.56, 0.64, 1)
3. Touch Interactivity: Y-delta capture
4. Respects Prefers-Reduced-Motion
5. Transform Only: Use transform + opacity, never layout thrashing

### Components (Reusable, Modular)
1. Hero Section
2. Feature Cards
3. Testimonials
4. CTA Buttons
5. Navigation
6. Footer
```

### ‏How to Use It‏

‏כשאתה מדבר ל-Claude Code:‏

```
"I need a new landing page for Tili. 
Before writing any HTML/CSS, 
read my CLAUDE.md and invoke the frontend design skill. 
Then build me a hero section with scroll-linked animations."
```

‏Claude עושה:‏
1. ✅ קורא CLAUDE.md‏
2. ✅ משתמש בצבעים brand (#2D4A2F, #C8963E)‏
3. ✅ משתמש בplayfair + Inter fonts‏
4. ✅ מוסיף scroll-linked animations עם spring easing‏
5. ✅ בודק RTL/LTR‏
6. ✅ כולל accessibility‏

---

## ‏Hack #2: Screenshot Loop‏

### ‏מה זה?‏

‏Screenshot Loop היא automation שמשווה את מה שבנינו לתמונת ייעד ואומרת ל-Claude לתקן שגיאות.‏

### ‏קצר עכשיו עדיין (תוכנה בשלב הבא)‏

‏עבור Tili, נהוג לנו:‏

**Manual Visual Comparison:**
1. ‏בנה landing page ב-localhost‏
2. ‏פתח ב-browser, בדוק כל section‏
3. ‏השווה ל-reference design‏
4. ‏אם משהו לא מתאים, אמור ל-Claude "Fix X"‏

**Automated Alternative (Future):**
```bash
npm run screenshot:loop
```

‏זה ישתמש ב-Puppeteer:‏
1. ‏Take screenshot of local site‏
2. ‏Compare to reference image‏
3. ‏Identify mismatches (color, layout, sizing)‏
4. ‏Tell Claude what to fix‏
5. ‏Iterate automatically‏

### ‏Why It Works‏

‏ב-5 Hacks הסרטון, הם הראו Claude Code בונה, מצלמה, משווה, ותוקן בעצמו — 2-3 סיבובים עד שהתאים ממש.‏

---

## ‏Hack #3: Using Reference Sites as Inspiration‏

### ‏מה זה?‏

‏אתה משתמש בעיצוב קיים כ-"target," ואתה אומר ל-Claude "Clone this, then apply my branding."‏

### ‏בנאנו עבור Tili:‏

**Reference:** `index-example.html`

‏זה landing page מלא שקוטלוג את כל עקרונות ה-5 Hacks:‏

**Sections:**
1. ‏Navigation sticky header‏
2. ‏Hero with video + scroll animations‏
3. ‏Features grid (6 cards)‏
4. ‏Testimonials section‏
5. ‏CTA section‏
6. ‏Footer‏

**How to Clone a Site in 5 Hacks:**

1. ‏**Take Full-Page Screenshot** (of reference)
   - ‏Open DevTools (F12)‏
   - ‏Cmd+Shift+P → "Capture full-size screenshot"‏

2. ‏**Copy Styles**
   - ‏DevTools → Elements → Styles panel‏
   - ‏Copy all CSS‏

3. ‏**Prompt Claude Code**
   ```
   "Clone this website.
   Here's the screenshot and the CSS.
   Then apply my Tili branding (colors, fonts, logo)."
   ```

4. ‏**Claude Builds, Screenshots, Compares**
   - ‏Writes HTML/CSS‏
   - ‏Screenshots result‏
   - ‏Compares to reference‏
   - ‏Fixes mismatches automatically‏

5. ‏**You Customize**
   ```
   "Change 'Get Started' button to 'הצטרף' (Hebrew).
   Change colors to our brand palette.
   Add our logo."
   ```

### ‏Why It Works‏

‏ציור תבנית מה-scratch הוא קשה. תבנית בעזרת reference הוא הרבה יותר מהיר ודיוק.‏

---

## ‏Hack #4: Individual Components‏

### ‏מה זה?‏

‏במקום לקחת כל העיצוב, אתה לוקח components בודדים ממקור כמו 21st.dev.‏

### ‏בנאנו עבור Tili:‏

**Component Library (ב-index-example.html):**

1. ‏**Feature Card**
   ```html
   <div class="feature-card">
     <div class="feature-icon">👨‍👩‍👧‍👦</div>
     <h3>קהילה חמה</h3>
     <p>תיאור...</p>
   </div>
   ```
   - ‏Hover: translateY(-8px) + elevated shadow‏
   - ‏Border-top: Gold accent‏

2. ‏**Testimonial Card**
   ```html
   <div class="testimonial">
     <div class="testimonial-quote">ציטוט...</div>
     <div class="testimonial-author">
       <div class="testimonial-avatar">ש</div>
       <div class="testimonial-name">שרה כהן</div>
     </div>
   </div>
   ```
   - ‏Hover: translateX(8px) + shadow‏
   - ‏Border-left: Gold‏

3. ‏**Primary CTA Button**
   ```html
   <button class="btn-primary">הצטרפות</button>
   ```
   - ‏Background: Gold (#C8963E)‏
   - ‏Hover: translateY(-3px) + floating shadow‏
   - ‏Easing: Spring cubic-bezier‏

4. ‏**Navigation**
   - ‏Sticky top‏
   - ‏RTL-aware‏
   - ‏Animated underline on hover‏

### ‏Where to Find Components‏

- **21st.dev** — High-quality components (backgrounds, buttons, animations)‏
- **Dribbble** — Design inspiration‏
- **Godly.website** — Real site examples‏
- **Awwwards** — Award-winning sites‏

### ‏How to Integrate a Component‏

```
"I want you to work in this background element.
Here's the code from 21st.dev:
[paste code]
Put it right behind the hero text."
```

‏Claude:‏
1. ‏Integrates component‏
2. ‏Respects brand colors‏
3. ‏Screenshots result‏
4. ‏Tells you if it's too distracting or pixelated‏

### ‏Important: Disable Screenshot Loop for Animations‏

‏אם component היא animated, אמור ל-Claude:‏

```
"Because this is an animated background,
do not use the screenshot tool to compare.
Just work in the code and I will let you know if we need changes."
```

‏בחינם, screenshot לא יוכל לתפוס תנועה ו-Claude תחושבה שהוא חסר משהו.‏

---

## ‏Deployment Pipeline: GitHub + Vercel‏

### ‏Step 1: Push to GitHub‏

```bash
cd /Users/dwdkhn/tiliapp
git add .
git commit -m "feat: professional landing page with video hero"
git push origin main
```

### ‏Step 2: Deploy to Vercel‏

1. ‏Go to Vercel.com‏
2. ‏Sign in with GitHub‏
3. ‏Click "Add New Project"‏
4. ‏Select tiliapp repository‏
5. ‏Click "Deploy"‏
6. ‏Your site is live at: `tiliapp.vercel.app`‏

### ‏Step 3: Custom Domain (Optional)‏

1. ‏In Vercel, go to Project Settings → Domains‏
2. ‏Buy a domain or add existing one‏
3. ‏Follow DNS walkthrough‏

### ‏Auto-Deploy Workflow‏

```
You make changes locally
         ↓
        npm run dev (test)
         ↓
      You like it
         ↓
   git push origin main
         ↓
  Vercel detects push
         ↓
 Auto-builds & deploys
         ↓
   Live site updates
```

---

## ‏Files Overview‏

### ‏בנינו:‏

| File | Purpose |
|------|---------|
| `CLAUDE.md` | System prompt, brand guidelines, workflow rules |
| `DESIGN-SYSTEM.md` | Detailed design documentation (colors, typography, components) |
| `index-example.html` | Example landing page with all 5 Hacks (standalone HTML) |
| `5-HACKS-IMPLEMENTATION.md` | This file — how-to guide |

### ‏עכשיו / Next Steps:‏

| Step | File | Action |
|------|------|--------|
| 1 | CLAUDE.md | Reference when building new pages |
| 2 | DESIGN-SYSTEM.md | Copy components, follow standards |
| 3 | index-example.html | Use as reference → Clone for new pages |
| 4 | Build new pages | Use Claude Code + CLAUDE.md |
| 5 | Deploy | GitHub → Vercel pipeline |

---

## ‏Quick Start: Building a New Page with 5 Hacks‏

### ‏Scenario: Create a "Places Directory" Landing Page‏

**Step 1: Prompt Claude Code**
```
"I want to build a new landing page for Tili Places Directory.
Before writing any code, 
read my CLAUDE.md and invoke the frontend design skill.

Target audience: Jewish families looking for kosher restaurants and scenic spots.

Sections needed:
- Hero (image or video background)
- Search/Filter UI
- Featured places grid (cards with ratings)
- Map integration (optional)
- CTA: 'Add Your Place'

Use my brand colors (#2D4A2F, #C8963E, #FDFAF4).
Font: Playfair + Inter.
Animations: Scroll-linked, spring easing.
RTL: Full Hebrew support."
```

**Step 2: Claude Does This**
- ✅ Reads CLAUDE.md‏
- ✅ Uses design system (colors, fonts, spacing)‏
- ✅ Builds HTML with scroll animations‏
- ✅ Includes RTL support‏
- ✅ Writes to localhost:5173‏
- ✅ Takes screenshots‏
- ✅ Compares to examples‏

**Step 3: You Test & Iterate**
```
"The search bar looks good, but the place cards 
are too wide on mobile. Stack them vertically 
and add a shadow on hover.
Also, 'Add Your Place' button should be more prominent."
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

## ‏Best Practices & Tips‏

### ‏Do's ✅‏

1. ‏Always reference CLAUDE.md in your prompts‏
2. ‏Test locally before pushing to GitHub‏
3. ‏Use feature branches for big changes‏
4. ‏Include accessibility from the start‏
5. ‏Test on mobile, tablet, desktop‏
6. ‏Use semantic HTML (`<nav>`, `<main>`, `<section>`)‏
7. ‏Optimize images (WebP) and videos (MP4 + WebM)‏

### ‏Don'ts ❌‏

1. ‏Don't hardcode colors — use CSS variables‏
2. ‏Don't skip RTL testing‏
3. ‏Don't use Tailwind defaults — customize per CLAUDE.md‏
4. ‏Don't auto-deploy without testing locally‏
5. ‏Don't forget alt text on images‏
6. ‏Don't add heavy animations to mobile without testing‏

---

## ‏Resources‏

### ‏5 Hacks Official‏
- 📄 **PDF Guide**: "5 Hacks to Build Professional Websites with Claude Code" (Nate Herk)‏
- 📺 **Video**: youtube.com/@nateherk‏

### ‏Component & Inspiration Libs‏
- 🎨 **21st.dev** — High-quality components‏
- 📌 **Dribbble** — Design inspiration‏
- 🌐 **Godly.website** — Real site examples‏
- 🏆 **Awwwards** — Award-winning sites‏

### ‏Accessibility‏
- ♿ **WCAG 2.1** — Web Content Accessibility Guidelines‏
- 🛠️ **axe DevTools** — Browser extension for a11y auditing‏
- 🔍 **Lighthouse** — Chrome DevTools accessibility score‏

### ‏Media Optimization‏
- 📸 **Sharp** — Image optimization (WebP)‏
- 🎬 **FFmpeg** — Video optimization (MP4, WebM)‏

---

## ‏Questions?‏

‏עבור שאלות:‏
1. ‏Check DESIGN-SYSTEM.md for design specs‏
2. ‏Read CLAUDE.md for workflow rules‏
3. ‏Look at index-example.html for component examples‏
4. ‏Ask Claude Code with CLAUDE.md context‏

---

‏**Version:** 1.0  
‏**Last Updated:** December 8, 2024  
‏**Status:** Ready for Implementation  
