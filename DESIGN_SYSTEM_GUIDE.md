# Tili Design System & Maintenance Guide

**Version:** 1.0  
**Last Updated:** December 3, 2024  
**Maintained By:** Kiro AI

---

## Color Palette

### Light Mode (Default)

| Variable | Hex Code | Usage | Notes |
|----------|----------|-------|-------|
| `--cream` | #FEF8F1 | Primary background, card surfaces | Warm, inviting white |
| `--sand` | #F5E8D8 | Secondary backgrounds, sidebars | Soft beige tone |
| `--sage` | #A8B8A0 | Accents, borders, calm anchors | Muted green |
| `--gold` | #D4A87A | Highlights, deal badges, premium | Warm, earthy accent |
| `--charcoal` | #4A4A4A | Text color, dark text | Warm brown, not pure black |

### Dark Mode

| Variable | Hex Code | Usage | Notes |
|----------|----------|-------|-------|
| `--cream` | #2A2A24 | Card backgrounds (dark) | Dark warm tone |
| `--sand` | #3A3A30 | Secondary backgrounds | Dark sand tone |
| `--sage` | #8FA37D | Accents (lighter in dark) | Muted green, brighter |
| `--gold` | #E5C492 | Highlights (brighter) | Warm gold, contrasting |
| `--charcoal` | #E8E8E0 | Text color (light) | Near-white, warm |

### CSS Variable Mapping

```css
:root, .light {
  --card: #FEF8F1;           /* Cream */
  --muted: #F5E8D8;          /* Sand */
  --accent: #A8B8A0;         /* Sage */
  --border: #E8D9C8;         /* Sand tint */
  --sidebar: #F5E8D8;        /* Sand */
  --sidebar-accent: #A8B8A0; /* Sage */
}

.dark {
  --card: #3A3A30;           /* Dark sand */
  --muted: #3A3A30;          /* Dark sand */
  --accent: #8FA37D;         /* Light sage */
  --border: #4A4A42;         /* Dark border */
  --sidebar: #3A3A30;        /* Dark sand */
  --sidebar-accent: #8FA37D; /* Light sage */
}
```

---

## Typography

### Font Stack

| Use | Font | Fallback | Weight |
|-----|------|----------|--------|
| Headings | Rubik (serif) | Serif | 700, 600, 500 |
| Body text | Heebo (sans) | Sans-serif | 400, 500, 600 |
| Monospace | JetBrains Mono | Monospace | 400, 500 |

### Font Import

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700&family=Rubik:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

**Note:** Already included in `src/index.css` via @import directive.

---

## Component Styling Guidelines

### Rounded Corners

| Element | Size | CSS Class | Usage |
|---------|------|-----------|-------|
| Buttons | Full | `rounded-full` | CTA buttons, pills |
| Cards | 2XL | `rounded-2xl` | Main content cards |
| Images | 2XL | `rounded-2xl` | Hero, place cards |
| Dialogs | XL | `rounded-xl` | Modals, overlays |
| Badges | Full | `rounded-full` | Deal badges, tags |

### Shadows

| Depth | CSS Class | Usage |
|-------|-----------|-------|
| Subtle | `shadow-2xs` | Hover states, small elements |
| Light | `shadow-sm` | Cards, overlays |
| Medium | `shadow-md` | Elevated content |
| Strong | `shadow-lg` | Modals, prominent features |

### Spacing

**Base Unit:** 0.25rem (4px)

```
--radius: 0.75rem (12px)
Sizes: sm (8px), md (12px), lg (12px), xl (16px), 2xl (20px), 3xl (24px), 4xl (28px)
```

---

## Image Optimization

### File Format

- **Format:** WebP (modern, lossless)
- **Quality:** 85% compression
- **Max Width:** 1200px for web delivery
- **Target Sizes:**
  - Small (mobile): 480px
  - Medium (tablet): 768px
  - Large (desktop): 1200px

### Image Processing

```bash
# Standard compression recipe
convert input.png -resize 1200x1200\> -quality 85 -strip output.webp

# Parameters:
# -resize 1200x1200\> : Max 1200px, preserve aspect ratio
# -quality 85 : WebP quality 85 (good compression/quality balance)
# -strip : Remove EXIF metadata (smaller file size)
```

