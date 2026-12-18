/**
 * The places directory's data: the PlaceItem shape and the built-in sample places.
 * Live places come from the Supabase "places" table (placesDb.ts); these are the fallback.
 */
import { PLACES_IMAGES } from "@/lib/images/imageConfig";

export interface PlaceItem {
  id: string;
  category: "restaurants" | "family" | "adults" | "nature";
  name: string;
  city: string;
  /** Approximate location, for "near me" distances. */
  lat: number;
  lng: number;
  /** Dishes and food styles, for searching by what you feel like eating. */
  foods?: string[];
  desc: string;
  kashrut: string;
  shabbat: string;
  accessible: boolean;
  accessText: string;
  deal: string;
  caption: string;
  image: {
    src: string;
    srcset: string;
    sizes: string;
    alt: string;
  };
  initialRating: number;
  /** 1 = ₪ (budget), 2 = ₪₪, 3 = ₪₪₪. Set by staff in /admin. */
  priceLevel?: 1 | 2 | 3 | null;
  /** Named prices, e.g. entry for adults and children, or menu items. */
  prices?: { label: string; price: string }[];
}

/** The built-in sample places: shown until the places table exists, and seeded into it. */
export const SAMPLE_PLACES: PlaceItem[] = [
  {
    id: "card-1",
    category: "restaurants",
    name: "מסעדה לדוגמה א׳",
    city: "בית שמש",
    lat: 31.7516,
    lng: 34.989,
    foods: ["בשרי", "גריל", "סטייק", "שניצל", "המבורגר", "שווארמה", "אוכל לילדים"],
    desc: "מסעדה בשרית משפחתית באווירה רגועה וחמה, המציעה תפריט עשיר ומגוון לילדים ולהורים.",
    kashrut: "כשר למהדרין (בד\"ץ)",
    shabbat: "שומר שבת",
    accessible: true,
    accessText: "נגיש מלא לנכים ולעגלות",
    deal: "1+1 על המנות העיקריות",
    caption: "חלל ישיבה פנימי מרווח וממוזג",
    image: {
      src: PLACES_IMAGES.restaurant_a_interior.src,
      srcset: PLACES_IMAGES.restaurant_a_interior.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.restaurant_a_interior.alt,
    },
    initialRating: 5,
  },
  {
    id: "card-2",
    category: "restaurants",
    name: "מסעדה לדוגמה ב׳",
    city: "אשדוד",
    lat: 31.809,
    lng: 34.638,
    foods: ["דגים", "ים-תיכוני", "מאפים", "סלטים"],
    desc: "מסעדת דגים ים-תיכונית כשרה ומשובחת המשקיפה למרינה, עם דגים טריים ומאפים חמים.",
    kashrut: "כשרות רבנות מהדרין",
    shabbat: "שומר שבת",
    accessible: true,
    accessText: "נגיש מלא",
    deal: "20% הנחה למשפחות",
    caption: "מרפסת ישיבה מול הגלים והמרינה",
    image: {
      src: PLACES_IMAGES.restaurant_b_marina.src,
      srcset: PLACES_IMAGES.restaurant_b_marina.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.restaurant_b_marina.alt,
    },
    initialRating: 5,
  },
  {
    id: "card-3",
    category: "restaurants",
    name: "מסעדה לדוגמה ג׳",
    city: "רחובות",
    lat: 31.896,
    lng: 34.808,
    foods: ["חלבי", "בית קפה", "פסטה", "פיצה", "מאפים", "ארוחת בוקר", "קינוחים"],
    desc: "בית קפה ומסעדה חלבית נעימה עם מאפי בוטיק, פסטות טריות וארוחות עסקיות משתלמות.",
    kashrut: "רבנות רחובות",
    shabbat: "שומר שבת",
    accessible: false,
    accessText: "נגישות חלקית",
    deal: "קינוח משפחתי במתנה",
    caption: "הכניסה הראשית וחצר הישיבה",
    image: {
      src: PLACES_IMAGES.restaurant_c_patio.src,
      srcset: PLACES_IMAGES.restaurant_c_patio.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.restaurant_c_patio.alt,
    },
    initialRating: 4,
  },
  {
    id: "card-4",
    category: "family",
    name: "פארק משחקים לדוגמה",
    city: "בית שמש",
    lat: 31.7385,
    lng: 34.977,
    desc: "מתחם ג'ימבורי ומשחקים מקורה וממוזג לגילאי שנתיים עד עשר, עם מתקני טיפוס ואתגר.",
    kashrut: "מתאים לימי בין הזמנים / חול המועד",
    shabbat: "סגור בשבת",
    accessible: true,
    accessText: "נגיש מלא",
    deal: "כרטיס שני ב-50%",
    caption: "אזור פעילות ייעודי לפעוטות",
    image: {
      src: PLACES_IMAGES.family_playpark.src,
      srcset: PLACES_IMAGES.family_playpark.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.family_playpark.alt,
    },
    initialRating: 5,
  },
  {
    id: "card-5",
    category: "family",
    name: "חוות חיות לדוגמה",
    city: "רחובות",
    lat: 31.88,
    lng: 34.83,
    desc: "חוות ליטוף והאכלה חינוכית בטבע עם פינות יצירה, רכיבה על פוני והדרכות על עולם החי.",
    kashrut: "מתאים לימי בין הזמנים / חול המועד",
    shabbat: "שומר שבת",
    accessible: false,
    accessText: "נגישות חלקית",
    deal: "שקית האכלה חינם לכל ילד",
    caption: "מתחם ליטוף והאכלת בעלי חיים",
    image: {
      src: PLACES_IMAGES.animal_farm.src,
      srcset: PLACES_IMAGES.animal_farm.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.animal_farm.alt,
    },
    initialRating: 4,
  },
  {
    id: "card-6",
    category: "nature",
    name: "טיול בטבע לדוגמה",
    city: "בית שמש",
    lat: 31.724,
    lng: 35.005,
    desc: "מסלול טיול קל ומתאים למשפחות, עם נופי הרי יהודה, טבע ירוק וחוויה של הטבע הישראלי.",
    kashrut: "בטבע",
    shabbat: "אתר טבע פתוח",
    accessible: true,
    accessText: "נגישות חלקית",
    deal: "מדריך טיול חינם לקבוצות",
    caption: "נוף פנורמי של הרי יהודה",
    image: {
      src: PLACES_IMAGES.nature_hiking.src,
      srcset: PLACES_IMAGES.nature_hiking.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.nature_hiking.alt,
    },
    initialRating: 5,
  },
  {
    id: "card-7",
    category: "adults",
    name: "מרכז ספא לדוגמה",
    city: "אשדוד",
    lat: 31.796,
    lng: 34.653,
    desc: "מתחם בריאות, ספא וטיפולים באווירה שקטה ומפנקת למבוגרים וזוגות בתיאום מראש בלבד.",
    kashrut: "שעות רחצה נפרדות / ימי זוגות",
    shabbat: "שומר שבת",
    accessible: true,
    accessText: "נגיש מלא",
    deal: "15% הנחה לטיפול זוגי",
    caption: "מתחם הבריכה והרוגע",
    image: {
      src: PLACES_IMAGES.spa_wellness.src,
      srcset: PLACES_IMAGES.spa_wellness.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.spa_wellness.alt,
    },
    initialRating: 4,
  },
  {
    id: "card-8",
    category: "adults",
    name: "יקב בוטיק לדוגמה",
    city: "בית שמש",
    lat: 31.705,
    lng: 34.993,
    foods: ["יין", "גבינות", "טעימות"],
    desc: "סיור כרמים מודרך, הסבר על תהליך הייצור וטעימות יין כשרות למבוגרים בנוף הרי יהודה.",
    kashrut: "כשר למהדרין",
    shabbat: "סגור בשבת",
    accessible: false,
    accessText: "נגישות חלקית",
    deal: "בקבוק יין שי ברכישת סיור",
    caption: "טעימות יין עם אווירה עלומה",
    image: {
      src: PLACES_IMAGES.winery_tasting.src,
      srcset: PLACES_IMAGES.winery_tasting.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.winery_tasting.alt,
    },
    initialRating: 5,
  },
  {
    id: "card-9",
    category: "adults",
    name: "גלריה לדוגמה",
    city: "רחובות",
    lat: 31.897,
    lng: 34.811,
    desc: "גלריית אמנות יהודית עכשווית ותערוכות מתחלפות של יוצרים מקומיים באווירה תרבותית צנועה.",
    kashrut: "אווירה צנועה ומכבדת",
    shabbat: "שומר שבת",
    accessible: true,
    accessText: "נגיש מלא",
    deal: "כניסה 1+1 למבקרים",
    caption: "אולם הגלריה והמיצגים התרבותיים",
    image: {
      src: PLACES_IMAGES.cultural_site.src,
      srcset: PLACES_IMAGES.cultural_site.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: "גלריית אמנות יהודית עכשווית עם תערוכות מתחלפות",
    },
    initialRating: 4,
  },
  {
    id: "card-10",
    category: "nature",
    name: "מסלול נחל לדוגמה",
    city: "בית שמש",
    lat: 31.76,
    lng: 35.03,
    desc: "מסלול שטח בדרגת קושי בינונית לרכבי שטח ומשפחות אוהבות לכת, בין עצי חורש ומעיינות.",
    kashrut: "מתאים לחול המועד",
    shabbat: "פתוח ללא תשלום",
    accessible: false,
    accessText: "לא מונגש (דרך עפר)",
    deal: "מפת מסלול מפורטת להורדה",
    caption: "שביל עפר שקט לאורך הנחל",
    image: {
      src: PLACES_IMAGES.nature_stream_trail.src,
      srcset: PLACES_IMAGES.nature_stream_trail.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.nature_stream_trail.alt,
    },
    initialRating: 5,
  },
  {
    id: "card-11",
    category: "nature",
    name: "מסלול דיונות לדוגמה",
    city: "אשדוד",
    lat: 31.779,
    lng: 34.627,
    desc: "טיול שטח בדיונות החול הנושקות לים, הכולל עצירה לפיקניק משפחתי ותצפית שקיעה.",
    kashrut: "טבע פתוח לכולם",
    shabbat: "ללא תשלום",
    accessible: false,
    accessText: "נגישות חלקית לרכבים",
    deal: "מדריך כיס לצמחיית הדיונה",
    caption: "דיונות חול זהובות בשקיעה",
    image: {
      src: PLACES_IMAGES.nature_dunes.src,
      srcset: PLACES_IMAGES.nature_dunes.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.nature_dunes.alt,
    },
    initialRating: 4,
  },
  {
    id: "card-12",
    category: "nature",
    name: "מסלול גבעות לדוגמה",
    city: "רחובות",
    lat: 31.905,
    lng: 34.79,
    desc: "שביל הליכה קל, נעים ומונגש בין שדות ופרדסים, מושלם לטיול קצר עם עגלות וילדים קטנים.",
    kashrut: "מתאים למשפחות עם פעוטות",
    shabbat: "ללא חילול שבת",
    accessible: true,
    accessText: "נגיש מלא לעגלות",
    deal: "ערכת פעילות וחידון טבע",
    caption: "שביל הליכה נוח בין גבעות ירוקות",
    image: {
      src: PLACES_IMAGES.nature_hills.src,
      srcset: PLACES_IMAGES.nature_hills.src,
      sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
      alt: PLACES_IMAGES.nature_hills.alt,
    },
    initialRating: 5,
  },
];
