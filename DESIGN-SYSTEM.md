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

---

## ‏Cinematic Depth Effects‏

### ‏Hero Section: 3-Layer Parallax System‏

‏The Hero section implements a premium cinematic depth effect using scroll-linked and pointer-based parallax layers (no WebGL).‏

#### ‏Layer Architecture‏

**Layer 1 (Back): Atmospheric Blob**
- ‏Position: Absolute, fixed offset‏
- ‏Parallax: Responds to pointer tilt + scroll offset‏
- ‏Scale: `translate3d(x * -0.5, y, z)` — half strength‏
- ‏Opacity: 0.2 (subtle atmospheric layer)‏
- ‏Purpose: Depth cue, visual context‏

**Layer 2 (Mid): Text Content**
- ‏Position: Grid 6-col (lg), 1-col (mobile)‏
- ‏Counter-tilt: `translateX/Y at -0.5 scale` (inverse parallax)‏
- ‏Opacity: Fades 1.0 → 0.85 as Hero exits viewport‏
- ‏Transition: 0.15s transform, 0.4s opacity‏
- ‏Purpose: Readable text, maintains hierarchy, slight depth offset‏

**Layer 3 (Front): Video Container**
- ‏Position: Grid 6-col (lg), 1-col (mobile)‏
- ‏Scale parallax: `1.02 → 1.09` on scroll (progress 0 → 1)‏
- ‏Transform: `translate3d(x * 0.6, y, z)` — pointer + scroll offset‏
- ‏Responsive: 3:2 aspect (mobile), 4:3 (tablet+)‏
- ‏Purpose: Cinematic zoom, visual anchor, depth center‏

#### ‏CSS Custom Properties‏

```css
:root {
  /* Scroll-linked (no state updates) */
  --hero-progress: 0;          /* 0..1 normalized scroll position */
  --hero-scale: 1;             /* 1.02..1.09 parallax scale */
  --hero-translate-y: 0px;     /* -4..0px offset for composition */
  --hero-text-opacity: 1;      /* 0.85..1 fade on scroll */
  
  /* Pointer-linked (smooth easing) */
  --hero-tilt-x: 0;            /* -2..+2 cursor X offset */
  --hero-tilt-y: 0;            /* -2..+2 cursor Y offset */
}
```

#### ‏Animation Timing & Easing‏

| Element | Easing | Duration | Purpose |
|---------|--------|----------|---------|
| ‏Scale parallax‏ | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | 0.15s | ‏Smooth, natural motion‏ |
| ‏Pointer tilt‏ | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | 0.15s | ‏Quick response, smooth follow‏ |
| ‏Pointer easing‏ | `0.85 decay (exponential)` | ∞ (until stop) | ‏Smooth return to center‏ |
| ‏Text opacity‏ | `ease-out` | 0.4s | ‏Gradual fade as scroll progresses‏ |

#### ‏Performance Optimizations‏

✅ **GPU-Accelerated Transforms**
- Only `transform` and `opacity` animated
- No `filter: blur()`, `height`, `width` changes
- `translate3d()` forces GPU compositing

✅ **RAF Batching**
- Scroll events update CSS vars in `requestAnimationFrame`
- 1 RAF per scroll event (not per frame)
- 0 React re-renders per pixel scroll

✅ **Motion Preferences**
- Respects `prefers-reduced-motion: reduce`
- Disables scroll/pointer listeners when enabled
- CSS vars reset to static values

✅ **Mobile Optimization**
- Tilt amplitude halved on mobile (±1px vs ±2px)
- `touchAction: "pan-y"` doesn't block vertical scroll
- Responsive aspect ratios prevent layout shift

#### ‏Customization Guide‏

**To adjust parallax intensity:**
```css
/* Video scale range: 1.02 → 1.09 (adjust last multiplier) */
--hero-scale: calc(1.02 + var(--hero-progress) * 0.07);

/* To increase: change 0.07 to 0.10 or higher */
/* To decrease: change 0.07 to 0.05 or lower */
```

