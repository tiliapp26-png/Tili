# Tili App - Creative Image Audit & Redesign Strategy
**Topic-Driven, Religiously-Resonant Imagery**

**Updated:** December 3, 2024  
**Status:** Audit Complete → Ready for Implementation

---

## Executive Summary

Current state: Most images are **generic restaurant/nature/dining scenes** that don't reflect actual app functionality or user intent.

**Requirement:** Every image must be **topic-specific, creatively aligned with that section's purpose, modest, and religiously authentic** — avoiding food/dining/nature imagery.

**Strategy:** Replace with **editorial, lifestyle, and conceptual photography** that speaks to a dati (religiously observant) audience through:
- Warm, genuine human moments (modestly dressed)
- Thoughtful creative compositions tied to each section's actual purpose
- Warm lighting, home/workspace details, meaningful activities
- Zero food, restaurant, or generic scenery

---

## Section-by-Section Creative Redesign

### 1. LOGIN PAGE - "Welcome & Onboarding"
**Current Purpose:** Introduce Tili brand, build trust, encourage sign-up  
**Current Images:** 3 carousel images (restaurant dining scenes)

**Problem:** Food/dining imagery doesn't match login flow; too literal/generic.

**Creative Direction:**

| Slide | Current Topic | Reimagined Purpose | New Visual Concept |
|-------|---------------|-------------------|-------------------|
| 1 | "מסעדות כשרות" | Building community trust | **Warm family moment in study/living room** - Modestly dressed family (parents + kids) gathered in a well-lit, traditional home setting, with books/tablets showing they're researching/planning a day out together. Warm lamp light, genuine smiles. *Message: "Find trusted places together as a family"* |
| 2 | "פנאי למשפחות" | Discovering activities | **Thoughtful planning scene** - Woman (modest dress, sleeves covered) seated at a wooden table with a journal, pen, and hot tea, writing notes/planning with warm daylight from window. Books/brochures visible. *Message: "Plan meaningful moments together"* |
| 3 | "קופונים בלעדיים" | Saving & value | **Smart, organized home moment** - Close-up of hands organizing coupons/notes in a journal or on a wall calendar, modern kitchen/study backdrop, warm tones. Modestly dressed hands. *Message: "Save smart, plan wisely"* |

**Image Specifications:**
- **Priority:** `fetchPriority="high"` (above-fold carousel)
- **Sizes:** 1920x1200 for desktop, responsive crop for mobile
- **Alt text:** Hebrew descriptions of each scene

---

### 2. HERO SECTION - "Brand Value Proposition"
**Current Purpose:** Communicate Tili's core value: trusted, kosher, family-focused discoveries in your city  
**Current Image:** Landscape mountain/nature scenic

**Problem:** Generic nature image doesn't communicate the actual brand promise of *trusted community discovery*.

**Creative Direction:**

**New Visual:** **Editorial community composite**
- **Main visual:** A warm, well-composed shot of a *modest, diverse group* sitting in a bright, modern-traditional cafe or lounge (not restaurant) in conversation, laughing, planning
- **Key details:** 
  - Multiple generations present (young families, couples, teens)
  - Modestly dressed (covered shoulders, sleeves, natural modest styling)
  - Traditional/warm cafe setting with books, planning materials visible
  - Warm natural daylight
  - Genuine, candid expressions
  - Clean, editorial framing
- **Message:** "Your trusted community guide to meaningful discoveries"

**Image Specifications:**
- **Size:** 1920x1080 (responsive)
- **Priority:** `fetchPriority="high"` + `priority={true}`
- **Dimensions:** `width="1920" height="1080" aspectRatio="16/9"`
- **Loading:** `loading="eager" decoding="async"`

---

### 3. HOT COUPONS CAROUSEL (5 card images)
**Current Purpose:** Showcase featured deals/promotions across different venue types (family activities, services, etc.)  
**Current Images:** Generic activity/dining scenes

**Problem:** Images show the *activity/place* rather than the *benefit/discovery experience*.

