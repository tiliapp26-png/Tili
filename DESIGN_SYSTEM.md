# Tili Design System & Layout Guide

**Version:** 1.0  
**Last Updated:** December 2024  
**Purpose:** Maintain visual and behavioral consistency across all Tili pages, sections, and future upgrades.

---

## 🎨 Color Palette (Design Tokens)

Tili uses a carefully curated **3-color system** that reflects Jewish cultural aesthetics and conveys trust, warmth, and community.

### Primary Colors

| Token | CSS Value | Purpose | Usage |
|-------|-----------|---------|-------|
| **Background** | `hsl(43.33 56.25% 93.73%)` | Warm cream base | Page background, light surfaces |
| **Primary** | `hsl(157.38 49.59% 24.12%)` | Forest green | CTAs, highlights, active states |
| **Secondary** | `hsl(41.57 54.04% 53.92%)` | Gold | Accents, badges, secondary actions |

### Implementation (Tailwind v4)

```css
@theme {
  --color-background: hsl(43.33 56.25% 93.73%);
  --color-primary: hsl(157.38 49.59% 24.12%);
  --color-secondary: hsl(41.57 54.04% 53.92%);
}
```

**Root CSS Variables:**
```css
:root, .light {
  --background: hsl(43.33 56.25% 93.73%);
  --primary: hsl(157.38 49.59% 24.12%);
  --secondary: hsl(41.57 54.04% 53.92%);
  --foreground: #000; /* Near-black text */
  --muted-foreground: rgba(0, 0, 0, 0.6); /* Soft gray text */
  --border: rgba(0, 0, 0, 0.1); /* Subtle borders */
}
```

---

## 🔤 Typography

Tili uses **three distinct Hebrew fonts** that balance modern accessibility with cultural authenticity.

### Font Stack

| Font | Weight | Usage |
|------|--------|-------|
| **Heebo** | 300, 400, 500, 600, 700 | Body text, interface labels (clean, modern) |
| **Rubik** | 300, 400, 500, 600, 700 | Headlines, section titles (cultural weight) |
| **JetBrains Mono** | 300, 400, 500, 600, 700 | Code blocks, technical elements (monospace) |

### Font Sources
```css
@import url("https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700&family=Rubik:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap");
```

### Scale & Hierarchy

| Size | Tailwind Class | Purpose |
|------|----------------|---------|
| **32px** | `text-2xl sm:text-3xl lg:text-4xl` | Page H1 (section titles) |
| **24px** | `text-xl` | Section H2 (subsection titles) |
| **18px** | `text-lg` | Card titles, prominent labels |
| **16px** | `text-base` | Body text, default size |
| **14px** | `text-sm` | Secondary text, descriptions |
| **12px** | `text-xs` | Captions, metadata, fine print |

### Font Weights

```
- **Regular (400)**: Body copy, interface labels
- **Semibold (600)**: Section titles, card headers, emphasis
- **Bold (700)**: Primary headlines, strong emphasis
- **Light (300)**: Muted text, secondary information
```

---

## 🌍 RTL (Right-to-Left) Layout

**All pages use `dir="rtl"`** to support Hebrew language and cultural conventions.

### Implementation Rules

1. **Page Root:**
   ```tsx
   <section dir="rtl" className="...">
   ```

2. **CSS Layout:**
   - Use CSS Grid `grid-cols-X` (Tailwind handles RTL automatically via CSS Logical Properties)
   - Flexbox with `flex-row` (reverses in RTL context)
   - Avoid hardcoded `left`/`right`; use logical properties when needed

3. **Text Direction:**
   - All Hebrew text renders right-aligned naturally
   - Quotes and mixed Hebrew-English text align correctly without manual intervention

4. **Example Grid (RTL-aware):**
   ```tsx
   <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
     {/* Columns auto-reverse in RTL */}
   </div>
   ```

---

## 🎯 Component Patterns

### Buttons

**Primary Action (CTA):**
```tsx
<Button className="rounded-full bg-primary py-3 text-base font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md" >
  Action Label
</Button>
```

**Secondary Action:**
```tsx
<Button variant="secondary" className="rounded-full" >
  Secondary Label
</Button>
```

**Outline (Tertiary):**
```tsx
<Button variant="outline" className="rounded-full border-border bg-card text-foreground hover:bg-muted" >
  Outline Label
</Button>
```

