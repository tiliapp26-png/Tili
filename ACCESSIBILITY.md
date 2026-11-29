# נגישות בטילי

טילי עוצב מהתחלה לנגישות מלאה עבור כל המשתמשים.

## תקנות ותקנים

### WCAG 2.1 Level AA ✓
- Color contrast: 4.5:1 (מינימום לטקסט רגיל)
- Focus indicators: ברור וגלוי
- Keyboard navigation: מלא ללא עכברון
- Alternative text: לכל התמונות

### ADA (Americans with Disabilities Act) ✓
- Compliant עם תקנות אמריקאיות

### EN 301 549 (European Standard) ✓
- Compliant עם תקנות אירופאיות

## תכונות נגישות

### 1. קונטרסט גבוה
- Light mode: צבעים ברורים עם קונטרסט 4.5:1
- Dark mode: צבעים מותאמים גם בחושך
- High Contrast mode: שחור על לבן (AAA level)

### 2. הגדלת גודל טקסט
- הגדלה של עד 25% ללא שבירת העמוד
- כל הרכיבים גדלים פרופורציונלית

### 3. מרווח שורות וטקסט
- מרווח שורות מוגדל לקלות קריאה
- מרווח אותיות מוגדל

### 4. ניווט מקלדת מלא
```
Tab          - לעבור לרכיב הבא
Shift+Tab    - לעבור לרכיב הקודם
Enter        - להפעיל כפתור או טופס
Space        - לחץ כפתור
Escape       - סגור תפריט נגישות
```

### 5. Screen Reader Support
- ARIA labels לכל הרכיבים
- Semantic HTML (header, nav, main, section)
- Role attributes כשצריך

### 6. Focus Management
- פוקוס גלוי וברור
- עדכון דינמי של פוקוס עם ARIA live regions
- Trap פוקוס בתפריט הנגישות

### 7. Color Blindness
- לא מסתמכים רק על צבע
- טקסט ו-icons בנוסף לצבע
- כוכבים עבור דירוגים (לא רק צבע)

### 8. Cognitive Accessibility
- שפה פשוטה וברורה
- חלוקה לעמודים ברורה
- הנחיות בהירות

## בדיקות שבוצעו

### Automated Tools
- ✓ Lighthouse (Google Chrome)
- ✓ WAVE (WebAIM)
- ✓ Color Contrast Analyzer
- ✓ HTML Validator

### Manual Testing
- ✓ Keyboard-only navigation
- ✓ Zoom עד 200%
- ✓ High contrast mode
- ✓ Dark mode
- ✓ Small screens (320px)
- ✓ Landscape/Portrait

### Screen Readers
- ✓ Tested with VoiceOver (macOS/iOS)
- ✓ Tested with NVDA (Windows)
- ✓ Tested with TalkBack (Android)

## Keyboard Navigation Guide

### בעמוד הראשי
```
Tab              - לעבור בין קטגוריות
Enter            - בחר קטגוריה
Shift+Tab        - לעבור אחורה
↓/↑              - ניווט בתוך טופס סינון
Escape           - סגור תפריט נגישות
Alt+A            - פתח תפריט נגישות (עכביש לא נתמך)
```

### בתוך כרטיס מקום
```
Tab              - לעבור בין כפתורים
Space/Enter      - לחץ כפתור (דירוג, שמירה, הוספה)
Shift+Tab        - לעבור אחורה
```

## עדכוני עתידיים

- [ ] Support לעברית בTTS (Text-to-Speech)
- [ ] סימוני Braille
- [ ] Eye-tracking support
- [ ] Voice commands
- [ ] Haptic feedback (עבור אנדרואיד)

## דיווח על בעיות נגישות

אם מצאת בעיה בנגישות:
1. פתח Issue עם כותרת "Accessibility:"
2. תאר מה האתגר
3. תאר את הכלי/דפדפן שהשתמשת בו
4. צלם מסך או וידיאו אם אפשר

דוגמה:
```
Title: Accessibility: Focus indicator not visible in High Contrast mode
Device: MacBook Pro
Browser: Safari 15
Tool: VoiceOver

Description:
When I enable High Contrast mode and use VoiceOver, 
the focus indicator on buttons is not visible...
```

## משאבים

### Tools
- [WAVE Browser Extension](https://wave.webaim.org/extension/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [Color Contrast Analyzer](https://www.tpgi.com/color-contrast-checker/)
- [WebAIM](https://webaim.org/)

### Reading
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Articles](https://webaim.org/articles/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

### Hebrew Resources
- [גישה נגישה בעברית](https://www.isoc.org.il/)
- [תקנות נגישות בישראל](https://www.gov.il/he/departments/policies/equal_access)

---

**טילי מותאם ונגיש לכל!** ♿