**Creative Direction:**

| Coupon Type | Current Visual | New Concept |
|------------|---------------|-----------  |
| **Family Activity Deal** | Kids in playpark | **Joyful planning moment** - Parent & child at home looking at a planning calendar/journal together, circling a date. Warm, anticipatory mood. *"Plan your next adventure"* |
| **Restaurant/Food Venue** | Restaurant dining | **Shared moment around table** - Close-up of modestly dressed hands passing/sharing something at a table (not eating), warm family/community setting, focus on togetherness not food. *"Bring people together"* |
| **Wellness/Spa Service** | Spa treatment room | **Peaceful self-care moment** - Modestly dressed person in a calm, well-lit space (home or studio) with warm tones, plants, journaling—capturing the *feeling* of restoration. *"Deserve a moment for yourself"* |
| **Family Bundle Deal** | Multi-venue montage | **Excited planning conversation** - Two or three modestly dressed people (friends/family) looking at a laptop/tablet together, pointing, smiling—discovering something new. *"Discover together, save more"* |
| **Weekend Activity** | Generic outdoor scene | **Anticipatory moment** - Modestly dressed child/teen in a bright home space, looking at information boards or planning materials, with excitement/curiosity in expression. *"Find your next favorite place"* |

**Image Specifications:**
- **Size:** 400x320 per card
- **Priority:** `useSmartImagePreload` (idle-load after page interactive)
- **Dimensions:** `width="400" height="320" aspectRatio="5/4"`
- **Loading:** `loading="lazy" decoding="async"`

---

### 4. PLACES DIRECTORY GALLERY (12 card images)
**Current Purpose:** Visual catalog of diverse venue types (restaurants, family spaces, cultural sites, services)  
**Current Images:** Generic interior/activity scenes

**Problem:** Images show the *venue/activity* itself; should show *why this matters to this user*.

**Creative Direction Principle:**  
Instead of "Here's what it looks like," show "Here's why you'd want to go" through **lifestyle editorial approach:**

| Venue Type | Current Visual | New Editorial Concept | 
|-----------|---------------|--------------------|
| **Restaurant (Meat)** | Restaurant interior dining | **Welcoming community space**: Portrait of the owner or staff member (modest dress) in a warm, inviting pose—perhaps greeting someone or preparing a space thoughtfully. Shows *care & tradition*, not just decor. *"Where tradition meets hospitality"* |
| **Restaurant (Dairy)** | Different restaurant dining | **Family heritage moment**: Hands preparing or arranging something thoughtfully at a table, modest dress, warm lighting—captures *generational tradition & family values*. *"Where family moments matter"* |
| **Family Activity/Playspace** | Generic kids playing | **Safe, trusted environment**: Wide shot of bright, clean, organized play space with *clear safety* and *thoughtful design*—modestly dressed staff or parent supervising attentively. *"A place you can trust"* |
| **Cultural/Historical Site** | Generic cultural landmark | **Learning & discovery**: Modestly dressed people (various ages) looking at exhibits or learning materials, engaged expressions—captures *meaning & education*. *"Connect with roots & wisdom"* |
| **Nature/Hiking** | Landscape scenery | **Family exploration moment**: Modestly dressed family (various ages) on a path, genuine interaction, discovery—focus on *shared experience*, not scenery. *"Make memories together"* |
| **Wellness/Spa** | Spa treatment room | **Restoration & balance**: Warm, calming editorial shot of a peaceful space (not someone being treated), with *warm lighting, comfort, dignity*. *"Restore yourself"* |
| **Cafe** | Generic cafe scene | **Connection & conversation**: Modestly dressed people in conversation at a table, genuine warmth, books/planning visible—shows *community & belonging*. *"Where good conversations happen"* |
| **Workshop/Class** | Generic class setting | **Active learning**: Modestly dressed instructor or group member engaged in an activity—hands visible, focused attention—shows *growth & engagement*. *"Invest in yourself"* |
| **Community Hall** | Generic gathering space | **Meaningful assembly**: Wide shot of a thoughtfully arranged space with chairs/setup for gathering, warm lighting, sense of *anticipation & purpose*. *"Built for community"* |
| **Artisan/Craft Shop** | Generic shop interior | **Craftsmanship & care**: Close-up of hands working on or displaying something with care—shows *quality & dedication*. *"Support local craft"* |
| **Family Dinner** | Dining table scene | **Generational gathering**: Wide table view with multiple family members (modestly dressed, various ages) in genuine interaction—focus on *togetherness & tradition*. *"Gather, celebrate, belong"* |
| **Community Event Space** | Empty event venue | **Preparation & anticipation**: Staff or organizers setting up a space thoughtfully—chairs arranged, details attended to—shows *care & readiness for community*. *"Built for your moments"* |

