# Tili Video Prompts — 5-Second Clips for Web
## For Google Flow, Adobe Premiere, or DaVinci Resolve

---

## 📋 Overview

Each prompt includes:
- **Scene description** (what to capture)
- **Camera movement** (smooth, slow)
- **Lighting** (warm, natural)
- **Duration** (5 seconds)
- **Export specs** (1080p, MP4/WebM, 25fps)
- **Integration notes** (how to embed in HTML)

All videos feature **warm, family-friendly aesthetics** matching Tili's Bean & Bloom design system (cream #F5F0E8, forest green #2D4A2F, amber #C8963E).

---

## 1. Hero — Family Hiking Golden Hour

**Duration:** 5 seconds  
**Output filename:** `hero-family-hiking.mp4`

### Scene Description
Wide establishing shot of a family of three (parent, teenager, young child) walking on a stone trail through an ancient olive grove. Golden hour sunlight (late afternoon, ~5–6pm) filters through the olive leaves, creating warm dappled shadows on the trail. The family is moving away from the camera, gradually becoming smaller as they walk deeper into the grove. No faces visible; focus on their silhouettes and the landscape.

### Camera Movement (Ken Burns + Dolly)
- **0–1s:** Static wide shot, slight zoom-out (50mm → 35mm equivalent)
- **1–3s:** Slow dolly-in along the trail, following the family (0.3 units/sec)
- **3–5s:** Reverse dolly-out, slight pan up to reveal sky through olive canopy

**Total camera speed:** Very slow, smooth, 24–30fps motion

### Lighting & Atmosphere
- **Golden hour:** Sun at ~20° above horizon
- **Color temp:** 3000–3500K (warm, amber tones)
- **Shadows:** Dappled, natural, no hard edges
- **Sky:** Warm peach/orange, partially visible through leaves
- **Vignette (optional):** Subtle darkening at corners (5–10% opacity)

### Audio (Optional)
- Subtle ambient nature sounds: rustling leaves, distant bird calls, soft footsteps
- Or: Soft instrumental music (acoustic guitar, 60–80 bpm)

### Export Specifications
```
Resolution: 1920×1080 (16:9)
Codec: H.264 (MP4) or VP9 (WebM)
Bitrate: 8–12 Mbps
Frame rate: 25fps
Color profile: sRGB
```

### Integration Example
```html
<video 
  autoplay 
  muted 
  playsinline 
  loop 
  class="animation-ken-burns" 
  data-animation="ken-burns"
  style="width: 100%; height: auto; object-fit: cover;"
>
  <source src="/videos/hero-family-hiking.mp4" type="video/mp4" />
  <source src="/videos/hero-family-hiking.webm" type="video/webm" />
  <!-- Fallback image -->
  <img src="/images/hero-family-hiking.webp" alt="Family hiking" />
</video>
```

---

## 2. Place Card — Warm Café Interior Reveal

**Duration:** 5 seconds  
**Output filename:** `cafe-interior-reveal.mp4`

### Scene Description
Close-up pan through a warm, welcoming café interior. Camera starts on a wooden table with fresh bread basket and ceramic mug of steaming coffee. Pans across to reveal shelving with jars, plants, and display items. Large windows in background showing dappled sunlight. No people visible. Aesthetic: simple, clean, modest; emphasizes craftsmanship and warmth.

### Camera Movement (Pan + Push-In)
- **0–1s:** Static shot on bread/coffee detail (macro perspective)
- **1–3s:** Smooth left-to-right pan (~30° total), reveal more of interior
- **3–4s:** Slow push-in toward window, aperture slightly blurred in background
- **4–5s:** Slight pan up to reveal sky through window

**Total camera speed:** Very slow pan (20°/sec), smooth push (0.2 units/sec)

### Lighting & Atmosphere
- **Main light:** Warm window light (3000–3500K)
- **Fill:** Soft ambient café lighting (warm bulbs, no harsh shadows)
- **Shadows:** Soft, natural
- **Color grading:** Warm cream tones, slightly desaturated to highlight natural wood
- **Depth of field:** Slight blur on bread/foreground elements (f/2.8–f/4)

### Details to Include
- Wooden furniture (simple, handmade aesthetic)
- Fresh bread, pastries in baskets
- Ceramic or copper cups
- Small plants or flowers on shelves
- Large, clean windows
- Natural textures (linen, wood grain, ceramic glaze)

### Audio (Optional)
- Subtle café ambience: distant conversation (muffled), soft coffee machine hiss, light clinking of cups
- Or: Soft acoustic background music (folk, 70–90 bpm)

### Export Specifications
```
Resolution: 1920×1080 (16:9)
Codec: H.264 (MP4) or VP9 (WebM)
Bitrate: 8–12 Mbps
Frame rate: 25fps
Color profile: sRGB
```

### Integration Example
```html
<section class="bg-cream p-8 rounded-lg">
  <video 
    autoplay 
    muted 
    playsinline 
    loop 
    class="animation-parallax w-full h-96 object-cover rounded-md" 
    data-animation="parallax"
  >
    <source src="/videos/cafe-interior-reveal.mp4" type="video/mp4" />
    <source src="/videos/cafe-interior-reveal.webm" type="video/webm" />
    <img src="/images/cafe-interior-fallback.webp" alt="Café interior" />
  </video>
</section>
```

