# Tili Design System — Style Recipe

**Project:** Tili — A Jewish Family Leisure & Dining Guide  
**Purpose:** Curated places (kosher restaurants, attractions, nature trails, spas) with coupons, accessibility checks, Shabbat info for religious families in Israel.  
**Target Audience:** Religious & ultra-orthodox Jewish families (25–55), seeking quality family experiences aligned with their values.  
**Style Philosophy:** Warm, organic, family-centered; no AI-generic feel. Intentional, human-made aesthetic.

---

## 1. Visual Language

### Color Palette (Bean & Bloom Inspired)

| Color Name | Hex | RGB | Usage | Purpose |
|------------|-----|-----|-------|---------|
| **Cream** | `#F5F0E8` | 245, 240, 232 | Main background | Warm, calm anchor |
| **Deep Forest** | `#2D4A2F` | 45, 74, 47 | Primary text, buttons, icons | Trust, nature, stability |
| **Warm Amber** | `#C8963E` | 200, 150, 62 | Highlights, deal tags, accents | Warmth, luxury, heritage |
| **Soft Sage** | `#8FA37D` | 143, 163, 125 | Secondary accents, borders | Softness, balance |
| **Charcoal Text** | `#1C2B1E` | 28, 43, 30 | Body text, labels | High contrast, readability |
| **Off-White Card** | `#FDFAF4` | 253, 250, 244 | Card backgrounds, overlays | Clean, elevated |
| **Soft Sand** | `#EDE8DC` | 237, 232, 220 | Muted backgrounds, dividers | Subtle separation |
| **Sage Grey** | `#6B7B6E` | 107, 123, 110 | Muted text, placeholders | Quiet hierarchy |

### Typography

| Element | Font | Weight | Size | Line Height | Usage |
|---------|------|--------|------|-------------|-------|
| **Headline 1** | Rubik Serif | Bold (700) | 44–48px | 1.1 | Hero titles, page headers |
| **Headline 2** | Rubik Serif | Bold (700) | 32–36px | 1.15 | Section headers |
| **Headline 3** | Rubik Serif | Bold (700) | 24–28px | 1.2 | Card titles, subsections |
| **Body Text** | Heebo Sans | Regular (400) | 14–16px | 1.6 | Paragraphs, descriptions |
| **Button Text** | Heebo Sans | Medium (600) | 14–16px | 1.4 | CTA labels |
| **Small Text** | Heebo Sans | Regular (400) | 12–13px | 1.5 | Captions, metadata |
| **Monospace** | JetBrains Mono | Regular (400) | 13px | 1.5 | Code, coupon codes |

### Materials & Texture

| Material | CSS | Opacity | Usage |
|----------|-----|---------|-------|
| **Glass (Surface)** | `backdrop-filter: blur(16px)` | 70% | Modal overlays, floating panels |
| **Soft Shadow** | `0 2px 8px rgba(28, 43, 30, 0.08)` | — | Cards, elevation |
| **Medium Shadow** | `0 4px 16px rgba(28, 43, 30, 0.12)` | — | Modals, dropdowns |
| **Glow (Primary)** | `box-shadow: 0 0 20px rgba(45, 74, 47, 0.2)` | — | Hover states, focus rings |

### Composition Principles

1. **Breathing Room:** 20–40px padding around content; never cramped.
2. **Hierarchy by Whitespace:** Sections separated by 32–48px; micro-interactions (card spacing) 16–24px.
3. **Text-Dominant Design:** 50–60% of card height for copy, 40–50% for image.
4. **Button Breathing:** Buttons never fill 100% of container; always 80% max-width.
5. **Visual Weight:** Heavy images balanced by light backgrounds; warm colors anchor cool text.

---

## 2. Aspect Ratios & Frame Specifications

### Desktop (≥1024px)

| Component | Aspect Ratio | Dimensions (px) | Notes |
|-----------|--------------|-----------------|-------|
| **Hero Banner** | 16:9 (landscape) | 1200×675 | Full-width immersive top hero |
| **Hero Secondary Image** | 4:3 | 600×450 | Photo inset on right column |
| **Place Card** | 4:3 | 400×300 | Grid gallery (3 columns) |
| **Coupon Card** | 16:9 | 400×225 | Carousel items (edge-peeking) |
| **Featured Deal Banner** | 2:1 | 800×400 | Promo section image |
| **Partner Benefits Photo** | 3:4 | 400×533 | Vertical portrait (business owner) |
| **Blog/Article Image** | 16:9 | 1000×562 | Wide supporting visuals |

### Tablet (640px – 1023px)

| Component | Aspect Ratio | Dimensions (px) | Notes |
|-----------|--------------|-----------------|-------|
| **Hero Banner** | 3:2 | 640×427 | Narrower, still immersive |
| **Place Card** | 4:3 | 320×240 | 2 columns per row |
| **Coupon Card** | 16:9 | 320×180 | Smaller carousel |
| **Partner Photo** | 3:4 | 300×400 | Scales down proportionally |