**Image Specifications:**
- **Size:** 800x600 per card
- **Priority:** `useLazyImageLoad` (Intersection Observer - load when entering viewport)
- **Dimensions:** `width="800" height="600" aspectRatio="4/3"`
- **Loading:** `loading="lazy" decoding="async"`
- **Alt text:** Hebrew descriptions focused on the *experience/meaning*, not just the place

---

### 5. PARTNERS/BUSINESS BENEFITS SECTION - "Why Businesses Join Tili"
**Current Purpose:** Convince business owners to partner with Tili  
**Current Image:** Generic portrait of smiling person

**Problem:** Generic "happy person" doesn't communicate *actual value proposition* to business owner.

**Creative Direction:**

**New Visual:** **Authentic business owner testimonial moment**
- **Concept:** A warm, genuine shot of a *modest, ethnic/diverse business owner* (or staff member) in their actual workspace—perhaps with customers visible in background, or in a moment of genuine pride/welcome
- **Key elements:**
  - Modest professional attire
  - Visible in their real space (cafe, shop, service space)
  - Warm lighting, genuine expression
  - Possibly with a customer/family member—showing *actual human connection*
  - Clean, editorial photography style
- **Alt text:** "Business owner creating community in their space"
- **Message:** "Grow your business by serving a community that values you"

**Image Specifications:**
- **Size:** 800x1000 (portrait orientation)
- **Priority:** `useImagePreloader` (above-fold section context)
- **Dimensions:** `width="800" height="1000" aspectRatio="4/5"`
- **Loading:** `loading="lazy" decoding="async"`

---

## Photography Style Guidelines

### For Tili's Modest, Religious Audience

**Aesthetic Principles:**
1. **Modesty in Dress:**
   - Covered shoulders/sleeves (even in summer scenes)
   - High necklines (never low-cut or revealing)
   - Long pants/skirts or modest leg coverage
   - Head coverings where natural (married women, some Orthodox contexts)
   - Natural, respectful styling—no overly fashionable or trendy looks

2. **Authenticity & Warmth:**
   - Genuine expressions, not staged/artificial smiles
   - Real moments of connection, learning, planning, care
   - Warm lighting (natural daylight, warm lamps—never harsh or cold)
   - Close-up human details (hands, faces, expressions)
   - Traditional/warm home and workspace aesthetics

3. **Meaningful Composition:**
   - Focus on *experience* and *purpose*, not place/product
   - Multiple generations when possible (showing continuity)
   - Diverse ethnic/cultural representation (all within modest aesthetic)
   - Books, notes, planning materials visible (suggesting thoughtfulness)
   - Hands-on activities showing engagement and care

4. **Creative Editorial Approach:**
   - High-quality, professional photography
   - Sharp focus, shallow depth of field (blurred backgrounds add warmth)
   - Natural color grading (warm tones, no over-saturation)
   - Composition that draws eye to human moment, not setting
   - Consistent style across all images

### Photography Sources
- **Primary:** Unsplash (filtered for modest/cultural content)
- **Secondary:** Pexels (lifestyle, community, professional imagery)
- **Tertiary:** Paid stock (Shutterstock, iStock) if needed for specific concepts
- **Last resort:** Commissioned photography (if no suitable licensed images exist)

