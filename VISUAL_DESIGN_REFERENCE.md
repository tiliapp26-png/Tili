# Tili Visual Design Reference

**Version:** 1.0  
**Date:** December 3, 2024  
**Purpose:** Visual guide for the pastel aesthetic redesign

---

## Color Palette

### Light Mode

```
┌─────────────────────────────────────────────────┐
│ CREAM (#FEF8F1)                                 │
│ Primary background, card surfaces               │
│ Used for: Page bg, card backgrounds, overlays   │
│ RGB: 254, 248, 241                              │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ SAND (#F5E8D8)                                  │
│ Secondary backgrounds, sidebars                 │
│ Used for: Sidebar, muted sections, dividers     │
│ RGB: 245, 232, 216                              │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ SAGE (#A8B8A0)                                  │
│ Accents, borders, calm visual anchors           │
│ Used for: Accent text, border tints, calm cues │
│ RGB: 168, 184, 160                              │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ GOLD (#D4A87A)                                  │
│ Highlights, deal badges, premium elements      │
│ Used for: Deal badges, stars, premium tags     │
│ RGB: 212, 168, 122                              │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ CHARCOAL (#4A4A4A)                              │
│ Text color, dark text                           │
│ Used for: Body text, headings, labels           │
│ RGB: 74, 74, 74                                 │
└─────────────────────────────────────────────────┘
```

### Dark Mode

```
Cream Dark:    #2A2A24  (Card backgrounds)
Sand Dark:     #3A3A30  (Secondary backgrounds)
Sage Light:    #8FA37D  (Accents, brighter)
Gold Light:    #E5C492  (Highlights, brighter)
Charcoal Light: #E8E8E0 (Text, light)
```

---

## Component Library

### Buttons

#### Primary CTA Button
```
┌────────────────────────────────┐
│ ► גלו מקומות בסביבה             │  ← Rounded-full
├────────────────────────────────┤
│ Background: Primary (Sage)     │
│ Text: White                    │
│ Padding: px-7 h-12            │
│ Font: Medium, 16px             │
│ Hover: Sage/90                 │
│ Shadow: shadow-sm              │
└────────────────────────────────┘
```

#### Secondary Button (Outline)
```
┌────────────────────────────────┐
│ ✨ לקופוני השבוע               │  ← Rounded-full
├────────────────────────────────┤
│ Background: Cream              │
│ Border: Sand accent            │
│ Text: Charcoal                 │
│ Padding: px-6 h-12             │
│ Hover: Cream darker            │
│ Shadow: shadow-2xs             │
└────────────────────────────────┘
```

#### Pill Badge
```
┌──────────────────────┐
│ 🏷️  1+1 בכניסה        │  ← Rounded-full
├──────────────────────┤
│ Background: Gold     │
│ Text: Charcoal       │
│ Font: Bold, 11px     │
│ Padding: px-2.5 py-1 │
└──────────────────────┘
```

---

### Cards

#### Place Directory Card
```
┌─────────────────────────────────────┐
│                                     │
│    [Image 16:10]  🏷️ Deal  📍 City │  ← Rounded-2xl
│    [                             ]  │  ← overflow-hidden
│    ┌─────────────────────────────┐  │
│    │ Image caption...            │  │  ← Muted bg
│    └─────────────────────────────┘  │
├─────────────────────────────────────┤
│ 🔖 כשר למהדרין | שומר שבת           │  ← Badges
│ שם המקום                            │  ← Bold heading
│ תיאור המקום בשורה או שתיים...      │  ← Muted text
├─────────────────────────────────────┤
│ ♿ נגיש מלא | ⭐⭐⭐⭐⭐              │  ← Status line
│ [הצג פרטים]                        │  ← Action button
└─────────────────────────────────────┘

Styling:
- Border: Sand (border-border/80)
- Shadow: shadow-2xs (hover: shadow-md)
- Background: Cream
- Hover: Translate up 3px
- Rounded: rounded-xl
```

#### Coupon Card
```
┌─────────────────────────────────────┐
│                                     │
│    [Image 16:10]              [×]  │  ← Rounded-xl
│    [                             ]  │
│    [🏷️ Deal Tag (Gold, top-right)]  │
├─────────────────────────────────────┤
│ 📍 עיר                              │  ← Small text
│ שם המקום                            │  ← Bold 18px
├─────────────────────────────────────┤
│ 📅 תוקף: תאריך                       │
│ [קבלת קופון]                       │
└─────────────────────────────────────┘

Styling:
- Border: Sand (border-border)
- Shadow: shadow-xs (hover: shadow-md)
- Background: Cream
- Hover: Translate up 1px, scale 1.02
- Rounded: rounded-xl
```

---

### Typography

