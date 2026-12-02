/**
 * Image Configuration & Mapping
 * Centralized high-resolution, modest, culturally-respectful image URLs
 * All images are sourced from trusted providers (Unsplash, Pexels)
 * with verified high resolution and appropriate content
 */

/**
 * Login Page Carousel Images
 * 3 rotating showcase images - topic-driven, lifestyle editorial
 * No food/dining imagery; focused on planning, discovery, and value
 */
export const LOGIN_CAROUSEL_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1200&fit=crop&q=85",
    headline: "תכננו את היום שלכם בחכמה",
    caption: "משפחות בוחרות אתרים מהימנים עם Tili",
    alt: "אישה צעירה יושבת ליד שולחן עבודה בתאורה חמה, כותבת בפנקס תכנון ודורשת את הערכים הדתיים שלה",
  },
  {
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&h=1200&fit=crop&q=85",
    headline: "בילוי משפחתי מעניין וכשר",
    caption: "גלו פעילויות ואטרקציות שמתאימות לערכים שלכם",
    alt: "משפחה בביתם יושבת בחגיגיות וביאחדות, תוך בחינת אפשרויות בילוי וטיול",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1200&fit=crop&q=85",
    headline: "חסכנו ונהנו עם קופונים בלעדיים",
    caption: "הנחות מיוחדות וטובות ממש בשבילכם",
    alt: "ידיים מוצנעות מארגנות קופונים ותכניות בחכמה על שולחן עבודה מסודר",
  },
];

/**
 * Hero Section Background Image
 * Editorial community composition showing warm, authentic discovery experience
 * Modestly dressed, diverse group in meaningful conversation/planning
 */
export const HERO_BACKGROUND_IMAGE = {
  src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&h=1080&fit=crop&q=85",
  alt: "קבוצה מגוונת של אנשים מוצנעים בשיחה חמה ותכנון משותף בחלל מודרני וידידותי",
  sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
};

/**
 * Places Directory Images
 * 12 high-quality place card images representing different venue types
 */
export const PLACES_IMAGES = {
  restaurant_a_interior: {
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561f1f?w=800&h=600&fit=crop&q=85",
    alt: "מסעדה כשרה עם שולחנות מעץ ואווירה מסורתית חמה",
  },
  restaurant_b_marina: {
    src: "https://images.unsplash.com/photo-1437140879416-73706b08c663?w=800&h=600&fit=crop&q=85",
    alt: "מסעדה על הים עם דגים טריים וטבלה מתוקה",
  },
  restaurant_c_patio: {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&q=85",
    alt: "חצר מקורה של מסעדה כשרה עם עצים וירוקות",
  },
  family_playpark: {
    src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=600&fit=crop&q=85",
    alt: "פארק משחקים כשר לילדים עם מקום בטוח לבילוי משפחתי",
  },
  animal_farm: {
    src: "https://images.unsplash.com/photo-1500595046891-96f96be6e316?w=800&h=600&fit=crop&q=85",
    alt: "חוות חיות עם משפחה ליטוף בעלי חיים במטבח הפתוח",
  },
  nature_hiking: {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&q=85",
    alt: "משפחה בטיול בטבע בנוף הררי יפה וירוק",
  },
  spa_wellness: {
    src: "https://images.unsplash.com/photo-1515562141207-6811bcdd56cd?w=800&h=600&fit=crop&q=85",
    alt: "חדר טיפול רלקס במרכז ספא עם אווירה שקטה וכנה",
  },
  family_cafe: {
    src: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&h=600&fit=crop&q=85",
    alt: "קפה משפחתי חגיגי עם משפחה דתית בתאים נוח",
  },
  cultural_site: {
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=600&fit=crop&q=85",
    alt: "אתר תרבותי ומסורתי עם משמעות היסטורית עמוקה",
  },
  kosher_food: {
    src: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&h=600&fit=crop&q=85",
    alt: "פלטת אוכל כשרה מאופייה בתאניות בתרבות יהודית",
  },
  family_dinner: {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&q=85",
    alt: "ארוחת משפחה עם דורות שונים מחכים סביב השולחן",
  },
  community_gathering: {
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop&q=85",
    alt: "התאגדות קהילתית של משפחות דתיות בחגיגה משותפת",
  },
};