---

## Implementation Roadmap

### Phase 1: Critical Path (LoginPage + Hero) — **This Week**
1. Identify/source images for Login carousel (3 images)
2. Source Hero section image (1 image)
3. Update `imageConfig.ts` with new URLs
4. Test on dev server
5. Commit + deploy to Vercel

**Files to update:**
- `src/lib/images/imageConfig.ts` - `LOGIN_CAROUSEL_IMAGES`, `HERO_BACKGROUND_IMAGE`
- `DEPLOYMENT_STATUS.md` - reflect new imagery

---

### Phase 2: Gallery & Cards — **Next 3 days**
1. Source 12 Places Directory images (editorial lifestyle approach)
2. Source 5 Hot Coupons carousel images
3. Update `imageConfig.ts` - `PLACES_IMAGES`, `COUPONS_IMAGES`
4. Test responsive loading (Intersection Observer, lazy load)
5. Commit + deploy

**Files to update:**
- `src/lib/images/imageConfig.ts` - `PLACES_IMAGES`, `COUPONS_IMAGES`

---

### Phase 3: Business Benefits — **Later this week**
1. Source Partner benefits image (business owner, authentic moment)
2. Update `imageConfig.ts` - `BUSINESS_OWNER_IMAGE`
3. Final audit + polish
4. Commit + deploy

**Files to update:**
- `src/lib/images/imageConfig.ts` - `BUSINESS_OWNER_IMAGE`

---

## Image Search Query Examples

**For Unsplash/Pexels searches:**

- `"modest family conversation warm cafe"`
- `"woman planning journal warm light"`
- `"modest business owner community"`
- `"multigenerational family together"`
- `"hands organizing planning calendar"`
- `"modest people learning engaged"`
- `"warm home study traditional"`
- `"authentic diverse community conversation"`
- `"modest professionals workspace"`
- `"family planning moment home"`

---

## Success Criteria

✅ **Every image**:
- [ ] Topic-driven (matches section purpose)
- [ ] Shows *why* (experience/value), not just *what* (place/product)
- [ ] Modestly dressed people (if applicable)
- [ ] Warm, authentic aesthetic
- [ ] No food/dining/restaurant imagery
- [ ] No generic nature/scenery (only lifestyle contexts)
- [ ] High resolution (≥1920px width for hero, 800px for cards)
- [ ] Properly sized with explicit dimensions
- [ ] Lazy-loaded where appropriate
- [ ] Hebrew alt text focused on experience/meaning

✅ **Build**:
- [ ] 0 errors, 1885+ modules
- [ ] All Supabase auth intact
- [ ] RTL Hebrew layout perfect
- [ ] Performance metrics maintained (40-50% load improvement)

✅ **Deployment**:
- [ ] All commits pushed to main
- [ ] Vercel auto-deployed
- [ ] Live at tiliapp.vercel.app

---

## Notes for Implementation

1. **Avoid:** Food prep/plating, restaurant ambiance, dining tables with meals, nature landscapes, overly trendy/casual styling
2. **Embrace:** Human connection, thoughtful moments, warm lighting, modest professional aesthetics, editorial composition, books/planning/learning, community and family
3. **Pacing:** This is a creative refresh—take time to find the *right* image for each concept, not just any matching image
4. **Testing:** View each image in context (how it looks on the actual card/section) before committing
5. **Consistency:** All images should feel like they come from the same visual language/photographer—cohesive brand aesthetic

---

## Centralized Image Configuration
**File:** `src/lib/images/imageConfig.ts`

Currently stores:
- `LOGIN_CAROUSEL_IMAGES` (3)
- `HERO_BACKGROUND_IMAGE` (1)
- `PLACES_IMAGES` (12)
- `COUPONS_IMAGES` (7)
- `BUSINESS_OWNER_IMAGE` (1)
- `FALLBACK_COLORS`

**Total images to refresh:** 24

---

**Next Step:** Begin sourcing images for Phase 1 (LoginPage + Hero) and update the config file.
