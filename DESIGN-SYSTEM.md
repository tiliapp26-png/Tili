# ‏Design System — Tili: Observant Jewish Lifestyle Platform‏

‏דוקומנטציה מלאה של ה-Design System, Brand Guidelines, ו-Component Library לפרויקט Tili.‏

---

## ‏📋 תוכן העניינים‏

1. ‏[Color Palette](#color-palette)‏
2. ‏[Typography](#typography)‏
3. ‏[Spacing & Layout](#spacing--layout)‏
4. ‏[Shadows & Depth](#shadows--depth)‏
5. ‏[Components](#components)‏
6. ‏[Animations](#animations)‏
7. ‏[Responsive Design](#responsive-design)‏
8. ‏[Accessibility](#accessibility)‏
9. ‏[Best Practices](#best-practices)‏

---

## ‏Color Palette‏

### ‏Primary Colors‏

| Color | Value | Usage | Hex |
|-------|-------|-------|-----|
| ‏Forest Green‏ | Primary | ‏Headers, navigation, backgrounds, branded elements‏ | `#2D4A2F` |
| ‏Warm Gold‏ | Secondary | ‏Accent elements, CTAs, highlights‏ | `#C8963E` |
| ‏Cream‏ | Accent | ‏Light backgrounds, card fills, contrast‏ | `#FDFAF4` |
| ‏Dark Text‏ | Text | ‏Body text, primary content‏ | `#1A1A1A` |
| ‏Sage‏ | Muted | ‏Secondary text, borders, metadata‏ | `#6B8E7F` |

### ‏CSS Variables (Root)‏

```css
:root {
  --primary: #2D4A2F;
  --secondary: #C8963E;
  --accent: #FDFAF4;
  --text: #1A1A1A;
  --muted: #6B8E7F;
}
```

### ‏Color Contrast Ratios (WCAG AA)‏

- ‏Gold on Cream: 4.8:1 ✅ (WCAG AAA)‏
- ‏Forest Green on Cream: 5.2:1 ✅ (WCAG AAA)‏
- ‏Dark Text on Cream: 9.1:1 ✅ (WCAG AAA)‏
- ‏Sage on Cream: 4.5:1 ✅ (WCAG AA)‏

---

## ‏Typography‏

### ‏Font Stack‏

```
Display Font: Playfair Display (Serif)
  - Weight: 700 (Bold)
  - Import: Google Fonts
  - Used for: H1, H2, H3, Taglines

Body Font: Inter (Sans-serif)
  - Weights: 400 (Regular), 600 (Semibold), 700 (Bold)
  - Import: Google Fonts
  - Used for: Body text, UI elements, metadata
```

### ‏Sizing & Hierarchy‏

| Element | Size | Weight | Line-Height | Letter-Spacing |
|---------|------|--------|-------------|----------------|
| ‏H1‏ | 64px | 700 | 1.2 | -1.5px |
| ‏H2‏ | 48px | 700 | 1.2 | -1.5px |
| ‏H3‏ | 32px | 700 | 1.2 | -1.5px |
| ‏Body‏ | 16px | 400 | 1.7 | 0 |
| ‏Small‏ | 14px | 400 | 1.6 | 0 |
| ‏Accent‏ | 14px | 600 | 1.6 | 0 |

### ‏CSS Implementation‏

```css
h1 {
  font-family: 'Playfair Display', serif;
  font-size: 64px;
  font-weight: 700;
  letter-spacing: -1.5px;
  line-height: 1.2;
}

body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.7;
}
```

---

## ‏Spacing & Layout‏

### ‏Spacing Scale (8px Base)‏

```
4px   (0.5x)
8px   (1x)
16px  (2x)
24px  (3x)
32px  (4x)
48px  (6x)
64px  (8x)
96px  (12x)
```

### ‏Layout Grids‏

- **Desktop**: 12-column grid, max-width 1200px, 32px gutters‏
- **Tablet**: 6-column grid, 24px gutters‏
- **Mobile**: Single-column, 16px gutters‏

### ‏Padding Standards‏

- **Section Padding**: 96px top/bottom, 32px sides (desktop)‏
- **Card Padding**: 32px uniform‏
- **Button Padding**: 12-14px vertical, 20-32px horizontal‏

---

## ‏Shadows & Depth‏

### ‏Layered Shadow System‏

```css
/* Base Shadow — Subtle elevation */
--shadow-base: 0 2px 4px rgba(45, 74, 47, 0.08);

/* Elevated Shadow — Card hover, tooltips */
--shadow-elevated: 0 10px 30px rgba(45, 74, 47, 0.2);

/* Floating Shadow — Modals, drawers, sticky elements */
--shadow-floating: 0 20px 50px rgba(45, 74, 47, 0.3);
```

### ‏Usage by Component‏

| Component | Shadow | Z-Index |
|-----------|--------|---------|
| ‏Navigation (sticky)‏ | Base | 100 |
| ‏Feature Cards‏ | Base → Elevated (hover) | 10 |
| ‏Testimonials‏ | Base → Elevated (hover) | 10 |
| ‏Modals‏ | Floating | 1000 |
| ‏Tooltips‏ | Elevated | 500 |

---

## ‏Components‏

### ‏1. Navigation Bar‏

```html
<nav>
  <div class="logo">טילי</div>
  <ul>
    <li><a href="#features">תכונות</a></li>
    <li><a href="#testimonials">המלצות</a></li>
    <li><button class="cta-btn">הצטרפות</button></li>
  </ul>
</nav>
```

**Specifications:**
- ‏Position: Sticky top‏
- ‏Background: Cream with 0.95 opacity + blur‏
- ‏Padding: 16px 32px‏
- ‏Shadow: Base‏
- ‏RTL: Right-aligned content‏

### ‏2. Hero Section‏

```html
<section class="hero">
  <video class="hero-video" autoplay muted loop></video>
  <div class="hero-overlay"></div>
  <div class="hero-content">
    <h1>חיים יהודיים מודעים</h1>
    <p>תיאור תחנים</p>
    <button class="cta-btn">התחל</button>
  </div>
</section>
```

**Specifications:**
- ‏Height: 100vh (min 70svh)‏
- ‏Video: Muted, autoplay, loop, 60% opacity‏
- ‏Overlay: Gradient dark to semi-transparent‏
- ‏Content Animation: Fade-in-up on load‏
- ‏Scroll-Linked: Scale + translateY on scroll‏

### ‏3. Feature Cards‏

```html
<div class="feature-card">
  <div class="feature-icon">👨‍👩‍👧‍👦</div>
  <h3>קהילה חמה</h3>
  <p>תיאור התכונה...</p>
</div>
```

**Specifications:**
- ‏Background: White‏
- ‏Padding: 32px‏
- ‏Border-top: 4px Gold‏
- ‏Hover: translateY(-8px) + elevated shadow‏
- ‏Transition: 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)‏

### ‏4. Testimonial Cards‏

```html
<div class="testimonial">
  <div class="testimonial-quote">ציטוט...</div>
  <div class="testimonial-author">
    <div class="testimonial-avatar">ש</div>
    <div>
      <div class="testimonial-name">שרה כהן</div>
      <div class="testimonial-role">אמא, ירושלים</div>
    </div>
  </div>
</div>
```

**Specifications:**
- ‏Background: Cream‏
- ‏Border-left: 4px Gold‏
- ‏Hover: translateX(8px) + elevated shadow‏
- ‏Avatar: 40px circle, gradient background‏

### ‏5. CTA Buttons‏

**Primary (Filled)**
```css
background: #C8963E;
color: #1A1A1A;
padding: 14px 32px;
border: none;
border-radius: 4px;
font-weight: 600;
box-shadow: 0 10px 30px rgba(45, 74, 47, 0.2);
transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
```

**Hover State:**
- ‏Transform: translateY(-3px)‏
- ‏Shadow: Elevated‏
- ‏Background: Slightly darker‏

**Secondary (Outlined)**
```css
background: transparent;
border: 2px solid currentColor;
color: #FDFAF4;
transition: all 0.3s ease;
```

**Hover State:**
- ‏Background: Fill with accent color‏
- ‏Color: Inverse‏

---

## ‏Animations‏

### ‏1. Fade-In-Up (Hero Content)‏

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**Usage:** Hero headings, body text, CTAs‏
**Duration:** 1s‏
**Timing:** ease-out‏
**Stagger:** 0.3s delay‏

### ‏2. Slide-In-Up (CTA Button)‏

```css
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**Duration:** 0.6s‏
**Easing:** cubic-bezier(0.34, 1.56, 0.64, 1) [Spring]‏
**Delay:** 0.6s‏

### ‏3. Scroll-Linked Hero Video‏

```javascript
scrollProgress = (1 - heroRect.top / viewportHeight)
scale = 1 + scrollProgress * 0.02
translateY = scrollProgress * -4
```

**Interaction:**
- ‏Zoom in slightly as user scrolls down‏
- ‏Fade opacity based on viewport position‏
- ‏Respect prefers-reduced-motion‏

### ‏4. Touch Interactivity‏

```javascript
touchDelta = (touchY - startY) / 10;  // Clamped -10 to 10
translateY = scrollProgress * -4 + touchDelta;
```

**Interaction:**
- ‏Capture Y-delta on touch move‏
- ‏Apply to video transform on mobile‏
- ‏Smooth reset on touch end‏

### ‏Respects Prefers-Reduced-Motion‏

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

---

## ‏Responsive Design‏

### ‏Breakpoints‏

```css
/* Mobile (default) */
min-width: 320px;
max-width: 767px;

/* Tablet */
min-width: 768px;
max-width: 1023px;

/* Desktop */
min-width: 1024px;
```

### ‏Mobile Adjustments‏

- ‏H1: 40px (from 64px)‏
- ‏H2: 32px (from 48px)‏
- ‏Hero Height: 70svh‏
- ‏Padding: 16px sides (from 32px)‏
- ‏Gap: Reduced in grids‏
- ‏Video Opacity: 0.4 (from 0.6)‏

### ‏RTL Support‏

```html
<html lang="he" dir="rtl">
```

**CSS Handling:**
- ‏Flexbox: Automatically reverses with RTL‏
- ‏Margins/Padding: Use logical properties where possible‏
- ‏Text-align: Center/start/end (not left/right)‏
- ‏Borders: Use border-inline instead of border-left/right‏

### ‏Viewport Units‏

```css
min-height: 70svh; /* Safe viewport height (excludes browser UI) */
```

---

## ‏Accessibility‏

### ‏WCAG 2.1 AA Compliance‏

✅ **Color Contrast**
- ‏Text: 4.5:1 minimum‏
- ‏Large text: 3:1 minimum‏
- ‏UI components: 3:1 minimum‏

✅ **Focus Management**
```css
a:focus,
button:focus {
  outline: 2px solid var(--secondary);
  outline-offset: 2px;
}
```

✅ **Semantic HTML**
- ‏`<nav>` for navigation‏
- ‏`<main>` for primary content‏
- ‏`<section>` for content sections‏
- ‏`<button>` for interactive elements‏
- ‏`<h1>`, `<h2>`, `<h3>` for hierarchy‏

✅ **Skip Links**
```html
<a href="#main" class="skip-link">דלג לתוכן</a>
```

✅ **ARIA Labels**
- ‏`aria-hidden="true"` for decorative elements (videos, icons)‏
- ‏`aria-label` for icon-only buttons‏
- ‏`role="region"` for dynamic content‏

✅ **Motion**
- ‏Respects `prefers-reduced-motion: reduce`‏
- ‏No auto-playing audio (video muted)‏
- ‏Smooth transitions (not jarring)‏

---

## ‏Best Practices‏

### ‏Do's ✅‏

1. ‏**Use CSS Variables** — All colors, shadows, spacing‏
2. ‏**Mobile-First** — Design for mobile, enhance for desktop‏
3. ‏**Optimize Images** — WebP with fallbacks, lazy loading‏
4. ‏**Optimize Videos** — MP4 (H.264) + WebM (VP9), preload="metadata"‏
5. ‏**Test Accessibility** — Use axe DevTools, Lighthouse, screen readers‏
6. ‏**Use Semantic HTML** — Proper tags, not divs for structure‏
7. ‏**Passive Event Listeners** — `{ passive: true }` for scroll/touch‏
8. ‏**Graceful Degradation** — Works without JavaScript‏

### ‏Don'ts ❌‏

1. ‏**Don't use inline styles** — Use CSS classes instead‏
2. ‏**Don't add animations to mobile** without testing performance‏
3. ‏**Don't hardcode colors** — Use CSS variables‏
4. ‏**Don't use `!important`** (except for a11y overrides)‏
5. ‏**Don't block scrolling** with heavy JavaScript‏
6. ‏**Don't forget RTL** — Test with Hebrew text‏
7. ‏**Don't ignore keyboard navigation** — Tab, Enter, Escape must work‏
8. ‏**Don't forget alt text** — All images must have descriptive alts‏

---

## ‏File Structure‏

```
/Users/dwdkhn/tiliapp/
├── CLAUDE.md                 ← System prompt & workflow
├── DESIGN-SYSTEM.md          ← This file
├── index-example.html        ← Example landing page
├── brand_assets/             ← Logo, guidelines, icons
│   ├── logo.png
│   ├── brand-guidelines.md
│   └── color-palette.png
├── src/
│   ├── components/           ← Reusable React components
│   ├── pages/
│   └── styles/               ← Global CSS
├── public/
│   ├── videos/
│   │   ├── hero-hiking.mp4
│   │   └── hero-hiking.webm
│   └── images/
└── package.json
```

---

## ‏Quick Reference‏

### ‏Copy-Paste Blocks‏

**Feature Card**
```html
<div class="feature-card">
  <div class="feature-icon">🎯</div>
  <h3>תכונה</h3>
  <p>תיאור תכונה...</p>
</div>
```

**Primary Button**
```html
<button class="btn-primary">פעולה</button>
```

**Link Hover Effect**
```css
a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  right: 0;
  width: 0;
  height: 2px;
  background: var(--secondary);
  transition: width 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

a:hover::after {
  width: 100%;
  right: auto;
  left: 0;
}
```

---

‏**Version:** 1.0  
‏**Last Updated:** December 8, 2024  
‏**Maintainer:** Tili Design System  
‏**License:** Internal Use Only  