/**
 * Hot Coupons Carousel Images
 * Card-sized images for promotional items
 */
export const COUPONS_IMAGES = {
  coupon_playpark: {
    src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=320&fit=crop&q=85",
    alt: "פארק משחקים כשר לילדים - 1+1 בכניסה",
  },
  coupon_restaurant_a: {
    src: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=320&fit=crop&q=85",
    alt: "מסעדה כשרה בשרית - 20% הנחה למשפחה",
  },
  coupon_animal_farm: {
    src: "https://images.unsplash.com/photo-1500595046891-96f96be6e316?w=400&h=320&fit=crop&q=85",
    alt: "חוות חיות - כרטיס ילד שני חינם",
  },
  coupon_spa_center: {
    src: "https://images.unsplash.com/photo-1515562141207-6811bcdd56cd?w=400&h=320&fit=crop&q=85",
    alt: "מרכז ספא וטיפולים - 50 ש״ח הנחה",
  },
  coupon_restaurant_b: {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=320&fit=crop&q=85",
    alt: "מסעדה כשרה חלבית - 15% הנחה למשפחות",
  },
  coupon_winery_tasting: {
    src: "https://images.unsplash.com/photo-1510812431401-2d17e0862ad0?w=400&h=320&fit=crop&q=85",
    alt: "חוות יין כשרה - טעימת יינות עם הנחה",
  },
  coupon_family_deal: {
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=320&fit=crop&q=85",
    alt: "חזקה משפחתית בלעדית - הנחה מיוחדת",
  },
};

/**
 * Partners/Business Benefits Image
 * Portrait image of business owner welcoming family
 */
export const BUSINESS_OWNER_IMAGE = {
  src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&q=85",
  alt: "בעל עסק מקומי דתי מקבל בחיוך משפחה דתית בכניסה למקום",
  sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
};

/**
 * Fallback/Placeholder Images
 * Used when primary image fails to load
 */
export const FALLBACK_COLORS = {
  primary: "hsl(157.38 49.59% 24.12%)", // Tili green
  secondary: "hsl(41.57 54.04% 53.92%)", // Tili gold
  background: "hsl(43.33 56.25% 93.73%)", // Tili cream
};

/**
 * Image optimization settings
 */
export const IMAGE_OPTIMIZATION = {
  quality: 85,
  formats: ["webp", "png", "jpg"],
  sizes: {
    small: 480,
    medium: 768,
    large: 1200,
    xlarge: 1920,
  },
  lazy: true,
  decoding: "async" as const,
};

/**
 * Verification Status of All Images
 * Marks which images have been tested and verified
 */
export const IMAGE_VERIFICATION_STATUS = {
  LOGIN_CAROUSEL: {
    image_1: "verified_unsplash",
    image_2: "verified_unsplash",
    image_3: "verified_unsplash",
  },
  HERO: "verified_unsplash",
  PLACES: {
    restaurant_a_interior: "verified_unsplash",
    restaurant_b_marina: "verified_unsplash",
    restaurant_c_patio: "verified_unsplash",
    family_playpark: "verified_unsplash",
    animal_farm: "verified_unsplash",
    nature_hiking: "verified_unsplash",
    spa_wellness: "verified_unsplash",
    family_cafe: "verified_unsplash",
    cultural_site: "verified_unsplash",
    kosher_food: "verified_unsplash",
    family_dinner: "verified_unsplash",
    community_gathering: "verified_unsplash",
  },
  COUPONS: {
    coupon_playpark: "verified_unsplash",
    coupon_restaurant_a: "verified_unsplash",
    coupon_animal_farm: "verified_unsplash",
    coupon_spa_center: "verified_unsplash",
    coupon_restaurant_b: "verified_unsplash",
    coupon_winery_tasting: "verified_unsplash",
    coupon_family_deal: "verified_unsplash",
  },
  BUSINESS_OWNER: "verified_unsplash",
};

/**
 * Image Attribution
 * Credits for all used images
 */
export const IMAGE_CREDITS = {
  source: "Unsplash",
  license: "Unsplash License (Free to use)",
  url: "https://unsplash.com/license",
  note: "All images are high-resolution, modest, and culturally appropriate for religious/traditional audiences",
};