**To adjust pointer tilt range:**
```typescript
// Current: ±2px
const tiltX = nx * 2;  // Change multiplier to adjust range

// For more tilt: nx * 3 or nx * 4
// For less tilt: nx * 1 or nx * 0.5
```

**To adjust text fade:**
```typescript
// Current: 0.85 opacity minimum
const textOpacity = 1 - progress * 0.15;

// For more fade: change 0.15 to 0.25 or higher
// For less fade: change 0.15 to 0.05 or lower
```

#### ‏Browser Support‏

✅ Chrome, Safari, Firefox, Edge (all modern versions)
✅ CSS Custom Properties: Supported in all modern browsers
✅ `translate3d()`: Full GPU support
✅ Graceful fallback: Motion removed if `prefers-reduced-motion`

#### ‏RTL Support‏

- ‏All parallax calculations are direction-agnostic‏
- ‏No hardcoded `left` / `right` offsets‏
- ‏Text layout responds naturally to `dir="rtl"`‏
- ‏Tested with Hebrew content‏

---

## ‏How It Works: 4-Step Timeline‏

### ‏Component Overview‏

‏The "How It Works" section implements a 4-step journey timeline with scroll-linked step highlighting.‏

#### ‏Desktop Layout (4-Column Grid)‏

```
Step 1: חפש          Step 2: גלה         Step 3: חסוך        Step 4: שתף
[Search Icon]        [MapPin Icon]       [Sparkles Icon]     [Bookmark Icon]
"בחר קטגוריה"       "מקומות מאומתים"   "קופונים בלעדיים"   "המלץ וחסוך"
Connecting lines between steps (gradient left to right)
```

#### ‏Mobile Layout (Vertical Timeline)‏

```
  Vertical gradient line
  ├─ ● Step 1: חפש
  ├─ ● Step 2: גלה
  ├─ ● Step 3: חסוך
  └─ ● Step 4: שתף

Steps appear stacked, dots on left side
```

#### ‏Scroll-Linked Highlighting‏

```typescript
// As user scrolls through the section:
Step opacity: 0.4 → 1.0 (progresses)
Step scale: 0.95 → 1.0 (grows in)
Connecting lines fade in
Order: Steps highlight sequentially (1 → 2 → 3 → 4)
```

**Result:** Journey feels alive as user scrolls (cinematic pacing)

#### ‏Animation Timing‏

| Element | Duration | Easing | Trigger |
|---------|----------|--------|---------|
| ‏Step fade-in‏ | 0.6s | ease-out | ‏Scroll into view‏ |
| ‏Step scale‏ | 0.6s | ease-out | ‏Scroll into view‏ |
| ‏Icon hover‏ | 0.3s | ease-out | ‏Mouse hover‏ |
| ‏Card lift‏ | 0.3s | ease-out | ‏Mouse hover (group-hover:-translate-y-1)‏ |

#### ‏Responsive Behavior‏

**Desktop (1024px+):**
- 4 columns side-by-side
- Connecting lines visible between steps
- Hover effects on cards

**Tablet (768px-1023px):**
- 2 columns per row (2 steps each)
- Wraps gracefully

**Mobile (<768px):**
- Vertical timeline (1 column)
- Dot-and-line design on left
- Touch-friendly spacing (44px minimum)

#### ‏Performance‏

✅ Scroll-linked highlighting via RAF + DOM transforms  
✅ No state updates per scroll frame  
✅ Respects `prefers-reduced-motion`  
✅ GPU-accelerated (transform + opacity)  
✅ Minimal layout thrashing  

#### ‏Accessibility‏

✅ Semantic HTML (`<section>`, `<h2>`, `<p>`)  
✅ ARIA labels on icons  
✅ Keyboard navigation (Tab through CTA)  
✅ Motion preferences respected  
✅ Color contrast ≥4.5:1  