### Mobile (< 640px)

| Component | Aspect Ratio | Dimensions (px) | Notes |
|-----------|--------------|-----------------|-------|
| **Hero Banner** | 3:2 | Full width, 213–280px height | Portrait-friendly |
| **Place Card** | 4:3 | Full width, 240px height | 1 column stacking |
| **Coupon Card** | 16:9 | Full width, 160px height | Vertical carousel with edge peek |
| **Partner Photo** | 3:4 | 100% width, auto height | Fills container proportionally |
| **Bottom Navigation Bar** | Fixed 56px height | 100% × 56px | Persistent tab bar |

### Image Optimization

- **Source Format:** WebP (primary), PNG (fallback)
- **Object-Fit:** `contain` (preserve full image, no cropping); background color fills empty space
- **Lazy Loading:** `loading="lazy"` for below-fold images; `loading="eager"` for hero
- **Responsive Sizes:** Generate 480px, 768px, 1200px, 1920px variants
- **Quality:** 85% JPEG/WebP; acceptable compression vs. quality trade-off

---

## 3. Visual Asset Inventory

### Required Static Images

| Asset | Quantity | Dimensions (Source) | Use Case | Current Status |
|-------|----------|-------------------|----------|-----------------|
| **Hero Background** | 1 | 1200×900 (4:3) | Home page hero | ✅ family-hiking-nature.webp |
| **Place Card Photos** | 15 | 1200×900 (4:3) | Restaurant, attraction, nature trail cards | ✅ All 15 assigned & unique |
| **Coupon Card Images** | 7 | 1200×900 (4:3) | Promotional carousel items | ✅ All 7 assigned & unique |
| **Business Owner Portrait** | 1 | 800×1000 (4:5) | "Partner with us" section | ✅ business-owner-welcoming-family.webp |
| **Login Carousel** | 3 | 1200×900 (4:3) | Rotating onboarding visuals | ✅ 3 unique images |
| **Logo Icon** | 1 | 24×24px (SVG) | Header, mobile drawer, footer | ✅ Leaf/plant SVG inline |
| **Empty State Graphics** | 3 | 240×240px (SVG) | No results, error, loading states | ⏳ To design |
| **Accent Illustrations** | 4 | 160×160px (SVG) | Decorative icons (accessibility, kashrut, etc.) | ⏳ To design |

### Animation / Microinteractions

| Animation | Trigger | Duration | Purpose | Current Status |
|-----------|---------|----------|---------|-----------------|
| **Fade In** | Page load | 300ms | Hero text, cards | ✅ Tailwind animate-in |
| **Scale + Hover** | Card hover | 200ms | Slight zoom on place cards | ✅ hover:scale-105 |
| **Slide Up** | Scroll into view | 450ms | Benefit list items, testimonials | ✅ useRevealOnScroll hook |
| **Carousel Swipe** | User gesture | 400ms | Coupon carousel, gallery | ✅ Swiper.js |
| **Bounce Loading** | Lazy image load | 500ms | Skeleton → image transition | ⏳ To implement |
| **Page Transition** | Route change | 200ms | Smooth fade between pages | ⏳ To implement |

### Video / Motion Content

| Asset | Duration | Dimensions | Use Case | Status |
|-------|----------|------------|----------|--------|
| **Hero Background Video** *(optional)* | 8–12s | 1920×1080 (loop) | Animated family scenes, kosher cooking, nature montage | ⏳ Optional; consider for future |
| **Product Tour GIF** | 3–5s | 480×360 | Onboarding walkthrough (mobile) | ⏳ Future phase |
| **Testimonial Video Clip** | 15–30s | 1080×1920 (vertical) | Real user story, mobile-friendly | ⏳ User-generated content |

---

## 4. Asset Organization & File Structure

### Directory Structure

