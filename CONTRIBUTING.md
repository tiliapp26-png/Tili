# תרומה לפרויקט טילי

תודה על העניין בתרומה לטילי! 🙏

## איך לתרום

### דיווח על באגים
1. בדוק אם הבאג כבר דווח
2. פתח Issue עם תיאור ברור
3. כלול צילום מסך אם רלוונטי
4. תאר את הצעדים לשחזור

### הצעות לתכונות חדשות
1. פתח Issue עם השם "Feature Request"
2. תאר את התכונה החדשה בבירור
3. הסבר למה היא חשובה
4. אם אפשר, הצע דרך יישום

### Pull Requests
1. Fork את הריפוזיטורי
2. יצור branch חדש: `git checkout -b feature/my-feature`
3. עשה את השינויים
4. Test את הקוד בעצמך
5. Commit עם הודעה ברורה: `git commit -m "add: תיאור המשהו"`
6. Push לה-branch שלך
7. פתח Pull Request

## סטנדרטים

### Commit Messages
השתמש בפורמט הזה:
```
feat: תיאור התכונה החדשה
fix: תיאור תיקון הבאג
docs: עדכון תיעוד
style: שינויים בעיצוב (CSS/formatting)
refactor: שינוי קוד ללא שינוי פונקציונליות
test: הוסף או תקן בדיקות
chore: משימות אחרות
```

### נגישות
כל קוד חדש חייב להיות accessible:
- ✓ WCAG 2.1 AA compatible
- ✓ Keyboard navigation
- ✓ ARIA labels כשצריך
- ✓ Color contrast 4.5:1 (לפחות)

### Hebrew Support
- הטקסט צריך להיות RTL
- השתמש בעברית בכל השמות של משתנים ובתגובות
- בדוק תאימות עם פונטים עברים

## Git Workflow

```bash
# Update local main
git pull origin main

# Create feature branch
git checkout -b feature/your-feature-name

# Make changes
git add .
git commit -m "feat: your feature description"

# Push to your fork
git push origin feature/your-feature-name

# Create Pull Request on GitHub
```

## Code Style

- JavaScript: Vanilla, ללא frameworks
- CSS: CSS Variables, זה בעיצוב
- HTML: Semantic HTML5

## בדיקה לפני Submit

קודם לפני שאתה עושה Push:
1. בדוק ב-Chrome, Firefox, Safari
2. בדוק ב-mobile screens
3. בדוק עם keyboard navigation (Tab)
4. בדוק עם screen reader אם אפשר
5. בדוק dark mode
6. בדוק הגדרות נגישות

## Questions?

יצור Issue עם השאלה שלך וספק כמה שיותר פרטים.

---

תודה על העזרה בעיצוב טילי! ❤️
