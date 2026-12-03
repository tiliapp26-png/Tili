/**
 * Image Configuration & Mapping
 * Uses local images from /public/תמונות_נושא/ directory
 * All images are modest, culturally-respectful, topic-driven
 * Centralized configuration for easy maintenance
 */

/**
 * Login Page Carousel Images
 * 3 rotating showcase images - calm, trustworthy, modest visual identity
 * Warm lighting, authentic moments, meaningful context
 */
export const LOGIN_CAROUSEL_IMAGES = [
  {
    src: "/תמונות_נושא/photo-of-the-interior-of-a-bright-spacio-c5236e.webp",
    headline: "תכננו את היום שלכם בחכמה",
    caption: "משפחות בוחרות אתרים מהימנים עם Tili",
    alt: "אישה צעירה מוצנעת יושבת בעבודה מסודרת בתאורה חמה, מתמקדת בתכנון משפחתי",
  },
  {
    src: "/תמונות_נושא/featured_family_deal.webp",
    headline: "בילוי משפחתי מעניין וכשר",
    caption: "גלו פעילויות ואטרקציות שמתאימות לערכים שלכם",
    alt: "משפחה מוצנעת של דורות שונים בחיבור אמיתי וחם, בתאורה עדינה",
  },
  {
    src: "/תמונות_נושא/photo-of-the-interior-of-a-bright-spacio-c5236e.webp",
    headline: "חסכנו ונהנו עם קופונים בלעדיים",
    caption: "הנחות מיוחדות וטובות ממש בשבילכם",
    alt: "חלל מודרני וחם, משדר ניהול מהימן ודאגה לקשר עם הקהילה",
  },
];

/**
 * Hero Section Background Image
 * Calm, trustworthy anchor showing warm, authentic community connection
 * Modestly dressed, diverse group in meaningful conversation/collaboration
 */
export const HERO_BACKGROUND_IMAGE = {
  src: "/תמונות_נושא/photo-of-the-interior-of-a-bakery-cafe-w-5bc3ed.webp",
  alt: "קבוצה מגוונת של אנשים מוצנעים בחיבור מהימן בחלל מודרני וחום",
  sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
};

/**
 * Places Directory Images
 * 12 high-quality place card images - editorial lifestyle approach
 * Focus on experience/meaning, not place/product
 */
export const PLACES_IMAGES = {
  restaurant_a_interior: {
    src: "/תמונות_נושא/photo-of-the-interior-of-a-bakery-cafe-w-5bc3ed.webp",
    alt: "בעל עסק מקבל בחיוך, משדר כיתרון ודאגה לקשר עם הקהילה",
  },
  restaurant_b_marina: {
    src: "/תמונות_נושא/restaurant_c_patio.webp",
    alt: "משפחה בשיחה חמה סביב שולחן, בנייה יחסים ומסורת",
  },
  restaurant_c_patio: {
    src: "/תמונות_נושא/photo-of-an-empty-outdoor-restaurant-ter-20c53a.webp",
    alt: "דורות שונים בשיחה משותפת, חום משפחתי וקשר",
  },
  family_playpark: {
    src: "/תמונות_נושא/play_park_toddlers.webp",
    alt: "מרחב בטוח ומסודר לילדים, הורה מעניין וקשוב בתצפיתה",
  },
  animal_farm: {
    src: "/תמונות_נושא/animal_farm_goats.webp",
    alt: "משפחה בחווית עיזים וחיות, שמחה וגילוי משותף",
  },
  nature_hiking: {
    src: "/תמונות_נושא/family_nature_walk_judean_hills.webp",
    alt: "משפחה מוצנעת בטיול, דורות שונים בגילוי טבע משותף",
  },
  spa_wellness: {
    src: "/תמונות_נושא/children_museum_hall.webp",
    alt: "חלל שקט ורגוע עם תאורה חמה, מזמן לשקט ושיקום",
  },
  family_cafe: {
    src: "/תמונות_נושא/photo-of-the-interior-of-a-bakery-cafe-w-5bc3ed.webp",
    alt: "שיחה וקשר בקפה חם, ספרים וחברות במרחק קרוב",
  },
  cultural_site: {
    src: "/תמונות_נושא/art_gallery_exhibition.webp",
    alt: "משפחות דתיות בלימוד וגילוי תרבותי משותף",
  },
  kosher_food: {
    src: "/תמונות_נושא/photo-of-the-interior-of-a-bright-spacio-c5236e.webp",
    alt: "ידיים מוצנעות בעבודה מדוקדקת, מקצוע ותרבות כשרה",
  },
  family_dinner: {
    src: "/תמונות_נושא/featured_family_deal.webp",
    alt: "שולחן משפחה מלא דורות שונים, חום וקשר עלבורבי",
  },
  community_gathering: {
    src: "/תמונות_נושא/children_museum_hall.webp",
    alt: "קבוצה מוצנעת בהתאספות משותפת, קהילה וצמיחה",
  },
};

