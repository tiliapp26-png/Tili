// Display copy for plans. Amounts charged are set on the server (supabase/functions/_shared/products.ts).
export const PRO_PRICES = { monthly: 19, annual: 159 } as const;

export const PLAN_FEATURES: { text: string; free: boolean; pro: boolean }[] = [
  { text: "גלישה, חיפוש וסינון של כל המקומות", free: true, pro: true },
  { text: "פרטי כשרות, נגישות ושעות", free: true, pro: true },
  { text: "שמירת מקומות וקופונים", free: true, pro: true },
  { text: "קופונים חינמיים נבחרים", free: true, pro: true },
  { text: "קודי כל הקופונים וההטבות הבלעדיות", free: false, pro: true },
  { text: "דיל השבוע למשפחה", free: false, pro: true },
  { text: "טולי: תכנון בילוי מלא ומותאם", free: false, pro: true },
  { text: "הטבות שותפים לחברי Pro", free: false, pro: true },
];

export const BUSINESS_PLANS = [
  {
    key: "business_basic" as const, name: "בסיסי", price: 149,
    features: ["כרטיס עסק מלא בספרייה", "קופון אחד למשתמשים", "עדכון פרטים בכל עת"],
  },
  {
    key: "business_featured" as const, name: "מומלץ", price: 299,
    features: ["כל מה שבבסיסי", "מיקום מועדף בתוצאות", "השתתפות בדיל השבוע", "תג 'מומלץ' על הכרטיס"],
  },
];