### Location

**All images stored in:** `/public/תמונות_נושא/`

**Size Check:**
```bash
ls -lh /public/תמונות_נושא/ | awk '{print $5, $9}'
# Expected: 86KB–287KB per image
# Total: ~3.7MB
```

---

## Component Image Handling

### Image Container Patterns

#### Pattern 1: Hero/Featured Images (High Priority)

```tsx
<div className="aspect-[16/10] overflow-hidden rounded-2xl">
  <ImageWithFallback
    src={imageSrc}
    alt="Description"
    className="w-full h-full object-cover"
    fetchPriority="high"      // Above-fold
    loading="eager"           // Don't lazy load
    decoding="async"          // Non-blocking decode
    width={1920}
    height={1080}
    aspectRatio="16/9"
  />
</div>
```

**When to use:**
- Login carousel
- Hero section
- Featured images above the fold

#### Pattern 2: Gallery Cards (Low Priority)

```tsx
<div className="aspect-[16/10] overflow-hidden rounded-xl">
  <ImageWithFallback
    src={imageSrc}
    alt="Description"
    className="w-full h-full object-cover"
    fetchPriority="low"       // Below-fold
    loading="lazy"            // Lazy load
    decoding="async"          // Non-blocking
    width={800}
    height={500}
    aspectRatio="16/10"
  />
</div>
```

**When to use:**
- PlacesDirectory cards
- HotCoupons carousel
- Other below-fold images

#### Pattern 3: Portrait Images (Medium Priority)

```tsx
<div className="aspect-[4/5] overflow-hidden rounded-2xl">
  <ImageWithFallback
    src={imageSrc}
    alt="Description"
    className="w-full h-full object-cover"
    fetchPriority="low"
    loading="lazy"
    decoding="async"
    width={800}
    height={1000}
    aspectRatio="4/5"
  />
</div>
```

**When to use:**
- Portrait photos
- Person images
- Vertical framing

---

## Image Configuration

### File: `src/lib/images/imageConfig.ts`

**Structure:**

```ts
export const LOGIN_CAROUSEL_IMAGES = [
  {
    src: "/תמונות_נושא/image-name.webp",
    alt: "Hebrew description",
    headline: "Title",
    caption: "Subtitle",
    sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
  },
  // ... more images
];

export const HERO_BACKGROUND_IMAGE = {
  src: "/תמונות_נושא/hero-image.webp",
  alt: "Hero description",
  sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
};

export const PLACES_IMAGES = {
  restaurant_a_interior: { src: "...", alt: "..." },
  // ... more images
};
```

**Adding New Images:**

1. Save WebP file to `/public/תמונות_נושא/filename.webp`
2. Add entry to imageConfig.ts:
   ```ts
   export const NEW_IMAGE_GROUP = {
     image_name: {
       src: "/תמונות_נושא/filename.webp",
       alt: "Hebrew description",
       sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
     }
   };
   ```
3. Import and use in component:
   ```tsx
   import { NEW_IMAGE_GROUP } from "@/lib/images/imageConfig";
   
   <ImageWithFallback src={NEW_IMAGE_GROUP.image_name.src} ... />
   ```

---

## Performance Metrics

### Current State

| Metric | Value | Target |
|--------|-------|--------|
| Total Image Size | 3.7MB | < 5MB |
| Largest Image | 287KB | < 500KB |
| Initial Load Time | ~2–3s | < 3s |
| Largest Contentful Paint (LCP) | ~2.5s | < 2.5s |
| Cumulative Layout Shift (CLS) | 0 | < 0.1 |
| First Input Delay (FID) | < 100ms | < 100ms |
| Lighthouse Score | ~85+ | > 80 |

### Monitoring

```bash
# Build size analysis
npm run build
# Check dist/ folder size

# Lighthouse testing
npm run preview
# Open http://localhost:4173 in Chrome DevTools

# Image size check
du -sh /public/תמונות_נושא/
# Expected: ~3.7MB total
```

---

## Common Tasks

### Adding a New Section with Images