```
/Users/dwdkhn/tiliapp/
├── assets/
│   ├── raw/                          # Unprocessed files (PSDs, AI files, raw exports)
│   │   ├── images/
│   │   │   ├── hero/
│   │   │   ├── places/
│   │   │   ├── coupons/
│   │   │   └── portraits/
│   │   ├── videos/                   # Raw video files (ProRes, DNxHD, etc.)
│   │   ├── design-files/             # Figma links, Adobe sources
│   │   └── reference/                # Inspiration, competitor screenshots, mood boards
│   │
│   ├── approved/                     # Design-approved, ready-for-web
│   │   ├── images/
│   │   │   ├── hero/
│   │   │   ├── places/
│   │   │   ├── coupons/
│   │   │   ├── portraits/
│   │   │   └── icons/
│   │   ├── videos/                   # Edited, color-graded, ready to encode
│   │   ├── illustrations/            # SVG, final artwork
│   │   └── APPROVALS.md              # Sign-off log (date, approver, notes)
│   │
│   ├── web/                          # Web-optimized deliverables
│   │   ├── images/
│   │   │   ├── hero/
│   │   │   │   ├── hero-480w.webp
│   │   │   │   ├── hero-768w.webp
│   │   │   │   ├── hero-1200w.webp
│   │   │   │   └── hero-1920w.webp
│   │   │   ├── places/
│   │   │   │   ├── place-001-480w.webp
│   │   │   │   ├── place-001-768w.webp
│   │   │   │   ├── place-001-1200w.webp
│   │   │   │   └── [... repeat for each place card]
│   │   │   ├── coupons/
│   │   │   ├── portraits/
│   │   │   └── icons/
│   │   ├── videos/
│   │   │   ├── hero-loop.mp4         # H.264, 1920×1080, 25fps, 15MB max
│   │   │   ├── hero-loop.webm        # VP8/VP9, fallback
│   │   │   └── testimonial.m4v       # Mobile vertical video
│   │   └── manifest.json             # Metadata: file sizes, dimensions, alt text
│   │
│   └── animations/                   # Lottie, CSS, motion files
│       ├── loading-spinner.json       # Lottie format
│       ├── slide-transition.css
│       ├── bounce-effect.js
│       └── transitions.md             # Animation specs & timing curves
│
├── public/images/topics/             # Deployed web-optimized images (Git-tracked)
│   ├── hero-480w.webp
│   ├── hero-1200w.webp
│   ├── [all place card images]
│   └── [all coupon images]
│
└── docs/
    ├── style-recipe.md               # This file
    ├── DESIGN_HANDOFF.md             # Designer → Developer specs
    └── ASSET_CHANGELOG.md            # Version history & updates
```

### Asset Naming Convention

**Format:** `{component}-{variant}-{size}w.{ext}`

**Examples:**
- `hero-main-1200w.webp` — Hero section, main variant, 1200px wide
- `place-interior-cafe-480w.webp` — Place card, cafe interior photo, 480px wide
- `coupon-restaurant-featured-768w.webp` — Coupon card, featured restaurant, 768px wide
- `icon-accessibility-24x24.svg` — Accessibility icon, 24×24px
- `loading-spinner.json` — Lottie animation file

### Asset Checklist Before Deployment

- [ ] All images in `/assets/web/` have 4 responsive sizes (480, 768, 1200, 1920)
- [ ] All WebP images pass quality audit (no visible compression artifacts)
- [ ] Fallback PNG/JPG provided for older browsers
- [ ] All images have descriptive alt text in `manifest.json`
- [ ] SVG icons verified for inline scalability (no raster fallbacks)
- [ ] Animations tested on 3G throttling (< 300ms perceived delay)
- [ ] Video files have subtitles (accessibility)
- [ ] All files reviewed & approved in `/assets/approved/APPROVALS.md`
- [ ] Git LFS configured for files > 100MB (videos)
- [ ] Build pipeline confirmed: images → optimization → deploy

---

## 5. Design System Maintenance

### Version Control

- **Design System Versioning:** Semantic (e.g., `1.0.0`, `1.1.0` for color changes)
- **Asset Versioning:** Date-based (e.g., `2024-12-15-hero-updated.webp`)
- **Git LFS for Large Files:** Videos, PSDs, raw image exports > 100MB
- **Changelog Requirement:** Every visual change logged in `/docs/ASSET_CHANGELOG.md`

### Review & Approval Process

1. **Designer** → uploads to `/assets/approved/`
2. **QA/Lead** → reviews in `APPROVALS.md` (date, sign-off, notes)
3. **Engineer** → optimizes → deploys to `/assets/web/` and `public/images/`
4. **Live** → monitors performance & user feedback

### Performance Benchmarks

| Metric | Target | Current | Status |
|--------|--------|---------|--------|
| **Hero Image Load Time** | < 1.2s (3G) | — | ⏳ To measure |
| **Card Image Load Time** | < 800ms (3G) | — | ⏳ To measure |
| **Cumulative Layout Shift (CLS)** | < 0.1 | — | ⏳ To audit |
| **Largest Contentful Paint (LCP)** | < 2.5s | — | ⏳ To audit |
| **Total Page Size** | < 2MB (images included) | — | ⏳ To audit |

---

## 6. Next Steps

1. **Week 1:** Finalize hero image & hero video (if approved). Update `/assets/raw/`.
2. **Week 2:** Design & export all empty-state illustrations & accent icons (SVG).
3. **Week 3:** Optimize all images → `/assets/web/`. Run performance tests.
4. **Week 4:** Implement animations. Load test on 3G/4G.
5. **Ongoing:** Log all changes in `ASSET_CHANGELOG.md`. Monthly design system review.

---

**Last Updated:** 2024  
**Maintained By:** Design + Engineering Team  
**Review Cycle:** Monthly
