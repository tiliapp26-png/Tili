# מבנה הפרויקט - Project Structure

```
tiliapp/
│
├── 📄 index.html                    # הקובץ הראשי - Main application file
│                                     # (HTML + CSS + JavaScript בקובץ אחד)
│
├── 📋 README.md                     # תיעוד המיזם - Project documentation
│                                     # (מה האפליקציה, איך להתחיל, טכנולוגיות)
│
├── ♿ ACCESSIBILITY.md              # תיעוד נגישות - Accessibility guide
│                                     # (תקנות, תכונות, בדיקות, משאבים)
│
├── 🤝 CONTRIBUTING.md               # הנחיות לתרומה - Contribution guidelines
│                                     # (איך לתרום, סטנדרטים, Git workflow)
│
├── 📄 LICENSE                       # רישיון MIT
│
├── 📦 package.json                  # Metadata ו-Scripts
│                                     # (שם, גרסה, scripts, dependencies)
│
├── 🛠️ .gitignore                    # קבצים שGit אמור להתעלם מהם
│                                     # (temp files, node_modules, etc)
│
├── 📂 .github/
│   └── 📂 workflows/
│       └── 📄 validate.yml          # GitHub Actions workflow
│                                     # (בדיקות HTML אוטומטיות)
│
├── 📂 .git/                         # Git repository data
│                                     # (commits, branches, history)
│
└── 📂 .kiro/                        # Kiro IDE configuration
                                      # (settings, steering, etc)
```

## 📄 תיאור קבצים - File Descriptions

### `index.html` - אפליקציה ראשית
**גודל:** ~8KB (minified)
**מכיל:**
- HTML structure (סימונים סמנטיים)
- CSS styling (עם CSS Variables ו-Dark Mode)
- JavaScript logic (טיהור, דירוגים, נגישות)

**לא דורש:**
- Node.js
- npm packages
- Build process
- Backend server

### `README.md` - תיעוד ראשי
מסביר:
- מה האפליקציה
- תכונות ודוגמאות
- איך להתחיל
- טכנולוגיות
- נתוני דוגמה
- תכונות עתידיות

### `ACCESSIBILITY.md` - נגישות
מכסה:
- תקנות WCAG 2.1 AA
- תכונות נגישות
- Keyboard navigation
- Screen reader support
- בדיקות שבוצעו
- משאבים

### `CONTRIBUTING.md` - שיתוף פעולה
כולל:
- איך לדווח על באגים
- איך להציע תכונות
- איך עושים Pull Request
- סטנדרטים של קוד
- Git workflow
- בדיקות לפני submit

### `package.json` - Metadata
מכיל:
- שם וגרסה
- Scripts (start, dev)
- Keywords
- Repository info
- License
- Dependencies (ריק כרגע)

### `.gitignore` - קבצים להתעלות
מתעלם מ:
- OS files (.DS_Store, Thumbs.db)
- IDE files (.vscode, .idea)
- Node packages (node_modules)
- Logs וtemp files
- Environment files (.env)

### `.github/workflows/validate.yml` - CI/CD
Runs automatically on:
- כל push
- כל Pull Request

Checks:
- HTML validity
- ARIA labels
- RTL direction
- Future: CSS/JS linting

## 🔄 Git History

```
Commits:
1. initial: add tiliapp index.html
2. update index.html with full content
3. add customer rating system to website
4. add accessibility features (WCAG 2.1 AA compliant)
5. docs: add comprehensive project documentation
6. add: package.json and GitHub Actions workflow
```

## 📦 Development Setup

### להרצה מהירה
```bash
# פתח בדפדפן
open index.html

# או שרת מקומי
python3 -m http.server 8000
# ביקור ב-http://localhost:8000
```

### להגדרה מלאה
```bash
# Clone הריפוזיטורי
git clone https://github.com/tiliapp26-png/Tili.git
cd Tili

# עדכון מ-GitHub
git pull origin main

# יצירת branch חדש לעבודה
git checkout -b feature/my-feature

# עריכה, commit, push
```

## 🚀 Deployment Options

### 1. GitHub Pages (חינם)
```bash
git push origin main
# בעוד דקות - יהיה זמין ב-
# https://tiliapp26-png.github.io/Tili/
```

### 2. Netlify
Drag & drop את הקובץ או connect GitHub

### 3. Vercel
Similar to Netlify

### 4. Static hosting כלשהו
Anywhere שמסרת HTML/CSS/JS

## 📊 Statistics

| Component | Count |
|-----------|-------|
| קבצי source | 1 (index.html) |
| קבצי documentation | 4 (README, ACCESSIBILITY, CONTRIBUTING, STRUCTURE) |
| קבצי config | 3 (package.json, .gitignore, workflows) |
| Commits | 6 |
| Lines of code | ~600 |
| Lines of docs | ~800 |
| Screen reader tags | 50+ |
| CSS variables | 10 |

## 🎯 Next Steps

1. **עדכון נתונים** - החלף נתוני דוגמה בנתונים אמיתיים
2. **Backend** - אם צריך, הוסף API לשמירת נתונים
3. **Database** - Firebase, MongoDB, PostgreSQL
4. **Authentication** - הרשמה והתחברות
5. **Analytics** - Google Analytics או מקום דומה
6. **Mobile App** - React Native, Flutter
7. **PWA** - Progressive Web App
8. **CI/CD** - GitHub Actions, GitLab CI

---

**הפרויקט מוכן להעלאה ללחץ ולא דורש עדכונים נוספים!** ✅
