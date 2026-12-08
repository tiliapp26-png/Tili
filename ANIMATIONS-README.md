‏# Tili Animations System — Quick Start‏

‏כל הקבצים כאן מחדים הנפשות ותנועות חלקות לאתר Tili.‏

---

## ‏📁 Files‏

‏| קובץ | תיאור |
|------|-------|
| `src/animations.css` | ‏כל ההנפשות: Ken Burns, parallax, fade-in, hover, motion preferences‏ |
| `src/animations.js` | ‏JavaScript helper: Intersection Observer, scroll effects, staggered animations‏ |
| `flow-prompts.md` | ‏4 video prompts (5 שניות כל אחד) — למקום שבו יצרת קליפים‏ |
| `ANIMATIONS-README.md` | ‏קובץ זה‏ |

---

## ‏🎬 Usage — CSS Classes‏

### ‏Import in your components‏

```jsx
// React example
import '../animations.css';

export function HeroSection() {
  return (
    <div className="animation-fade-in">
      <h1>Welcome to Tili</h1>
    </div>
  );
}
```

### ‏Animation Classes‏

‏| קלאס | עיקרון | שימוש |
|------|--------|--------|
| `animation-ken-burns` | ‏zoom איטי + pan subtle‏ | ‏תמונות hero‏ |
| `animation-parallax` | ‏parallax בזמן scroll‏ | ‏כרטיסי מקומות‏ |
| `animation-fade-in` | ‏fade-in smooth on-load‏ | ‏כל תמונה / card‏ |
| `animation-fade-in-staggered` | ‏fade-in with delay per child‏ | ‏card grids, lists‏ |
| `animation-hover-lift` | ‏ lift on hover‏ | ‏כפתורים, cards‏ |
| `animation-glow-hover` | ‏glow pulse on hover‏ | ‏CTA buttons‏ |
| `animation-scale-in` | ‏scale + fade (מודאל)‏ | ‏modals, overlays‏ |
| `animation-slide-in-left` | ‏slide from left‏ | ‏sidebars, panels‏ |
| `animation-slide-in-right` | ‏slide from right‏ | ‏sidebars, panels‏ |

---

## ‏🎯 Data Attributes (for JS)‏

```html
<!-- Ken Burns on image -->
<img 
  src="/image.webp" 
  data-animation="ken-burns"
  alt="Beautiful café"
/>

<!-- Parallax on scroll -->
<div data-animation="parallax">
  <video src="/video.mp4" muted autoplay loop></video>
</div>

<!-- Fade in on scroll -->
<div class="animation-on-scroll">
  <h2>Appears when scrolled into view</h2>
</div>
```

---

## ‏🚀 JavaScript Helper‏

### ‏Auto-initialization‏

```js
// Automatically runs on DOM ready
// Finds all elements with animation attributes/classes
// Sets up Intersection Observer for scroll triggers
```

### ‏Manual control (if needed)‏

```js
// Add fade-in to specific element
animationManager.addFadeInAnimation(element);

// Add staggered animation to card grid
animationManager.addStaggeredFadeIn(container, '.card');

// Trigger entrance animation
animationManager.triggerEntrance(element, 'scale-in');

// Check motion preferences
const prefersReduced = animationManager.checkMotionPreference();
```

---

## ‏🎥 Video Integration‏

‏כל קליפ ב-`flow-prompts.md` כולל HTML example.‏

### ‏קליפ Hero - Ken Burns Zoom‏

```html
<video 
  autoplay 
  muted 
  playsinline 
  loop 
  class="animation-ken-burns" 
  data-animation="ken-burns"
>
  <source src="/videos/hero-family-hiking.mp4" type="video/mp4" />
  <source src="/videos/hero-family-hiking.webm" type="video/webm" />
  <img src="/hero-fallback.webp" alt="Family hiking" />
</video>
```

### ‏קליפ Place Card - Parallax‏

```html
<video 
  autoplay 
  muted 
  playsinline 
  loop 
  class="animation-parallax"
  data-animation="parallax"
>
  <source src="/videos/cafe-interior.mp4" type="video/mp4" />
  <source src="/videos/cafe-interior.webm" type="video/webm" />
  <img src="/cafe-fallback.webp" alt="Café" />
</video>
```

---

## ‏♿ Accessibility‏

### ‏Respects `prefers-reduced-motion`‏

‏אם המשתמש בחר "reduce motion" בהגדרות OS:‏

```css
@media (prefers-reduced-motion: reduce) {
  /* All animations are disabled */
}
```

