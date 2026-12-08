‏# 🚀 Media Optimization Quick Start

‏דרך קצרה להתחיל עם אופטימיזציה תמונות וויד֦ו ל-Tili.‏

---

## ‏⚡ 3 שלבים‏

### ‏1️⃣ בדוק כלים‏

```bash
npm run check:tools
```

‏דורש: ✅ node ✅ python3 ✅ sharp  
‏אופציונלי לוידאו: ✅ ffmpeg‏

---

### ‏2️⃣ הכן קבצים‏

```bash
# מקם תמונות ב:
mkdir -p assets/approved/images
# העתק PNG/JPG → assets/approved/images/

# מקם וידאו ב:
mkdir -p assets/approved/videos
# העתק MP4/MOV → assets/approved/videos/
```

---

### ‏3️⃣ הרץ אופטימיזציה‏

#### ‏תמונות (WebP):‏

```bash
npm run optimize:images

# פלט → public/images/optimized/*.webp
```

#### ‏וידאו (MP4 + WebM):‏

```bash
# דורך: brew install ffmpeg

npm run optimize:videos

# פלט → public/videos/*.mp4 + *.webm
```

#### ‏שניהם‏

```bash
npm run optimize:all
```

---

## ‏📝 שימוש בקוד‏

### ‏Hero Image (Ken Burns)‏

```tsx
<ImageWithFallback
  src="/images/optimized/hero.webp"
  width={1200} height={900}
  objectFit="cover"
/>
```

### ‏Video (VideoShowcase)‏

```tsx
<VideoShowcase
  mp4Src="/videos/hero-video.mp4"
  webmSrc="/videos/hero-video.webm"
  posterSrc="/images/optimized/hero-video-poster.webp"
  alt="Hero video"
  animationClass="animation-ken-burns"
/>
```

### ‏Place Cards‏

```tsx
<ImageWithFallback
  src="/images/optimized/place-card.webp"
  width={480} height={360}
  objectFit="cover"
/>
```

---

## ‏📊 תוצאות אופטימיים‏

| קובץ | קודם | אחרי | % הפחתה |
|------|------|------|----------|
| תמונה 2MB | 2000 KB | 60 KB | 97% |
| וידאו 150MB | 150000 KB | 10 MB | 93% |

---

## ‏🔄 Re-encode‏

אם צריך לשנות איכות או להרצות מחדש:

```bash
# תמונות שוב
npm run optimize:images:force

# וידאו שוב
npm run optimize:videos:force

# הכל שוב
npm run optimize:all:force
```

---

## ‏📖 מידע מלא‏

**קרא:** `OPTIMIZATION-GUIDE.md`

---

## ‏🧪 בדיקה‏

```bash
# בדוק קבצים
ls -lh public/images/optimized/
ls -lh public/videos/

# build
npm run build
```

---

‏**זה הכל! 🎉**‏

