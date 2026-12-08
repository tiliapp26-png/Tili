# ‏CLAUDE.md — Tili: Observant Jewish Lifestyle Platform‏

## ‏Vision‏
‏Build professional, branded, modern landing pages for Tili (Hebrew observant Jewish lifestyle platform) using Claude Code. No generic "AI-generated" vibes. Every design must reflect Tili's values: family, community, Jewish tradition, nature, and mindful living.‏

## ‏🚀 Active Build Status‏
‏**Current Implementation:** 5 Hacks applied to live Tili website  
‏**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS (custom)‏
‏**Video Integration:** Hero section with scroll-linked animations + touch interactivity‏
‏**Status:** Production-ready, deployed on Vercel‏

## ‏Brand Identity‏

### ‏Colors (Custom, No Tailwind Defaults)‏
- **Primary (Forest Green)**: `#2D4A2F` — Represents nature, growth, tradition‏
- **Secondary (Warm Gold)**: `#C8963E` — Reflects kosher celebration, warmth, abundance‏
- **Accent (Cream)**: `#FDFAF4` — Clean, kosher aesthetic, light & welcoming‏
- **Text (Dark)**: `#1A1A1A` — High contrast, accessibility-first‏
- **Muted (Sage)**: `#6B8E7F` — Secondary text, borders‏

### ‏Typography‏
- **Display Font**: Playfair Display (serif, elegant, authoritative)‏
  - Headings: 48px-64px, font-weight: 700, letter-spacing: -1.5px‏
  - Line-height: 1.2‏
  - Used for: H1, H2, Hero Taglines‏

- **Body Font**: Inter (sans-serif, modern, readable)‏
  - Body text: 16px, font-weight: 400, line-height: 1.7‏
  - Small text: 14px‏
  - Accent text: 14px, font-weight: 600‏

### ‏Spacing & Depth‏
- **Spacing Scale**: 4px, 8px, 16px, 24px, 32px, 48px, 64px‏
- **Shadows (Layered, Tinted)**:‏
  - Base: `0 2px 4px rgba(45, 74, 47, 0.08)`‏
  - Elevated: `0 10px 30px rgba(45, 74, 47, 0.2)`‏
  - Floating: `0 20px 50px rgba(45, 74, 47, 0.3)`‏

## ‏Design System Rules‏

### ‏Animations & Interactions‏
1. **Scroll-Linked**: Scale, translateY, opacity tied to scroll progress (0-1 scale)‏
2. **Spring Easing**: `cubic-bezier(0.34, 1.56, 0.64, 1)` for natural motion‏
3. **Touch Interactivity**: Y-delta capture (-10px to +10px), smooth release‏
4. **Respects Prefers-Reduced-Motion**: Always check `prefers-reduced-motion: reduce`‏
5. **Transform Only**: Use transform + opacity, never layout thrashing‏

### ‏Responsive Design‏
- **Mobile**: min-height 70svh, stacked layout‏
- **Tablet**: 768px breakpoint, 2-column grids‏
- **Desktop**: 1024px+ breakpoint, 3-4 column grids‏
- **RTL Support**: Direction: RTL, test with Hebrew text‏

### ‏Video Integration‏
- **Hero Video**: Muted, autoplay, loop, preload="metadata"‏
- **Format**: MP4 (H.264) primary, WebM (VP9) fallback‏
- **Poster**: WebP, 1280×720, 6-second preview frame‏
- **Accessibility**: ARIA labels, closed captions where possible‏

### ‏Components (Reusable, Modular)‏
1. **Hero Section**: Background video or gradient, scroll-linked animations‏
2. **Feature Cards**: Image + text, hover scale (1.02), elevated shadow on hover‏
3. **Testimonials**: Avatar, name, role, quote with accent border‏
4. **Call-to-Action (CTA)**: Primary (Gold bg, Dark text), Secondary (Bordered)‏
5. **Navigation**: Sticky, RTL-aware, mobile hamburger menu‏
6. **Footer**: Legal links, social, subscription, multilingual hints‏

### ‏Accessibility (WCAG 2.1 AA)‏
- **Color Contrast**: 4.5:1 on body text, 3:1 on large text‏
- **Focus States**: Visible focus rings (2px, gold outline)‏
- **Alt Text**: All images must have descriptive alt text (Hebrew & English)‏
- **Semantic HTML**: Use `<button>`, `<nav>`, `<main>`, `<section>`‏
- **Skip Links**: "Skip to content" link for keyboard users‏

## ‏Workflow Rules‏

### ‏Before Any Code‏
1. **Always invoke the Frontend Design Skill first** — no exceptions‏
2. **Brand Assets Folder**: Reference `/Users/dwdkhn/tiliapp/brand_assets/`‏
3. **Design System**: Pull colors, typography, spacing from this CLAUDE.md‏

### ‏During Development‏
1. **Test on localhost first** — Don't push to GitHub until explicitly told‏
2. **Screenshot Loop**: Compare each iteration against the target reference‏
3. **RTL Testing**: Every page tested with Hebrew text before final push‏
4. **Performance**: Images optimized to WebP, videos MP4+WebM, CSS inline where possible‏

### ‏Deployment Pipeline‏
- **Local**: `npm run dev` (Vite, localhost:5173)‏
- **Build**: `npm run build` (Vite production, minified)‏
- **GitHub**: `git push origin [branch]` (clean commits, no secrets in .env)‏
- **Vercel**: Auto-deploy on GitHub push to main‏

## ‏Known Constraints‏
- **No external CSS frameworks** (Tailwind OK for utility classes, but NOT defaults)‏
- **No heavy animations** on mobile (prefers-reduced-motion compliance)‏
- **No third-party tracking** without user consent (GDPR/privacy-first)‏
- **Hebrew & English support**: Both RTL and LTR for bilingual content‏

## ‏Inspiration & References‏
- **Dribbble**: Search "modern landing page", "wellness brand"‏
- **Godly.website**: Tech/lifestyle site examples‏
- **21st.dev**: Component library (backgrounds, buttons, animations)‏

---

‏*Last Updated: Dec 8, 2024*‏
‏*Framework: Vite + React (or pure HTML/CSS as needed)*‏
‏*Status: Active — Iterate & Refine Each Sprint*‏