---

## 3. Coupon Card — Farm Animals at Golden Hour

**Duration:** 5 seconds  
**Output filename:** `farm-animals-golden-hour.mp4`

### Scene Description
Pastoral scene at golden hour (late afternoon). Group of white and brown goats grazing on lush green grass. Wooden fence visible in mid-ground. Rolling green hills in background. Clear sky transitioning from blue to peach. Camera slowly pushes back, revealing wider landscape. Warm, peaceful, family-friendly atmosphere. No dramatic movements; pure tranquility.

### Camera Movement (Slow Push-Out + Slight Tilt)
- **0–1s:** Tight shot on 2–3 goats in foreground, shallow depth of field
- **1–3s:** Very slow push-out (dolly back), reveal more animals and fence
- **3–5s:** Slight upward tilt to reveal more sky; parallax effect between animals, fence, hills

**Total camera speed:** Extremely slow (0.1 units/sec), gliding motion

### Lighting & Atmosphere
- **Golden hour:** Sun at ~15° above horizon, behind-left position (backlighting)
- **Color temp:** 3500–4000K (warm amber)
- **Sky gradation:** Blue (top) → peach/orange (horizon)
- **Grass:** Luminous green, edge-lit by sunlight
- **Shadows:** Long, soft, golden-tinted
- **Overall mood:** Serene, timeless, Israeli countryside

### Details to Include
- 4–6 goats (mix of white and brown/tan)
- Rustic wooden fence (weathered, authentic)
- Native grass and wildflowers
- Rolling terrain (slight slopes visible)
- Clear, warm sky
- Natural fence posts (not modern metal)

### Audio (Optional)
- Subtle farm ambience: gentle bleating, rustling grass, wind
- Or: Soft instrumental (violin, piano, 40–60 bpm; pastoral/folk style)

### Export Specifications
```
Resolution: 1920×1080 (16:9)
Codec: H.264 (MP4) or VP9 (WebM)
Bitrate: 8–12 Mbps
Frame rate: 25fps
Color profile: sRGB
```

### Integration Example
```html
<div class="coupon-card">
  <video 
    autoplay 
    muted 
    playsinline 
    loop 
    class="w-full h-56 object-cover rounded-t-lg" 
    style="background: var(--muted);"
  >
    <source src="/videos/farm-animals-golden-hour.mp4" type="video/mp4" />
    <source src="/videos/farm-animals-golden-hour.webm" type="video/webm" />
    <img src="/images/farm-animals-fallback.webp" alt="Farm animals" />
  </video>
  <div class="p-4">
    <h3>Special Offer: Family Farm Visit</h3>
    <!-- Rest of coupon card -->
  </div>
</div>
```

---

## 4. Attraction — Stone Steps + Greenery Reveal

**Duration:** 5 seconds  
**Output filename:** `stone-steps-nature.mp4`

### Scene Description
Ancient stone steps descending through Mediterranean greenery. Camera begins at top of steps looking down (high angle), then slowly descends, revealing layers of stone, climbing ivy, and lush vegetation. Dappled sunlight from above. Sense of discovery and timelessness. Could represent: ancient hiking trail, archaeological site, nature reserve, spiritual pilgrimage site. No people. Focus on textures, light, and depth.

### Camera Movement (Descending Push + Tilt Down)
- **0–1s:** Static high-angle shot of top of steps, slight push-in
- **1–3s:** Very smooth descent down the steps (camera moves down ~2 meters), maintaining center framing
- **3–5s:** Camera reaches mid-point, slight tilt down to reveal more greenery and depth

**Total camera speed:** Very slow, steady (0.4 units/sec downward), zero jerking

### Lighting & Atmosphere
- **Dappled light:** Sun filtering through trees above, creating moving shadows
- **Color temp:** 3000–3500K (warm, with green foliage reflecting cooler tones)
- **Shadows:** Organic, shifting, natural
- **Foreground:** Warm stone (tan/brown)
- **Vegetation:** Lush green, partially sun-lit
- **Mood:** Peaceful, timeless, slightly mysterious

### Details to Include
- Weathered stone steps (ancient, worn but not crumbling)
- Ivy, vines, climbing plants (green, healthy)
- Stone walls/edges (natural, organic shapes)
- Dappled sunlight throughout
- Perhaps a stone railing or carved detail
- Mediterranean flora (cypress, olive, pine nearby)

### Audio (Optional)
- Subtle natural ambience: rustling leaves, distant bird calls, faint water sound (if near a spring)
- Or: Soft ambient instrumental (strings, piano, 50–70 bpm)

### Export Specifications
```
Resolution: 1920×1080 (16:9)
Codec: H.264 (MP4) or VP9 (WebM)
Bitrate: 8–12 Mbps
Frame rate: 25fps
Color profile: sRGB
```

