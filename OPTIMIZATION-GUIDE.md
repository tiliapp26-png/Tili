‏# Tili Media Optimization Guide

‏מדריך מלא לאופטימיזציה של תמונות וויד֦ו לשימוש באתר Tili.‏

---

## ‏📋 תיקיות נכסים‏

```
Tili Project Structure:
├── assets/
│   ├── raw/              ← קבצי המקור (תמונות/וידאו גדולים)
│   │   ├── images/
│   │   └── videos/
│   ├── approved/         ← קבצים שנבחרו (חומר מובחן)
│   │   ├── images/
│   │   └── videos/
│   └── web/              ← קבצים מאופטימיזרים לWeb
│       ├── images/       ← WebP אופטימיזי
│       └── videos/       ← MP4/WebM אופטימיזי
│
├── public/
│   ├── images/
│   │   └── optimized/    ← תמונות WebP סופיות (מנוגש דפדפן)
│   └── videos/           ← קליפי MP4/WebM סופיים (VideoShowcase)
│
└── src/
    ├── animations.css    ← הנפשות
    ├── components/ui/
    │   └── VideoShowcase.tsx  ← קומפוננטת וידאו
    └── pages/Home/sections/
        ├── Hero.tsx      ← Hero image (Ken Burns)
        ├── PlacesDirectory.tsx  ← Place cards
        └── ...
```

---

## ‏🖼️ אופטימיזציה תמונות (WebP)‏

### ‏סקריפט‏

```bash
node scripts/optimize-images.js [OPTIONS]
```

### ‏אפשרויות‏

| אפשרות | תיאור |
|--------|-------|
| `--force` | כתוב מחדש תמונות שכבר קיימות |
| `--input DIR` | תיקיית קלט (ברירת מחדל: `./assets/approved/images`) |
| `--output DIR` | תיקיית פלט (ברירת מחדל: `./public/images/optimized`) |

### ‏דוגמאות‏

```bash
# אופטימיזציה סטנדרטית (דלג קבצים קיימים)
npm run optimize:images

# כתוב מחדש את כל התמונות
npm run optimize:images:force

# תיקיה מותאמת
node scripts/optimize-images.js --input ./my-images --output ./public/images

# בעזרה
node scripts/optimize-images.js --help
```

### ‏מה הוא עושה‏

1. ‏קורא תמונות מ-`assets/approved/images/`‏
2. ‏ממיר ל-**WebP** בעיצוב 80% איכות‏
3. ‏דוגמנות ל-1200px רוחב מקס (responsive)‏
4. ‏יוצר **poster** (640×480) לקליפים‏
5. ‏שומר ב-`public/images/optimized/`‏
6. ‏דלג קבצים שכבר קיימים (אלא אם `--force`)‏

### ‏פלט‏

```
📊 Summary:
  ✅ Processed: 5
  ⏭️  Skipped: 2
  ❌ Errors: 0
  📂 Output: ./public/images/optimized

🎉 All images optimized successfully!
```

### ‏שימוש בקוד‏

```tsx
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

<ImageWithFallback
  src="/images/optimized/place-card.webp"
  alt="Place name"
  width={480}
  height={360}
  objectFit="cover"
/>
```

---

## ‏🎬 אופטימיזציה וידאו (MP4 + WebM)‏

### ‏דרישות‏

‏**ffmpeg** חייב להיות מותקן:‏

```bash
# macOS
brew install ffmpeg

# Linux (Ubuntu/Debian)
sudo apt-get install ffmpeg

# Windows
# Download: https://ffmpeg.org/download.html
```

### ‏סקריפט‏

```bash
python3 scripts/optimize-videos.py [OPTIONS]
```

### ‏אפשרויות‏

| אפשרות | תיאור |
|--------|-------|
| `--force` | קודד מחדש קבצים שכבר קיימים |
| `--input DIR` | תיקיית קלט (ברירת מחדל: `./assets/raw/videos`) |
| `--output DIR` | תיקיית פלט (ברירת מחדל: `./public/videos`) |

### ‏דוגמאות‏

```bash
# אופטימיזציה סטנדרטית
npm run optimize:videos

# כתוב מחדש את כל הקליפים
npm run optimize:videos:force

# תיקיה מותאמת
python3 scripts/optimize-videos.py --input ./my-videos --output ./public/videos

# תיקייה וכתיבת מחדש
python3 scripts/optimize-videos.py --force
```

### ‏קודקי וידאו‏

| קודק | קובץ | איכות | שימוש |
|------|------|-------|--------|
| H.264 | MP4 | CRF 23 (טוב) | בדפדפנים ישנים |
| VP9 | WebM | CRF 32 (טוב+קל) | דפדפנים מודרניים |