**Common Props:**
- `rounded-full` — Pill-shaped buttons
- `py-2.5 px-3.5 sm:px-6` — Comfortable padding
- `font-semibold` — Bold weight for prominence
- `transition-all` — Smooth hover effects
- `hover:brightness-95` — Subtle brightness shift on hover

### Cards & Containers

**Standard Card:**
```tsx
<Card className="rounded-xl border border-border/80 bg-card/60 backdrop-blur-sm shadow-sm">
  <CardContent className="p-6 sm:p-8">
    {/* Content */}
  </CardContent>
</Card>
```

**Features:**
- `rounded-xl` — Soft 12px corners
- `border-border/80` — Subtle borders at 80% opacity
- `bg-card/60` — Semi-transparent card background
- `backdrop-blur-sm` — Glassmorphism effect
- `shadow-sm` — Minimal depth
- `p-6 sm:p-8` — Responsive padding

### Forms

**Input Field:**
```tsx
<div className="space-y-1.5">
  <Label className="text-sm font-medium">
    Label <span className="text-destructive">*</span>
  </Label>
  <Input
    type="text"
    className="bg-card text-foreground transition-colors focus-visible:border-primary"
    placeholder="Placeholder text..."
    aria-invalid={!!error}
  />
  {error && <p className="text-xs text-destructive">{error}</p>}
</div>
```

**Form Layout:**
- `space-y-5` — Generous vertical spacing between form groups
- `grid grid-cols-1 gap-4 sm:grid-cols-2` — Responsive grid
- Validation error in red (`text-destructive`) below each field
- Required indicator: `<span className="text-destructive">*</span>`

### Section Layouts

**Standard Section (5/7 Split RTL):**
```tsx
<section dir="rtl" className="relative overflow-x-clip bg-background py-16 text-foreground sm:py-20 lg:py-24">
  <div className="mx-auto max-w-[960px] px-4 sm:px-6">
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-8">
      {/* Left column (5 cols): Content */}
      <div className="lg:col-span-5 lg:pt-2">
        {/* Title, description, benefits */}
      </div>
      
      {/* Right column (7 cols): Form or media */}
      <div className="lg:col-span-7">
        {/* Form, card, or image */}
      </div>
    </div>
  </div>
</section>
```

**Features:**
- Max width: `960px` — Comfortable reading line
- Padding: `py-16 sm:py-20 lg:py-24` — Generous vertical spacing
- Gap: `gap-12 lg:gap-8` — Responsive spacing between columns
- RTL-aware grid (5/7 split reverses in RTL context)

### Badge & Status Indicators

**Signature Kit Badge (Mehadrin):**
```tsx
<div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-muted/40 px-3.5 py-1.5 text-xs font-medium text-primary">
  <span className="size-2 rounded-full bg-secondary shrink-0" aria-hidden="true" />
  <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
  <span>Badge text</span>
</div>
```

**Alert:**
```tsx
<Alert variant="destructive">
  <AlertCircle className="size-4" />
  <AlertTitle>Error Title</AlertTitle>
  <AlertDescription>Error message</AlertDescription>
</Alert>
```

---

## 📐 Spacing & Layout Grid

**Base Unit:** `4px` (Tailwind default)

### Commonly Used Spacing

| Class | Pixels | Usage |
|-------|--------|-------|
| `gap-2.5` | 10px | Icon-label pairs |
| `gap-3` | 12px | Small spacing |
| `gap-4` | 16px | Form field gaps |
| `gap-6` | 24px | Section subsections |
| `gap-8` | 32px | Columns |
| `gap-12` | 48px | Major sections |

### Padding

| Class | Pixels | Usage |
|-------|--------|-------|
| `p-3.5` | 14px | Small cards, badges |
| `p-5` | 20px | Form containers |
| `p-6` | 24px | Cards (mobile) |
| `p-8` | 32px | Cards (desktop) |

---

## 🎬 Animations & Effects

### Transitions

**Smooth Color/Border Transitions:**
```tsx
className="transition-colors"
```

**All Properties:**
```tsx
className="transition-all duration-300"
```

**Common Duration:**
- `duration-150` — Quick (micro-interactions)
- `duration-300` — Standard (hover/focus)
- `duration-350` — Section reveals

### Hover & Focus States

