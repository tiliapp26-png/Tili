# הפעלת Tili לייב: מה צריך להגדיר

הקוד מוכן. כדי שהטפסים, התשלומים וטולי יעבדו באמת, צריך לחבר ארבעה שירותים חיצוניים. כל המפתחות נשמרים בשרת (Supabase), אף פעם לא בקוד האתר.

## 1. Supabase: מסד נתונים והתחברות
1. בפרויקט ה-Supabase: **SQL Editor** ← להריץ את `supabase/migrations/002_pro_payments_forms.sql`.
2. **Authentication → Providers**: להפעיל את **Google** (כבר קיים) ואת **Email** (קישור כניסה במייל).
3. **Authentication → URL Configuration**: להוסיף ל-Redirect URLs את `https://tiliapp.vercel.app/**`.
4. ב-Vercel → Settings → Environment Variables: לוודא ש-`VITE_SUPABASE_URL` ו-`VITE_SUPABASE_ANON_KEY` מוגדרים.

## 2. טפסים למייל (Resend, חינם עד 3,000 מיילים בחודש)
1. לפתוח חשבון ב-resend.com **עם הכתובת Tiliapp26@gmail.com** (בלי דומיין משלכם, Resend שולח רק לכתובת שפתחה את החשבון).
2. API Keys ← ליצור מפתח.
3. כל טופס באתר מגיע למייל עם נושא מתויג, למשל `[Tili · עסק חדש]`, `[Tili · משוב]`, `[Tili · דיווח על תקלה]`, `[Tili · תשלום Pro]`. אפשר לסנן ב-Gmail לפי התגית.
4. כשיהיה דומיין (למשל tili.co.il): לאמת אותו ב-Resend ולשנות את `FORMS_FROM_EMAIL` ל-`Tili <forms@tili.co.il>`.

## 3. תשלומים (Grow / משולם)
1. מ-Grow מקבלים: `userId`, `pageCode` של דף תשלום, וכתובת API (sandbox לבדיקות, ואחר כך production).
2. **לבקש מהתמיכה של Grow לאשר** את שמות השדות בתשובה ל-`createPaymentProcess` ול-`getPaymentProcessInfo` (התיעוד הציבורי חלקי; הקוד קורא אותם בזהירות ולא מעניק Pro בלי אימות).
3. מחירים (לשינוי ב-`supabase/functions/_shared/products.ts` וב-`src/lib/billing/plans.ts`):
   - Pro חודשי ₪19, Pro שנתי ₪159
   - עסק בסיסי ₪149, עסק מומלץ ₪299

## 4. טולי (Claude)
1. ב-console.anthropic.com ← API Keys ← ליצור מפתח ולהגדיר תקציב חודשי.
2. מגבלות ברירת מחדל: 5 שאלות ביום לחינם, 80 ל-Pro (`TULI_FREE_DAILY`, `TULI_PRO_DAILY`).

## 5. העלאת ההגדרות והפונקציות
```bash
cp supabase/functions/.env.example supabase/functions/.env   # למלא את הערכים
supabase secrets set --env-file supabase/functions/.env
supabase functions deploy submit-form
supabase functions deploy grow-checkout
supabase functions deploy tuli-ai
supabase functions deploy grow-webhook --no-verify-jwt
```

## 6. לפני השקה: למלא פרטים אמיתיים
- `src/pages/LegalPage.tsx`: שם העסק / ח.פ., עיר לסמכות שיפוט, אחראי פרטיות, **רכז/ת נגישות** (חובה לפי החוק). מומלץ שעורך דין יעבור על תנאי השימוש.
- המקומות והקופונים באתר הם **לדוגמה**. להחליף בעסקים אמיתיים שחתמו, ולעדכן את הקודים בטבלה `coupon_codes` ב-Supabase.

## בדיקה אחרי ההגדרה
- לשלוח טופס "צור קשר" ← אמור להגיע מייל ל-Tiliapp26@gmail.com.
- התחברות עם Google ועם קישור במייל.
- שדרוג Pro ב-sandbox ← חזרה ל-`/payment/success` ← תג PRO מופיע בראש האתר, קופונים נפתחים.
- שאלה לטולי ← תשובה מוזרמת תוך שניות.