### ‏מה הוא עושה‏

1. ‏בודק ש-ffmpeg מותקן‏
2. ‏קורא קבצי וידאו מ-`assets/raw/videos/`‏
3. ‏קודד ל-**MP4** (H.264, preset=slow, CRF=23)‏
   - ‏faststart: מטא-דטה בתחילת קובץ (טעינה מהירה בדפדפן)‏
   - ‏maxrate 2500k: חסימה בקומו טובה‏
4. ‏קודד ל-**WebM** (VP9, CRF=32) קומפרסיה עדינה‏
5. ‏שומר ב-`public/videos/`‏

### ‏פלט‏

```
🎬 Processing: hero-family-hiking.mp4 (145.3 MB)
   ⏱️  Duration: 5.2s
   📦 Encoding MP4 (H.264)...
   ✅ MP4: 8.5 MB (94.1% reduction)
   📦 Encoding WebM (VP9)...
   ✅ WebM: 6.2 MB (95.7% reduction)

📊 Summary:
  ✅ Processed: 1
  ⏭️  Skipped: 0
  ❌ Errors: 0

🎉 Videos optimized successfully!
```

### ‏שימוש בקוד‏

```tsx
import { VideoShowcase } from '@/components/ui/VideoShowcase';

<VideoShowcase
  mp4Src="/videos/hero-family-hiking.mp4"
  webmSrc="/videos/hero-family-hiking.webm"
  posterSrc="/images/optimized/hero-family-hiking-poster.webp"
  alt="Family hiking at golden hour"
  animationClass="animation-ken-burns"
  dataAnimation="ken-burns"
/>
```

---

## ‏🔄 זרימת עבודה מלאה‏

### ‏1. הכן המקור‏

```bash
# מקם תמונות/וידאו גדולים ב:
# - assets/raw/images/ (תמונות מקור)
# - assets/raw/videos/ (קליפים מקור)
```

### ‏2. בחר קבצים מובחנים‏

```bash
# העתק קבצים שמעוניין אופטימיזציה ל:
# - assets/approved/images/
# - assets/approved/videos/
```

### ‏3. הרץ אופטימיזציה‏

```bash
# תמונות
npm run optimize:images

# וידאו (דורש ffmpeg)
npm run optimize:videos

# או שניהם
npm run optimize:all
```

### ‏4. בדוק קבצים‏

```bash
# תמונות
ls -lh public/images/optimized/

# וידאו
ls -lh public/videos/
```

### ‏5. עדכן קומפוננטות‏

```tsx
// Hero.tsx
<ImageWithFallback src="/images/optimized/hero.webp" ... />

// VideoShowcase in PlacesDirectory, etc.
<VideoShowcase
  mp4Src="/videos/place-card.mp4"
  webmSrc="/videos/place-card.webm"
  ...
/>
```

### ‏6. בדוק build‏

```bash
npm run build

# בדוק שאין שגיאות ואין warning חדשים
```

---

## ‏⚙️ הגדרות מומלצות‏

### ‏תמונות (WebP)‏

| הגדרה | ערך | הסבר |
|------|------|------|
| איכות | 80 | איזון בין איכות לגודל |
| רוחב מקס | 1200px | responsive עבור web |
| פוסטר | 640×480 | נמוך לטעינה מהירה |
| קובץ | WebP | תמיכה דפדפן 95%+ |

### ‏וידאו (MP4)‏

| הגדרה | ערך | הסבר |
|------|------|------|
| קודק | H.264 | תאימות גבוהה |
| Preset | slow | דחיסה טובה (מחיר: זמן בנייה) |
| CRF | 23 | איכות טובה (0=best, 51=worst) |
| maxrate | 2500k | streaming חלק |
| faststart | כן | מטא-דטה בתחילה (חשוב!) |

### ‏וידאו (WebM)‏

| הגדרה | ערך | הסבר |
|------|------|------|
| קודק | VP9 | דחיסה טובה (איטי בקידוד) |
| CRF | 32 | קל יותר מ-H.264 |
| maxrate | 1500k | streaming עדין |

---

## ‏📊 מדדי ביצוע‏

### ‏קבצים אופטימיזיים טיפוסיים‏

| סוג | קובץ | גודל | בדיקה |
|------|------|------|--------|
| **תמונה כרטיס** | place-card.webp | 45–60 KB | ✅ טוב |
| **תמונה Hero** | hero.webp | 80–120 KB | ✅ טוב |
| **וידאו 5s (MP4)** | hero-video.mp4 | 6–12 MB | ✅ טוב |
| **וידאו 5s (WebM)** | hero-video.webm | 4–8 MB | ✅ טוב |