#### Heading Hierarchy
```
┌────────────────────────────────────────────────┐
│ H1 - Display (38px, Rubik Bold)                │
│ Main page headline                             │
└────────────────────────────────────────────────┘

┌────────────────────────────────────────────────┐
│ H2 - Section Title (32px, Rubik Bold)          │
│ Section heading (Hero, Directory, etc)         │
└────────────────────────────────────────────────┘

┌────────────────────────────────────────────────┐
│ H3 - Card Heading (20px, Rubik Bold)           │
│ Card titles, feature headings                  │
└────────────────────────────────────────────────┘

┌────────────────────────────────────────────────┐
│ Body - Regular (16px, Heebo Regular)           │
│ Descriptive text, body content                 │
└────────────────────────────────────────────────┘

┌────────────────────────────────────────────────┐
│ Caption - Small (12px, Heebo Regular)          │
│ Image captions, metadata, timestamps           │
└────────────────────────────────────────────────┘
```

---

### Spacing & Sizing

#### Rounded Corners
```
rounded-full    ← Buttons, badges, pills
rounded-3xl     ← Hero image borders (12px)
rounded-2xl     ← Card images, containers (8px)
rounded-xl      ← Small cards, overlays (4px)
rounded-lg      ← Minor elements
```

#### Shadows
```
shadow-2xs      ← Subtle hover states
shadow-sm       ← Cards at rest
shadow-md       ← Elevated content
shadow-lg       ← Modal overlays
shadow-xl       ← Maximum emphasis
```

#### Spacing Scale
```
p-2   = 8px      ← Tight spacing (labels)
p-3   = 12px     ← Normal spacing (content)
p-4   = 16px     ← Loose spacing (cards)
p-6   = 24px     ← Generous spacing (sections)
p-8   = 32px     ← Extra spacing (page sections)
```

---

## Layout Patterns

### Hero Section
```
┌─────────────────────────────────────────────────────────┐
│                     HERO SECTION                         │
├──────────────────────────┬──────────────────────────────┤
│                          │                              │
│  Headline Text           │   [Image 16:10]              │
│  Subtitle                │   [Rounded-2xl]              │
│                          │   [Shadow-md]                │
│  [Button] [Button]       │   [Badge Overlay]            │
│                          │                              │
│  Quick Category Selector │                              │
│  [Pill] [Pill] [Pill]   │                              │
│                          │                              │
└──────────────────────────┴──────────────────────────────┘

Grid: lg:grid-cols-12 gap-10
Text: lg:col-span-6
Image: lg:col-span-6
Mobile: Single column (image on top)
```

### Directory Section
```
┌─────────────────────────────────────────────────────────┐
│                   PLACES DIRECTORY                       │
├─────────────────────────────────────────────────────────┤
│ [Category Buttons: All | Family | Adults | Nature]     │
│ [City Filter: Dropdown] [Accessibility Checkbox]        │
├─────────────────────────────────────────────────────────┤
│ ┌──────────────────┐  ┌──────────────────┐              │
│ │  Card 1          │  │  Card 2          │              │
│ │  [Image 16:10]   │  │  [Image 16:10]   │              │
│ │                  │  │                  │  Card 3      │
│ │  [Content]       │  │  [Content]       │              │
│ └──────────────────┘  └──────────────────┘              │
│                                                         │
│ ┌──────────────────┐  ┌──────────────────┐              │
│ │  Card 4          │  │  Card 5          │              │
│ │  [Image 16:10]   │  │  [Image 16:10]   │              │
│ │                  │  │                  │              │
│ │  [Content]       │  │  [Content]       │              │
│ └──────────────────┘  └──────────────────┘              │
└─────────────────────────────────────────────────────────┘

Grid: 1 col (mobile) → 2 cols (tablet) → 3 cols (desktop)
Gap: 18px
Card Height: Auto (content-driven)
```

### Coupon Carousel
```
┌─────────────────────────────────────────────────────────┐
│  Coupon Title  🎟️  |  < [Pagination dots] >             │
├─────────────────────────────────────────────────────────┤
│  [Card 1]  [Card 2]  [Card 3]  [Card 4 edge-peek]      │
│            [Swiper carousel with edge peeking]         │
│                                                         │
│  Mobile: 1.15 cards visible                            │
│  Tablet: 2.1 cards visible                             │
│  Desktop: 3.1 cards visible                            │
│  Edge peek: 15–20px                                    │
└─────────────────────────────────────────────────────────┘

Spacing: 18–22px between cards
Navigation: Custom prev/next buttons (bottom)
```

---

## Responsive Breakpoints

### Mobile (< 640px)
- Single column layout
- Full-width cards
- Touch-friendly buttons (min 44px height)
- Images: 4:5 aspect ratio (taller)
- Font sizes: Base (12–16px)

### Tablet (640–1024px)
- 2-column grid
- Wider cards with padding
- Mixed layouts (text + image)
- Images: 16:10 aspect ratio
- Font sizes: Slight increase (14–18px)

### Desktop (> 1024px)
- 3-column grid
- Full-width layouts
- Side-by-side sections
- Images: 16:10 aspect ratio (optimal)
- Font sizes: Maximum (16–32px)

