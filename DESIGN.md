# Design

<!-- The site's design system, written only by design_system.
     Full skeleton, in this order: Creative Concept, Color Palette (an HSL
     value per semantic token), Typography, Layout & Spacing, Components,
     Decorative Motifs, Imagery & Icons, Motion & Animation. Concrete values
     are expected here, not pointers - src/index.css is generated from this
     document. -->

## Theme
An intimate, practical Israeli outing guide crafted for parents and couples, blending warm tactile card surfaces with structured geographic clarity and quiet documentary storytelling. The interface respects Hebrew-first reading ergonomics, coupling airy chalk surfaces with dark slate contrast and vibrant foliage accents for intuitive trip filtering.
- **Mode**: light (with alternating dark slate zones for primary search panels and footers).

## Style
**Progressive Web Design (PWA Style)**
- Look & Feel: Clean, tactile card surfaces, structured map-pin motifs, crisp modular grids, mobile-first touch ergonomics, and warm natural lighting.
- Mood: Practical, welcoming, reliable, and family-friendly.
- Best For: Outing and recreational trip-planning platforms.

## Color Palette
- **Primary color direction**: foliage turquoise-green, HSL ranges: H: 168° - 176°, S: 65% - 85%, L: 32% - 42%. Single token value: `hsl(172 74% 35%)`.
- **Secondary color direction**: warm muted slate resting surfaces, HSL ranges: H: 36° - 44°, S: 18% - 28%, L: 88% - 94%. Single token value: `hsl(40 22% 91%)`.
- **Accent direction**: interaction state surface for active/hover states, HSL ranges: H: 172° - 176°, S: 25% - 35%, L: 88% - 94%. Single token value: `hsl(172 30% 90%)`.
- **Backgrounds**:
  - Base ground (soft warm chalk): `hsl(40 24% 97%)`
  - Layered surfaces (crisp white card): `hsl(0 0% 100%)`
  - Muted resting surface: `hsl(38 20% 93%)`
  - Popover resting surface: `hsl(0 0% 100%)`
  - Dark interaction zone: `hsl(215 25% 15%)`
- **Text**:
  - Dark slate ink: `hsl(215 28% 15%)` (guarantees >10:1 contrast on chalk ground and white cards)
  - Muted slate foreground: `hsl(215 14% 42%)`
  - Inverted text on dark zones and primary fills: `hsl(0 0% 100%)`
- **Borders & Input**:
  - Border: subtle warm chalk-slate hairline `hsl(38 16% 86%)`
  - Input border token (`--input`): `hsl(38 16% 82%)`
- **Usage notes**: Avoid low-contrast text on colored fills; reserve `--primary` exclusively for key interactive triggers, active tab states, and map-pin markers; keep interaction zones stark and legible.

## Layout
- Grid: 12-column desktop grid with 24px gutters on mobile and 32px on desktop; max container width 1240px with 20px side margins on mobile and 40px on desktop. RTL-first alignment throughout.
- Spacing scale: strict 8px base rhythm (8px, 16px, 24px, 32px, 48px, 64px, 96px).
- Hierarchy rules: prominent filter bar and region triggers positioned immediately above directory results; persistent bottom action navigation on mobile.
- Alignment & rhythm: RTL Hebrew layout (right-aligned headings and body, left-aligned categorical actions and numerals); symmetrical multi-column card arrays for regional listings.
- Responsiveness: touch targets ≥44px for all pills, badges, and controls; responsive split views convert to stacked horizontal card lists on handheld devices.

### Visual components
- Cards:
  - borders: 1px solid `hsl(38 16% 86%)`
  - shadows: 0 1px 3px rgba(30, 41, 59, 0.04), 0 8px 20px rgba(30, 41, 59, 0.06) on elevation
  - rounded corners: 8px standard radius
- Buttons and inputs:
  - borders: buttons 1px solid transparent or 1px solid `hsl(38 16% 86%)`; inputs 1px solid `hsl(38 16% 82%)`
  - shadows: 0 1px 2px rgba(0, 0, 0, 0.05) on filled triggers
  - rounded corners: 20px pill radius for buttons and interactive pills; 8px radius for form inputs; 4px radius for categorical badges

## Typography
- Heading family: Source Serif 4, weights 600 and 700; pairs classic editorial distinction with clear outdoor travel authority.
- Body family: Heebo (Hebrew-first sans-serif), weights 400, 500, and 600; base size 16px with line-height 1.6 for prolonged readability in RTL.
- Monospace family: JetBrains Mono, weight 500; used for numerical coordinates, trail distances, and logistical specifications.
- Type scale:
  - Display: clamp(2.75rem, 2.2rem + 2.5vw, 4.25rem), weight 700, line-height 1.15, Source Serif 4
  - H1: clamp(2.25rem, 1.8rem + 2vw, 3.25rem), weight 600, line-height 1.2, Source Serif 4
  - H2: clamp(1.65rem, 1.35rem + 1.2vw, 2.25rem), weight 600, line-height 1.25, Source Serif 4
  - H3: clamp(1.2rem, 1.05rem + 0.5vw, 1.5rem), weight 600, line-height 1.35, Source Serif 4
  - Body Large: clamp(1.125rem, 1.05rem + 0.25vw, 1.25rem), weight 400, line-height 1.6, Heebo
  - Body: 1rem (16px), weight 400, line-height 1.6, Heebo
  - Caption / Metadata: 0.8125rem (13px), weight 500, line-height 1.4, Heebo / JetBrains Mono

## Imagery and Iconography
- Image type: Warm natural daylight documentary photography; natural Mediterranean sun, shaded olive groves, historic limestone archways, flowing water springs, and broad scenic trails.
- Modesty rules: Modest presentation for the religious public; people, when visible, wear long sleeves, long skirts, head coverings, or kippot; photographed from behind or at a distance; strictly no swimwear, no revealing clothing, and no alcohol or nightlife venues.
- Treatments: Authentic natural daylight grading, warm linen undertones, sharp natural focus, no artificial heavy grain or desaturation filters.
- Icon style: Clean linear outline icons using 1.75px stroke; integrated map-pin motifs for location badges and geographical cues.

## Animations
- Subtle, purposeful micro-interactions tailored for structured utility.
- Typical durations: 120ms to 200ms for state transitions (hover, active press, focus rings).
- Scroll reveals: default subtle fade-in-up transition (translate Y 12px to 0, opacity 0 to 1, 350ms duration) easing with cubic-bezier(0.16, 1, 0.3, 1).
- Respect `prefers-reduced-motion`: disable translation and scaling transforms entirely; retain instantaneous opacity switches.