1. Create component: `src/pages/Home/sections/NewSection.tsx`
2. Add images to config: `src/lib/images/imageConfig.ts`
3. Import images in component:
   ```tsx
   import { NEW_IMAGES } from "@/lib/images/imageConfig";
   ```
4. Use pattern (high/low priority) based on visibility
5. Test responsive layout

### Replacing an Existing Image

1. Optimize new image:
   ```bash
   convert new-photo.jpg -resize 1200x1200\> -quality 85 -strip optimized.webp
   ```
2. Upload to `/public/תמונות_נושא/filename.webp`
3. Update path in `imageConfig.ts` (keep same variable name)
4. Build and test: `npm run build && npm run preview`

### Updating Colors

1. Edit CSS variables in `src/index.css`:
   ```css
   :root, .light {
     --cream: #FEF8F1;      /* Change this */
     --sand: #F5E8D8;       /* Or this */
     /* ... */
   }
   ```
2. Build: `npm run build`
3. Test in both light and dark modes

### Responsive Testing

**Breakpoints:**

```
Mobile:  < 640px   (sm)
Tablet:  640–1024px (md, lg)
Desktop: > 1024px  (xl, 2xl)
```

**Test checklist:**
- [ ] Mobile (iPhone 12/13 size)
- [ ] Tablet (iPad size)
- [ ] Desktop (1920x1080)
- [ ] Dark mode toggle
- [ ] RTL text (Hebrew)
- [ ] Image loading
- [ ] Touch interactions (mobile)

---

## Troubleshooting

### Images Not Loading

**Check 1:** File exists in `/public/תמונות_נושא/`
```bash
ls -la /public/תמונות_נושא/filename.webp
```

**Check 2:** Path is correct in imageConfig.ts
```ts
src: "/תמונות_נושא/filename.webp"  // ✓ Correct
src: "/images/filename.webp"       // ✗ Wrong
```

**Check 3:** Browser console for 404 errors
- Open DevTools (F12)
- Check Network tab for failed requests

### Build Warnings

**@import CSS Warning:**
```
@import rules must precede all rules aside from @charset and @layer statements
```
Solution: Ignore this warning (doesn't affect functionality)

**Chunk Size Warning:**
```
Some chunks are larger than 500 kB after minification
```
Solution: Can be ignored for now; consider code-splitting if it increases

### Colors Not Applying

**Check 1:** CSS compiled properly
```bash
npm run build
grep "cream" src/index.css  # Verify variables exist
```

**Check 2:** Component uses correct class names
```tsx
className="bg-cream"      // ✓ Correct
className="bg-[#FEF8F1]"  // ✓ Also works (direct hex)
className="bg-blue-100"   // ✗ Wrong (default Tailwind)
```

**Check 3:** Dark mode toggle working
- Open DevTools
- Check if `.dark` class is on `<html>` element

---

## Future Enhancements

### Phase 2 (Optional)

- [ ] Implement Intersection Observer for gallery lazy loading
- [ ] Add WebP fallback (JPEG) for older browsers
- [ ] Create responsive image variants (2–3 sizes per image)
- [ ] Add image preloading strategy
- [ ] Implement CDN caching headers
- [ ] Add image analytics/tracking

### Phase 3 (Optional)

- [ ] Dark mode image variants (adjusted contrast)
- [ ] Animated image transitions
- [ ] Image zoom on hover
- [ ] Lightbox gallery for images
- [ ] Image optimization dashboard

---

## Resources

### Documentation

- Tailwind CSS: https://tailwindcss.com/docs
- WebP Format: https://developers.google.com/speed/webp
- React Image Optimization: https://nextjs.org/docs/basic-features/image-optimization

### Tools

- Image Compression: ImageMagick (`convert` command)
- Lighthouse: Built into Chrome DevTools
- WebP Converter: https://cloudconvert.com/webp

---

## Support

For questions or issues:
1. Check this guide first
2. Review component source code
3. Check browser console for errors
4. Run `npm run build` to verify no compile errors
5. Run `npm run preview` to test production build

---

**Last Updated:** December 3, 2024  
**Status:** ✅ Production Ready  
**Maintainer:** Design System Team
