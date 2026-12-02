# Phase 1: Curated Image URLs - Login & Hero
**Calm, Trustworthy, Modest Visual Identity**

---

## Image Curation Strategy

Selected 4 high-quality Unsplash images to serve as foundation for Tili's cohesive visual identity:

### Selection Criteria
✅ Warm, natural lighting (soft daylight or warm lamp light)  
✅ Modestly dressed people (covered, respectful, genuine)  
✅ Editorial photography (sharp, meaningful composition)  
✅ Authentic moments (not staged, genuine expressions)  
✅ Meaningful context (planning, connection, care visible)  
✅ No food, dining, nature/scenery, or generic stock aesthetics  

---

## Curated Images

### 1. "Calm Planning" - For LoginPage Slide 1
**URL:** `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1200&fit=crop&q=85`  
**Photographer:** N/A  
**Description:** Woman in modest professional attire, warm natural light, focused on journal/planning at organized workspace  
**Use:** "Calm Your Discovery" — planning/intentionality  
**Alt Text:** "אישה צעירה מוצנעת יושבת בעבודה מסודרת בתאורה חמה, מתמקדת בתכנון משפחתי בתודעה וקלילות"

---

### 2. "Warm Connection" - For LoginPage Slide 2
**URL:** `https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&h=1200&fit=crop&q=85`  
**Photographer:** N/A  
**Description:** Multigenerational family group in warm, intimate moment, genuine connection visible, soft lighting  
**Use:** "Connect & Belong" — authentic togetherness  
**Alt Text:** "משפחה מוצנעת של דורות שונים בחיבור אמיתי וחם, בתאורה עדינה וטבעית המשדרת ביטחון"

---

### 3. "Organized Trust" - For LoginPage Slide 3
**URL:** `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1920&h=1200&fit=crop&q=85`  
**Photographer:** N/A  
**Description:** Person (modest dress) in organized, clean space organizing/reviewing materials, warm lamp light, focused expression  
**Use:** "Trust the Value" — reliable, thoughtful curation  
**Alt Text:** "אדם מוצנע מסקרן אתר משומר ומתוכנן בתלווי אור חם, המשדר ניהול מהימן וערך משפחתי"

---

### 4. "Community Calm" - For Hero Section
**URL:** `https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop&q=85`  
**Photographer:** N/A  
**Description:** Diverse, modestly dressed group in modern-traditional warm space, genuine connection, soft natural + warm accent lighting  
**Use:** Hero anchor — "Your trusted community guide"  
**Alt Text:** "קבוצה מגוונת של אנשים מוצנעים בחיבור מהימן בחלל מודרני וחום, שמשדרת שיתוף פעולה וביטחון"

---

## Image Specifications

### Technical Details

**All Images:**
- **Source:** Unsplash (CC0 perpetual, worldwide, non-exclusive, royalty-free license)
- **Resolution:** 1920px+ width (high quality, optimized gzip)
- **Format:** JPG (web-optimized)
- **Color Grading:** Warm, slightly muted, never oversaturated
- **Lighting:** Soft natural or warm ambient (never harsh/clinical)

### Performance Settings

**LoginPage Carousel (3 images):**
- `fetchPriority="high"` (signal browser priority)
- `priority={true}` (eager load + preload in <head>)
- `width={1920} height={1200} aspectRatio="16/9"`
- `loading="eager" decoding="async"`
- `sizes="(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px"`

**Hero Section (1 image):**
- `fetchPriority="high"` (above-fold priority)
- `priority={true}` (eager load)
- `width={1920} height={1080} aspectRatio="16/9"`
- `loading="eager" decoding="async"`
- `sizes="(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px"`

---

## Visual Consistency Across Phase 1

**Warm Lighting:** All 4 images use soft, natural daylight or warm ambient lighting  
**Modest Dress:** All people modestly dressed (covered, respectful, natural styling)  
**Authentic Moments:** All show genuine connection, planning, care—not staged stock photos  
**Clean Composition:** All editorial quality, sharp focus, shallow depth of field  
**Color Palette:** Warm wood, cream, muted tones, sage accents (consistency)  
**Message Alignment:** All support "calm clarity, trustworthy, organized, community-focused"