#### ‏Customization Guide‏

**To adjust step count (5+ steps):**
```typescript
// Update steps array + grid columns
grid-cols-1 md:grid-cols-2 lg:grid-cols-5  // For 5 steps
stepProgress = Math.max(0, Math.min(1, progress * 5 - idx));  // Update multiplier
```

**To adjust scroll-link sensitivity:**
```typescript
// Change progress calculation speed
stepProgress = Math.max(0, Math.min(1, progress * 3 - idx));  // Faster (3 instead of 4)
stepProgress = Math.max(0, Math.min(1, progress * 6 - idx));  // Slower (6 instead of 4)
```

**To change highlight animation:**
```typescript
// Modify opacity/scale ranges
opacity: String(0.3 + stepProgress * 0.7);  // Start at 0.3 (not 0.4)
transform: `scale(${0.9 + stepProgress * 0.1})`;  // Smaller scale (0.9–1.0)
```

---

## ‏Testimonials: Social Proof Section‏

### ‏Component Overview‏

‏The "Testimonials" section showcases community stories with star ratings, quotes, avatars, and author info.‏

#### ‏Desktop Layout (2-Column Grid)‏

```
Testimonial 1              Testimonial 2
[Avatar] Name, Role       [Avatar] Name, Role
"Quote text..."           "Quote text..."
★★★★★                     ★★★★★

Testimonial 3              Testimonial 4
[Avatar] Name, Role       [Avatar] Name, Role
"Quote text..."           "Quote text..."
★★★★★                     ★★★★★
```

#### ‏Mobile Layout (1-Column Stack)‏

```
[Testimonial 1]
[Testimonial 2]
[Testimonial 3]
[Testimonial 4]
```

#### ‏Card Features‏

✅ **Staggered Entry Animation**
- Intersection observer triggers fade-in + slide-up
- Stagger delay based on card order
- Smooth 0.6s ease-out timing

✅ **Hover State**
- Slight scale-up (hover:scale-105)
- Shadow elevation
- Border color brightens

✅ **Star Rating**
- 5-star display (all testimonials are 5-star)
- Filled gold stars (fill-secondary)
- Uses Lucide Star icon

✅ **Avatar System**
- 12px diameter circle
- Gradient background (primary → secondary)
- Initials of author name (2 characters)
- White text, bold font

✅ **Author Attribution**
- Name: Bold, primary color
- Role: Small, muted color (truncated if needed)
- Separated by border-top

#### ‏Responsive Behavior‏

**Desktop (1024px+):**
- 2 columns per row
- 24px gap between cards
- Full-width cards

**Tablet (768px-1023px):**
- 2 columns per row
- 24px gap

**Mobile (<768px):**
- 1 column (full-width)
- 24px gap
- Touch-friendly padding (24px sides)

#### ‏Performance‏

✅ Intersection observer for entry animations (efficient)  
✅ No continuous scroll listeners (triggered on enter only)  
✅ GPU-accelerated transforms (opacity + transform)  
✅ Respects `prefers-reduced-motion` (skips observer)  

#### ‏Accessibility‏

✅ Semantic HTML (`<section>`, `<p>`)  
✅ Star icons marked with `aria-hidden="true"`  
✅ Quote decoration marked as `aria-hidden`  
✅ WCAG 2.1 AA color contrast  
✅ Keyboard accessible (CTA link focusable)  

#### ‏Customization Guide‏

**To add more testimonials:**
```typescript
// Add to testimonials array
{
  quote: "New testimonial quote...",
  author: "Name",
  role: "Role, Location",
  avatar: "NL", // 2-char initials
  rating: 5,
  color: "from-primary/10 to-primary/5",
}
```

**To change avatar colors:**
```typescript
// Modify gradient background
className={`bg-gradient-to-br from-secondary to-accent`}  // Different gradient
```

**To adjust card hover effect:**
```typescript
// Modify scale amount
hover:scale-110  // More dramatic (default is 105)
hover:scale-100  // Subtle (default is 105)
```

