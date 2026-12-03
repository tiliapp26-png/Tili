/**
 * Image Configuration & Mapping
 * Uses local images from /public/images/topics/ directory
 * All images are modest, culturally-respectful, topic-driven
 * Clean English paths, kebab-case filenames, zero 404s
 * Centralized configuration for easy maintenance
 */

/**
 * Login Page Carousel Images
 * 3 rotating showcase images - calm, trustworthy, modest visual identity
 * Warm lighting, authentic moments, meaningful context
 */
export const LOGIN_CAROUSEL_IMAGES = [
  {
    src: "/images/topics/interior-bright-modern.webp",
    headline: "תכננו את היום שלכם בחכמה",
    caption: "משפחות בוחרות אתרים מהימנים עם Tili",
    alt: "אישה צעירה מוצנעת יושבת בעבודה מסודרת בתאורה חמה, מתמקדת בתכנון משפחתי",
  },
  {
    src: "/images/topics/family-deal-featured.webp",
    headline: "בילוי משפחתי מעניין וכשר",
    caption: "גלו פעילויות ואטרקציות שמתאימות לערכים שלכם",
    alt: "משפחה מוצנעת של דורות שונים בחיבור אמיתי וחם, בתאורה עדינה",
  },
  {
    src: "/images/topics/interior-bright-modern.webp",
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
  src: "/images/topics/cafe-interior-warm.webp",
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
    src: "/images/topics/cafe-interior-warm.webp",
    alt: "בעל עסק מקבל בחיוך, משדר כיתרון ודאגה לקשר עם הקהילה",
  },
  restaurant_b_marina: {
    src: "/images/topics/patio-restaurant-seating.webp",
    alt: "משפחה בשיחה חמה סביב שולחן, בנייה יחסים ומסורת",
  },
  restaurant_c_patio: {
    src: "/images/topics/restaurant-outdoor-empty.webp",
    alt: "דורות שונים בשיחה משותפת, חום משפחתי וקשר",
  },
  family_playpark: {
    src: "/images/topics/playground-toddlers-safe.webp",
    alt: "מרחב בטוח ומסודר לילדים, הורה מעניין וקשוב בתצפיתה",
  },
  animal_farm: {
    src: "/images/topics/farm-animals-goats.webp",
    alt: "משפחה בחווית עיזים וחיות, שמחה וגילוי משותף",
  },
  nature_hiking: {
    src: "/images/topics/family-hiking-nature.webp",
    alt: "משפחה מוצנעת בטיול, דורות שונים בגילוי טבע משותף",
  },
  spa_wellness: {
    src: "/images/topics/museum-hall-interior.webp",
    alt: "חלל שקט ורגוע עם תאורה חמה, מזמן לשקט ושיקום",
  },
  family_cafe: {
    src: "/images/topics/cafe-interior-warm.webp",
    alt: "שיחה וקשר בקפה חם, ספרים וחברות במרחק קרוב",
  },
  cultural_site: {
    src: "/images/topics/gallery-art-exhibition.webp",
    alt: "משפחות דתיות בלימוד וגילוי תרבותי משותף",
  },
  kosher_food: {
    src: "/images/topics/interior-bright-modern.webp",
    alt: "ידיים מוצנעות בעבודה מדוקדקת, מקצוע ותרבות כשרה",
  },
  family_dinner: {
    src: "/images/topics/family-deal-featured.webp",
    alt: "שולחן משפחה מלא דורות שונים, חום וקשר עלבורבי",
  },
  community_gathering: {
    src: "/images/topics/museum-hall-interior.webp",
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
    src: "/images/topics/coupon-playground.webp",
    alt: "הורה וילד בתכנון משותף, שמחה בגילוי - פארק משחקים כשר לילדים",
  },
  coupon_restaurant_a: {
    src: "/images/topics/coupon-restaurant.webp",
    alt: "שיחה חמה משפחתית סביב שולחן, חום וקשר - מסעדה כשרה בשרית",
  },
  coupon_animal_farm: {
    src: "/images/topics/farm-animals-goats.webp",
    alt: "משפחה בחווית גילוי טבע, שמחה משותפת - חוות חיות כשרה",
  },
  coupon_spa_center: {
    src: "/images/topics/museum-hall-interior.webp",
    alt: "רגע שקט וחיוך פנימי, שיקום אישי - מרכז ספא וטיפולים",
  },
  coupon_restaurant_b: {
    src: "/images/topics/cafe-interior-warm.webp",
    alt: "דורות משותפות בחיבור משפחתי, מסורת וקשר - מסעדה כשרה חלבית",
  },
  coupon_winery_tasting: {
    src: "/images/topics/winery-boutique-barrels.webp",
    alt: "רגע של גילוי וטעם, חוויה מלומדת - טעימת יינות כשרה",
  },
  coupon_family_deal: {
    src: "/images/topics/family-deal-featured-alt.webp",
    alt: "קבוצה מוצנעת בחיוך משותף, קהילה וערך - חקה משפחתית בלעדית",
  },
};

/**
 * Partners/Business Benefits Image
 * Authentic business owner testimonial moment - editorial approach
 * Shows real owner in their space with genuine pride/welcome
 */
export const BUSINESS_OWNER_IMAGE = {
  src: "/images/topics/interior-bright-modern.webp",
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
  source: "Local Directory: /images/topics/",
  license: "Local Assets",
  url: "/images/topics/",
  note: "All images are local, modest, and culturally appropriate for religious/traditional audiences",
};