### ‏Fallback images‏

‏כל `<video>` צריך fallback `<img>`:‏

```html
<video>
  <source src="..." type="video/mp4" />
  <img src="/fallback.webp" alt="Descriptive text" />
</video>
```

---

## ‏⚡ Performance Tips‏

1. **GPU acceleration:** כל animation משתמש `transform` (לא `top/left`)
2. **Will-change:** מוגדר ב-CSS לאנימציות כבדות
3. **Backface visibility:** מוגדר ל`hidden` להחליק rendering
4. **Lazy video loading:** השתמש `loading="lazy"` או Intersection Observer
5. **Preload metadata only:** `<video preload="metadata">` (לא `preload="auto"`)

---

## ‏🎨 Color Palette (מותאם ל-Bean & Bloom)‏

‏סדרת ההנפשות משתמשת בצבעי Tili:‏

```css
--cream: #F5F0E8;           /* Background */
--primary: #2D4A2F;         /* Deep forest (text, buttons) */
--secondary: #C8963E;       /* Warm amber (accents, glow) */
--accent: #8FA37D;          /* Soft sage (borders) */
--charcoal: #1C2B1E;        /* High contrast text */
```

---

## ‏📝 Examples in Tili Components‏

### ‏Hero Section‏

```jsx
export function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-cream">
      <img 
        src="/hero.webp" 
        alt="Family time"
        data-animation="ken-burns"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="animation-fade-in text-4xl text-primary">
          Family Moments, Curated
        </h1>
      </div>
    </section>
  );
}
```

### ‏Place Card Grid (Staggered)‏

```jsx
export function PlaceGrid({ places }) {
  const gridRef = useRef();

  useEffect(() => {
    if (gridRef.current) {
      animationManager.addStaggeredFadeIn(gridRef.current, '.place-card');
    }
  }, []);

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {places.map((place) => (
        <div 
          key={place.id} 
          className="place-card animation-fade-in-staggered bg-card rounded-lg shadow-lg p-4"
        >
          <video 
            autoplay 
            muted 
            loop 
            data-animation="parallax"
            className="w-full h-48 object-cover rounded"
          >
            <source src={place.video} type="video/mp4" />
          </video>
          <h3 className="mt-4 text-primary font-serif">{place.name}</h3>
        </div>
      ))}
    </div>
  );
}
```

---

## ‏🔧 Customization‏

‏כל animation מוגדר ב-`src/animations.css`. שנה את ערכים אלה כדי התאים:‏

```css
/* Duration */
animation: kenBurns 8s ease-in-out infinite;  /* Change 8s to your preference */

/* Delay */
animation-delay: 0.1s;

/* Easing */
cubic-bezier(0.25, 0.46, 0.45, 0.94)  /* Change for different feel */

/* Translate/scale amounts */
transform: scale(1.08) translate(-4%, -3%);  /* Ken Burns: 1.08 = 8% zoom */
```

---

## ‏🧪 Testing‏

### ‏Chrome DevTools‏

1. ‏F12 → Rendering tab‏
2. ‏Check "Rendering stats" (FPS monitor)‏
3. ‏Play with animations, watch for jank‏

### ‏Accessibility Testing‏

1. ‏macOS: System Preferences → Accessibility → Display → Reduce Motion‏
2. ‏Reload site, verify animations are disabled‏

### ‏Mobile Testing‏

1. ‏Test on real device (iPhone, Android)‏
2. ‏Check video autoplay behavior‏
3. ‏Verify scroll parallax performance (60fps)‏

---

## ‏📋 Checklist‏

- ‏✅ Import `animations.css` in `src/index.css`‏
- ‏✅ Add `animations.js` to your app entry point‏
- ‏✅ Use data attributes (`data-animation="ken-burns"`) on elements‏
- ‏✅ Provide video fallbacks (MP4 + WebM)‏
- ‏✅ Test `prefers-reduced-motion` accessibility‏
- ‏✅ Monitor performance (target 60fps)‏
- ‏✅ Lazy-load videos/images off-screen‏

---

## ‏🎓 Resources‏

- ‏MDN Web Docs: [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)‏
- ‏MDN: [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)‏
- ‏Google Chrome: [Web Performance](https://web.dev/performance/)‏
- ‏Tili style-recipe.md: Bean & Bloom design system‏

---

‏**Last Updated:** 2026-12-08‏
‏**Files:** `animations.css` + `animations.js` + `flow-prompts.md`‏
‏**Status:** Ready for integration‏