### ‏בדיקת קבצים‏

```bash
# גודל תמונות
du -sh public/images/optimized/*.webp

# גודל וידאו
du -sh public/videos/*.mp4 public/videos/*.webm

# מדדי lighthouse (Chrome DevTools)
# Lighthouse → Performance → LCP / CLS
```

---

## ‏🧪 בדיקות‏

### ‏1. בדיקת תמונות‏

```bash
# תמונות צריכות להיות:
# - WebP format
# - <100 KB כל תמונה (hero <150 KB)
# - 1200px רוחב מקס
# - poster עבור וידאו <30 KB

ls -lh public/images/optimized/
file public/images/optimized/*.webp
```

### ‏2. בדיקת וידאו‏

```bash
# קבצי וידאו צריכים להיות:
# - MP4 + WebM שניהם
# - <15 MB כל קובץ (5s)
# - metadata בתחילת MP4 (faststart)

ls -lh public/videos/
ffprobe public/videos/hero.mp4

# בדיקת faststart
ffprobe -show_format public/videos/hero.mp4 | grep -i faststart
```

### ‏3. בדיקת דפדפן‏

```bash
# Chrome DevTools
F12 → Network tab:
1. Load page
2. צפה בקבצי media
3. בדוק גודל וטעינה (Time)
4. צעדים צפוי:
   - תמונות: <1s
   - וידאו: <2s (קודם poster)
```

---

## ‏📝 שילוב עם קומפוננטות‏

### ‏Hero.tsx‏

```tsx
import { VideoShowcase } from '@/components/ui/VideoShowcase';

export function Hero() {
  return (
    <VideoShowcase
      mp4Src="/videos/hero-family-hiking.mp4"
      webmSrc="/videos/hero-family-hiking.webm"
      posterSrc="/images/optimized/hero-family-hiking-poster.webp"
      alt="Family hiking"
      className="w-full h-screen object-cover"
      animationClass="animation-ken-burns"
      dataAnimation="ken-burns"
    />
  );
}
```

### ‏PlacesDirectory.tsx (תמונות)‏

```tsx
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

{places.map((place) => (
  <ImageWithFallback
    key={place.id}
    src={`/images/optimized/${place.id}.webp`}
    alt={place.name}
    width={480}
    height={360}
    objectFit="cover"
    sizes="(max-width: 640px) 100%, 480px"
  />
))}
```

### ‏HotCoupons.tsx (וידאו או תמונות)‏

```tsx
<VideoShowcase
  mp4Src={`/videos/${coupon.id}.mp4`}
  webmSrc={`/videos/${coupon.id}.webm`}
  posterSrc={`/images/optimized/${coupon.id}-poster.webp`}
  alt={coupon.name}
  className="w-full h-56 object-cover"
/>
```

---

## ‏🚨 פתרון בעיות‏

### ‏❌ שגיאה: ffmpeg לא מותקן‏

```bash
# בדוק
which ffmpeg

# התקן
brew install ffmpeg  # macOS
sudo apt install ffmpeg  # Linux
```

### ‏❌ תמונות לא מופיעות‏

```bash
# בדוק קובץ
file public/images/optimized/image.webp

# צופה בעיניים
open public/images/optimized/image.webp
```

### ‏❌ וידאו לא מופיע בדפדפן‏

```bash
# בדוק faststart
ffprobe -show_format public/videos/video.mp4 | grep faststart
# Output צריך: faststart=1

# אם לא, re-encode:
npm run optimize:videos:force
```

### ‏❌ טעינה איטית‏

```bash
# בדוק גודל
du -sh public/images/optimized/*
du -sh public/videos/*

# אם גדול מדי, הורד איכות ב-scripts:
# תמונות: quality = 70 (from 80)
# וידאו: crf = 28 (from 23) for MP4
```

---

## ‏📋 Checklist לפני Production‏

- ✅ כל התמונות אופטימיזו ל-WebP
- ✅ כל הוידאו קודדו ל-MP4 + WebM
- ✅ פוסטרים נוצרו לקליפים
- ✅ faststart בכל MP4 files
- ✅ קבצים <100 KB (תמונות), <15 MB (וידאו)
- ✅ קומפוננטות עודכנו עם נתיבים נכונים
- ✅ Build עובר (0 errors)
- ✅ Lighthouse score: >90 Performance
- ✅ Chrome DevTools Network: media טוענים מהר

---

‏**Last Updated:** 2026-12-08  
‏**Version:** 1.0  
‏**Status:** Production Ready ✅