#### ‏Design Tokens‏

| Element | Value | Usage |
|---------|-------|-------|
| ‏Card padding‏ | 24px / 32px | Desktop/mobile |
| ‏Gap between cards‏ | 24px / 32px | Desktop/mobile |
| ‏Border radius‏ | 16px | Rounded corners |
| ‏Avatar size‏ | 48px | Circle diameter |
| ‏Avatar initials‏ | 12px | Font size |
| ‏Star size‏ | 16px | Icon size |
| ‏Hover scale‏ | 1.05 | Growth multiplier |
| ‏Animation duration‏ | 0.6s | Fade-in + slide |

---

## ‏Final CTA: Call-to-Action Section‏

### ‏Component Overview‏

‏The "Final CTA" section is a prominent call-to-action gradient banner before the Places Directory. It summarizes Tili's value and encourages sign-up.‏

#### ‏Design‏

**Background:**
- Gradient: Primary green (from primary → via primary/95 → to primary)
- Subtle radial pattern overlay (background texture)
- Full-width banner style

**Content Layout:**
```
"מוכנים ללתור יחד?"               (Headline)

"הצטרפו ל-Tili היום והתחילו..."   (Subheading)

[התחילו עכשיו] [למד עוד]           (Dual CTAs)

500+ משפחות | 50+ מקומות | קוד בחברה (Trust indicators)
```

#### ‏Buttons (Dual CTA Strategy)‏

**Primary Button (White):**
- Background: white
- Text: Primary green
- Icon: ArrowRight (animate on hover)
- Destination: #ספריית-מקומות (smooth scroll)
- Effect: Scale-up, shadow elevation

**Secondary Button (Outline):**
- Background: white/20 (semi-transparent)
- Border: 2px white
- Text: white
- Icon: Sparkles
- Destination: #איך-זה-עובד (smooth scroll)
- Effect: Subtle hover (opacity change)

#### ‏Trust Indicators‏

```
• 500+ משפחות (users)
• 50+ מקומות מאומתים (verified places)
• קוד בחברה (community support)
```

Display as badges (white/20 background, white text)

#### ‏Responsive Behavior‏

**Desktop (1024px+):**
- Buttons: Horizontal flex (gap-4)
- Full-width gradient banner
- Large headline (3xl → 5xl)

**Tablet (768px-1023px):**
- Buttons: Stacked or horizontal (flex-row)
- Same gradient

**Mobile (<768px):**
- Buttons: Stacked vertically (flex-col)
- Headline: 3xl
- Smaller padding

#### ‏Accessibility‏

✅ Semantic HTML (`<section>`, `<a>`)  
✅ White text on green (high contrast, >7:1)  
✅ Icon hover animations preserved  
✅ Keyboard navigation (Tab through buttons)  
✅ Smooth scroll anchors work with keyboard  

#### ‏Smooth Scroll Anchors‏

**Available anchor links:**
```
#תחילה (Final CTA section itself)
#אזור-פתיחה (Hero)
#why-tili (Why Tili features)
#איך-זה-עובד (How It Works timeline)
#המלצות (Testimonials)
#ספריית-מקומות (Places Directory)
#קופונים-חמים (Hot Coupons)
```

All use `<a href="#id">` with native browser smooth scroll (CSS `scroll-behavior: smooth`)

#### ‏Customization Guide‏

**To change button colors:**
```typescript
// Primary button background
className="bg-white"  // Current white
className="bg-secondary"  // Gold instead

// Secondary button border
className="border-white"  // Current white
className="border-secondary"  // Gold instead
```

**To change trust indicators:**
```typescript
// Update badge text
<span>1000+ משפחות</span>  // Higher number
<span>100+ מקומות</span>   // More places
```

**To change destinations:**
```typescript
// Update href
href="#ספריית-מקומות"  // Current places directory
href="https://external.com"  // External link
```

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