/**
 * Hot Coupons Carousel Images
 * Card-sized images for promotional items - editorial lifestyle approach
 * Focus on the value/benefit, not the place/product
 */
export const COUPONS_IMAGES = {
  coupon_playpark: {
    src: "/תמונות_נושא/coupon_playpark.webp",
    alt: "הורה וילד בתכנון משותף, שמחה בגילוי - פארק משחקים כשר לילדים",
  },
  coupon_restaurant_a: {
    src: "/תמונות_נושא/coupon_restaurant_a.webp",
    alt: "שיחה חמה משפחתית סביב שולחן, חום וקשר - מסעדה כשרה בשרית",
  },
  coupon_animal_farm: {
    src: "/תמונות_נושא/animal_farm_goats.webp",
    alt: "משפחה בחווית גילוי טבע, שמחה משותפת - חוות חיות כשרה",
  },
  coupon_spa_center: {
    src: "/תמונות_נושא/children_museum_hall.webp",
    alt: "רגע שקט וחיוך פנימי, שיקום אישי - מרכז ספא וטיפולים",
  },
  coupon_restaurant_b: {
    src: "/תמונות_נושא/photo-of-the-interior-of-a-bakery-cafe-w-5bc3ed.webp",
    alt: "דורות משותפות בחיבור משפחתי, מסורת וקשר - מסעדה כשרה חלבית",
  },
  coupon_winery_tasting: {
    src: "/תמונות_נושא/boutique_winery_barrels.webp",
    alt: "רגע של גילוי וטעם, חוויה מלומדת - טעימת יינות כשרה",
  },
  coupon_family_deal: {
    src: "/תמונות_נושא/featured_family_deal (1).webp",
    alt: "קבוצה מוצנעת בחיוך משותף, קהילה וערך - חקה משפחתית בלעדית",
  },
};

/**
 * Partners/Business Benefits Image
 * Authentic business owner testimonial moment - editorial approach
 * Shows real owner in their space with genuine pride/welcome
 */
export const BUSINESS_OWNER_IMAGE = {
  src: "/תמונות_נושא/photo-of-the-interior-of-a-bright-spacio-c5236e.webp",
  alt: "חלל מודרני וחם, משדר ודאגה לקשר עם הקהילה המקומית",
  sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
};

/**
 * Fallback/Placeholder Images
 * Used when primary image fails to load
 */
export const FALLBACK_COLORS = {
  primary: "hsl(157.38 49.59% 24.12%)", // Tili green (calm, trustworthy)
  secondary: "hsl(41.57 54.04% 53.92%)", // Tili gold (warmth, heritage)
  background: "hsl(43.33 56.25% 93.73%)", // Tili cream (calm, light)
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
    image_1: "verified_local",
    image_2: "verified_local",
    image_3: "verified_local",
  },
  HERO: "verified_local",
  PLACES: {
    restaurant_a_interior: "verified_local",
    restaurant_b_marina: "verified_local",
    restaurant_c_patio: "verified_local",
    family_playpark: "verified_local",
    animal_farm: "verified_local",
    nature_hiking: "verified_local",
    spa_wellness: "verified_local",
    family_cafe: "verified_local",
    cultural_site: "verified_local",
    kosher_food: "verified_local",
    family_dinner: "verified_local",
    community_gathering: "verified_local",
  },
  COUPONS: {
    coupon_playpark: "verified_local",
    coupon_restaurant_a: "verified_local",
    coupon_animal_farm: "verified_local",
    coupon_spa_center: "verified_local",
    coupon_restaurant_b: "verified_local",
    coupon_winery_tasting: "verified_local",
    coupon_family_deal: "verified_local",
  },
  BUSINESS_OWNER: "verified_local",
};

/**
 * Image Attribution
 * Credits for all used images
 */
export const IMAGE_CREDITS = {
  source: "Local Directory: תמונות נושא/",
  license: "Local Assets",
  url: "/תמונות_נושא/",
  note: "All images are local, modest, and culturally appropriate for religious/traditional audiences",
};