---

## Color Application Examples

### Primary Actions
```
CTA Button:
  Background: Primary (Sage #A8B8A0)
  Text: White
  Hover: Primary/90
  
Active State:
  Scale: 0.98
  Shadow: Increased
```

### Secondary UI
```
Muted Text:
  Color: Muted-foreground (sage tint)
  Font Weight: Regular (400)
  
Muted Background:
  Background: Muted (Sand #F5E8D8)
  Used for: Sections, dividers, secondary content
```

### Accent Elements
```
Deals/Badges:
  Background: Gold (#D4A87A)
  Text: Charcoal (#4A4A4A)
  Used for: Deal ribbons, special offers
  
Borders:
  Color: Border (#E8D9C8) = Sand tint
  Width: 1px (sometimes 2px for emphasis)
  Radius: Varies (full, 2xl, xl)
```

### Error/Warning
```
Error Background: Destructive (#E63946)
Error Text: White
Warning Background: Secondary (Gold)
Warning Text: Charcoal
```

---

## Animation Patterns

### Entrance
```
Fade In:
  opacity: 0 → 1
  duration: 300–600ms
  easing: ease-out

Slide In (from bottom):
  transform: translateY(12–16px) → translateY(0)
  opacity: 0 → 1
  duration: 500–700ms
  delay: Staggered (0ms, 100ms, 200ms...)
```

### Hover
```
Button Hover:
  scale: 1 → 1.02
  shadow: shadow-sm → shadow-md
  transition: 150–200ms ease

Image Hover:
  scale: 1 → 1.03
  transition: 300ms ease-out
  backdrop: Subtle zoom effect
```

### Transition
```
Page Transition:
  opacity: 0 → 1
  transform: translateX(±12px) → translateX(0)
  duration: 300–400ms
  easing: ease-out

Scroll Reveal:
  opacity: 0 → 1 (on scroll into viewport)
  transform: translateY(16px) → translateY(0)
  duration: 450–600ms
  threshold: 15–20% visible
```

---

## Accessibility Considerations

### Color Contrast
- Text on cream bg: Sage/Charcoal (WCAG AA)
- Text on sand bg: Charcoal (WCAG AA)
- Text on gold bg: Charcoal (WCAG AAA)

### Interactive Elements
- Buttons: Min 44×44px (mobile)
- Focus states: Visible (ring or underline)
- Labels: Associated with inputs (`htmlFor`)

### Images
- All images have `alt` text
- Meaningful descriptions (not "image" or "photo")
- Decorative images: `aria-hidden="true"`

### Typography
- Line height: 1.4–1.6 (readable)
- Letter spacing: Normal or slightly increased
- Font size: Min 14px (body text)

---

## Usage Guidelines

### When to Use Each Color

**Cream (#FEF8F1)** — Use for:
- Page background
- Card backgrounds
- Form inputs
- Light overlays

**Sand (#F5E8D8)** — Use for:
- Secondary backgrounds
- Sidebar sections
- Dividers/borders (tinted)
- Muted sections

**Sage (#A8B8A0)** — Use for:
- Primary buttons
- Accent text
- Icon colors
- Calm visual cues

**Gold (#D4A87A)** — Use for:
- Deal/coupon badges
- Star ratings
- Highlights
- Premium tags

**Charcoal (#4A4A4A)** — Use for:
- Body text
- Headings
- Form labels
- Primary text

### Anti-Patterns (What NOT to do)

❌ Using pure black (#000000) for text — too harsh
❌ Using bright blue or red — clashes with palette
❌ Mixing warm and cool tones — breaks harmony
❌ Gray text on cream bg — insufficient contrast
❌ All caps headings (unless specifically needed)

---

## Design Tools & Resources

### Color Picker
- Light mode palette: Use hex codes directly
- Dark mode palette: Adjust brightness -30%
- Test contrast: https://webaim.org/resources/contrastchecker/

### Typography Testing
- Typescale tool: https://typescale.com/
- Google Fonts: Heebo + Rubik already integrated

### Responsive Testing
- Chrome DevTools (F12 → Toggle device toolbar)
- Mobile viewports: 375px (iPhone), 768px (iPad), 1920px (Desktop)

### Image Optimization
- Format: WebP (convert using ImageMagick)
- Quality: 85% compression
- Max width: 1200px

---

## Summary

**Visual Philosophy:**
- Warm, inviting, organic aesthetic
- Pastel colors evoke calm and trust
- Rounded corners reduce harshness
- Clear hierarchy with typography
- Performance-optimized images
- Accessibility-first approach

**Brand Feeling:**
- Professional yet approachable
- Traditional yet modern
- Calm and trustworthy
- Family-oriented
- Warm hospitality

---

**Version:** 1.0  
**Last Updated:** December 3, 2024  
**Status:** ✅ Production Ready