### Integration Example
```html
<div class="attraction-hero">
  <video 
    autoplay 
    muted 
    playsinline 
    loop 
    class="w-full h-screen object-cover"
    data-animation="ken-burns"
  >
    <source src="/videos/stone-steps-nature.mp4" type="video/mp4" />
    <source src="/videos/stone-steps-nature.webm" type="video/webm" />
    <img src="/images/stone-steps-fallback.webp" alt="Stone steps" />
  </video>
  
  <!-- Overlay content -->
  <div class="absolute inset-0 flex items-center justify-center">
    <div class="bg-black/20 backdrop-blur p-8 rounded-lg text-cream">
      <h1>Discover Hidden Trails</h1>
    </div>
  </div>
</div>
```

---

## 🎬 Video Export Checklist

Before uploading to your website:

- [ ] **Duration:** Exactly 5 seconds (or slightly under)
- [ ] **Resolution:** 1920×1080 (16:9 aspect ratio)
- [ ] **Frame rate:** 25fps (or 24fps for cinema feel)
- [ ] **Codec:** H.264 MP4 + VP9 WebM (for browser compatibility)
- [ ] **Bitrate:** 8–12 Mbps (balance quality + file size)
- [ ] **File size:** 5–15 MB per video
- [ ] **Color space:** sRGB (web-safe)
- [ ] **Audio:** Muted or included (check browser autoplay policies)
- [ ] **Fallback image:** High-quality WebP for non-video browsers
- [ ] **Compression:** Use FFmpeg or Handbrake for final optimization

---

## 📝 HTML Video Tag Best Practices

### Full Example (All Attributes)
```html
<video 
  autoplay              <!-- Auto-start when visible -->
  muted                 <!-- Required for autoplay (browsers block audio autoplay) -->
  playsinline           <!-- Mobile: play inline, not fullscreen -->
  loop                  <!-- Restart when finished -->
  preload="metadata"    <!-- Load video metadata only (faster) -->
  poster="/images/farm-animals-fallback.webp"  <!-- Fallback image before video loads -->
  class="w-full object-cover"
  style="background: var(--muted);"
>
  <!-- MP4 (best browser support) -->
  <source src="/videos/farm-animals-golden-hour.mp4" type="video/mp4" />
  
  <!-- WebM (better compression, modern browsers) -->
  <source src="/videos/farm-animals-golden-hour.webm" type="video/webm" />
  
  <!-- Fallback for browsers without video support -->
  <img src="/images/farm-animals-fallback.webp" alt="Farm animals grazing" />
</video>
```

### Performance Tips

1. **Lazy-load videos:** Use `loading="lazy"` or Intersection Observer
2. **Poster image:** Always provide a poster/fallback image
3. **Preload:** Use `preload="metadata"` to load only headers (faster)
4. **Multiple formats:** Serve both MP4 and WebM for compatibility
5. **Responsive:** Use CSS to scale video to container
6. **CDN:** Host videos on CDN (Cloudflare, AWS CloudFront, etc.) for fast delivery

---

## 🎨 Integration with Tili Design System

Each video inherits the **Bean & Bloom palette** and animation philosophy:

| Element | Color | Hex |
|---------|-------|-----|
| Video container background | Cream | `#F5F0E8` |
| Overlay text | Deep Forest | `#2D4A2F` |
| Accent glow | Warm Amber | `#C8963E` |
| Shadow (optional) | Charcoal 20% | `rgba(28, 43, 30, 0.2)` |

Apply the CSS classes from `src/animations.css` to video elements:
- `animation-ken-burns` — slow zoom effect (heroes)
- `animation-parallax` — scroll-triggered parallax (place cards)
- `animation-fade-in` — fade-in entrance
- `animation-on-scroll` — scroll-triggered animation

---

## 📂 File Structure

After generating videos, store them here:

```
assets/
├── raw/videos/
│   ├── hero-family-hiking.mp4
│   ├── hero-family-hiking.webm
│   ├── cafe-interior-reveal.mp4
│   ├── cafe-interior-reveal.webm
│   ├── farm-animals-golden-hour.mp4
│   ├── farm-animals-golden-hour.webm
│   ├── stone-steps-nature.mp4
│   └── stone-steps-nature.webm
└── web/videos/  <!-- Optimized, CDN-ready versions -->
    ├── hero-family-hiking-480w.mp4
    ├── hero-family-hiking-1080w.mp4
    ├── hero-family-hiking-480w.webm
    └── ... (repeating for all videos)
```

Use `generate-assets.py` to automate video optimization & resizing.

---

## 🔄 Workflow Summary

1. **Pick one prompt** (start with #1 or #2)
2. **Record/create video** using the scene & camera directions
3. **Edit & color-grade** (apply warm, golden-hour tones)
4. **Export** as MP4 (H.264) + WebM (VP9)
5. **Optimize** using FFmpeg or Handbrake
6. **Upload to CDN** (Cloudflare, AWS CloudFront, etc.)
7. **Add to HTML** using the provided video tag examples
8. **Test** on mobile, tablet, desktop (esp. autoplay behavior)

---

**Last Updated:** 2026-12-08  
**Next Step:** Generate videos, place in `assets/raw/videos/`, and reference in website templates.