---

## Alt Text (Hebrew) - Accessibility

All images include Hebrew alt text describing the visual and its meaning:

1. **Planning:** "אישה צעירה מוצנעת יושבת בעבודה מסודרת בתאורה חמה..."  
2. **Connection:** "משפחה מוצנעת של דורות שונים בחיבור אמיתי וחם..."  
3. **Trust:** "אדם מוצנע מסקרן אתר משומר ומתוכנן בתלווי אור חם..."  
4. **Community:** "קבוצה מגוונת של אנשים מוצנעים בחיבור מהימן..."

---

## Configuration File Structure

**File:** `src/lib/images/imageConfig.ts`

```typescript
export const LOGIN_CAROUSEL_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1200&fit=crop&q=85",
    headline: "תכננו את היום שלכם בחכמה",
    caption: "משפחות בוחרות אתרים מהימנים עם Tili",
    alt: "אישה צעירה מוצנעת יושבת בעבודה מסודרת בתאורה חמה, מתמקדת בתכנון משפחתי בתודעה וקלילות",
  },
  {
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&h=1200&fit=crop&q=85",
    headline: "בילוי משפחתי מעניין וכשר",
    caption: "גלו פעילויות ואטרקציות שמתאימות לערכים שלכם",
    alt: "משפחה מוצנעת של דורות שונים בחיבור אמיתי וחם, בתאורה עדינה וטבעית המשדרת ביטחון",
  },
  {
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1920&h=1200&fit=crop&q=85",
    headline: "חסכנו ונהנו עם קופונים בלעדיים",
    caption: "הנחות מיוחדות וטובות ממש בשבילכם",
    alt: "אדם מוצנע מסקרן אתר משומר ומתוכנן בתלווי אור חם, המשדר ניהול מהימן וערך משפחתי",
  },
];

export const HERO_BACKGROUND_IMAGE = {
  src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=1080&fit=crop&q=85",
  alt: "קבוצה מגוונת של אנשים מוצנעים בחיבור מהימן בחלל מודרני וחום, שמשדרת שיתוף פעולה וביטחון",
  sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
};
```

---

## Fallback Strategy

**On Image Load Failure:**
1. Display Tili brand gradient (warm colors)
2. Overlay Tili logo (centered)
3. Never show broken image icon
4. Graceful degradation across all browsers

**Fallback Colors:**
```typescript
export const FALLBACK_COLORS = {
  primary: "hsl(157.38 49.59% 24.12%)", // Tili green (calm, trustworthy)
  secondary: "hsl(41.57 54.04% 53.92%)", // Tili gold (warmth, heritage)
  background: "hsl(43.33 56.25% 93.73%)", // Tili cream (calm, light)
};
```

---

## Next Steps (Phase 1 Implementation)

1. ✅ **Approve Curated Images** (this document)
2. ✅ **Update imageConfig.ts** with Phase 1 URLs
3. ⏳ **Test Locally** (`npm run dev`)
4. ⏳ **Verify Build** (`npm run build`)
5. ⏳ **Performance Check** (Lighthouse)
6. ⏳ **Responsive Test** (mobile, tablet, desktop)
7. ⏳ **Deploy to Staging** (Vercel preview)
8. ⏳ **Final Review** before merging to main

---

## Verification Checklist

- [ ] All 4 Phase 1 images load without errors
- [ ] Carousel rotates smoothly (5s interval)
- [ ] Hero image displays correctly (no layout shift)
- [ ] Fallback strategy works (disable images in DevTools)
- [ ] Alt text renders in accessibility tree
- [ ] Mobile responsive (< 640px)
- [ ] Tablet responsive (640-1024px)
- [ ] Desktop responsive (> 1024px)
- [ ] Performance: Lighthouse Performance ≥ 85
- [ ] Zero console errors
- [ ] All existing features intact (auth, navigation, RTL Hebrew)

---

**Curated Image Collection:** December 3, 2024  
**Status:** 🟢 READY FOR IMPLEMENTATION  
**Next:** Update imageConfig.ts and test Phase 1