**Button Hover:**
```tsx
className="hover:bg-primary/90 hover:shadow-md"
```

**Input Focus:**
```tsx
className="focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-ring"
```

**Link Hover:**
```tsx
className="hover:text-primary transition-colors"
```

### Loading States

**Spinner Icon:**
```tsx
<Loader2 className="size-4.5 animate-spin" />
```

**Skeleton (Pulse):**
```tsx
<div className="h-4 w-24 animate-pulse rounded bg-muted" />
```

---

## 🏗️ File Structure

```
src/
├── components/
│   ├── ui/              # Shadcn/ui components
│   ├── common/          # Reusable utilities (Link, etc.)
│   └── shop/            # E-commerce components
├── integrations/
│   ├── wordpress/       # WordPress data fetching
│   └── manage/          # Admin dashboard
├── lib/
│   ├── utils.ts         # Utility functions
│   └── i18n.ts          # Internationalization
├── pages/
│   ├── Home/
│   │   ├── sections/    # Hero, Coupons, Directory, etc.
│   │   └── Home.tsx
│   └── [Other pages]
├── reusable_sections/
│   ├── Header.tsx       # Navigation header
│   ├── Footer.tsx       # Footer with form
│   └── [Other layouts]
├── templates/
│   ├── SearchTemplate/
│   ├── SinglePostTemplate/
│   └── NotFoundTemplate/
├── App.tsx              # Router setup
└── main.tsx             # React bootstrap
```

---

## 🎨 Section Patterns (Reusable)

### 1. Hero Section
- Full-width background (cream)
- Centered heading + subheading
- Prominent CTA button (green/gold)
- Optional background image or pattern

### 2. Features List
- 3-column grid on desktop
- Icon + title + description
- Muted icons (secondary color)
- Subtle background cards

### 3. Form Section
- Left: Text content + benefits
- Right: Form card (white/translucent)
- RTL layout with 5/7 split
- Full validation & feedback

### 4. Directory/Gallery
- Grid layout (auto-responsive)
- Card components with shadows
- Hover effects (brightness, shadow)
- Smooth transitions

### 5. FAQ Accordion
- Expandable items
- Icon indicators
- Smooth height transitions
- Border separators

---

## ✅ Quality Checklist for New Sections

When adding new sections or pages:

- [ ] **Color**: Uses only primary (green), secondary (gold), or background (cream)
- [ ] **Typography**: Rubik for titles, Heebo for body, JetBrains Mono for code
- [ ] **RTL**: `dir="rtl"` on section root; CSS Grid handles alignment
- [ ] **Spacing**: Consistent gaps (`gap-6`, `gap-8`, `gap-12`); `py-16 sm:py-20 lg:py-24` for sections
- [ ] **Components**: Buttons are `rounded-full`; Cards use `rounded-xl` with borders
- [ ] **Forms**: Validation errors in red below fields; required markers visible
- [ ] **Responsive**: Mobile-first (`px-4`), tablets (`sm:px-6`), desktop (`lg:` classes)
- [ ] **Accessibility**: `aria-invalid`, `aria-hidden`, `role` attributes where needed
- [ ] **Performance**: CSS minified; Tailwind utilities in bundle; no broken images
- [ ] **Build**: `npm run build` succeeds with zero errors

---

## 🚀 Deployment Checklist

Before pushing to Vercel:

1. Run `npm run build` → 0 errors
2. Test on mobile, tablet, desktop
3. Verify all links work (internal anchors, external URLs)
4. Check form submissions (validation, error states, success feedback)
5. Test RTL layout on mobile and desktop
6. Verify colors match design tokens (use browser DevTools)
7. Check fonts load (Google Fonts CDN)
8. Confirm no console errors or warnings
9. Push to `main` branch
10. Verify Vercel deployment auto-triggered

---

## 📚 Additional Resources

- **Tailwind v4 Docs:** https://tailwindcss.com/docs
- **Shadcn/ui Components:** https://ui.shadcn.com
- **React Router:** https://reactrouter.com
- **Google Fonts (Hebrew):** https://fonts.google.com/?subset=hebrew
- **WebAIM RTL Guide:** https://webaim.org/articles/rtl/

---

## 📝 Versioning

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Dec 2024 | Initial design system documentation |

---

**Maintained by:** Tili Team  
**Last Review:** December 2024  
**Next Review:** Quarterly or after major changes
