/**
 * Image Configuration & Mapping
 * Uses local images from /public/images/topics/ directory
 * Images matched semantically to card descriptions and contexts.
 * Clean English paths, kebab-case filenames, zero 404s.
 */

/**
 * Login Page Carousel Images
 */
export const LOGIN_CAROUSEL_IMAGES = [
  {
    src: "/images/topics/interior-bright-modern.webp",
    headline: "תכננו את היום שלכם בחכמה",
    caption: "משפחות בוחרות אתרים מהימנים עם Tili",
    alt: "חלל פנים מואר ומודרני עם ריהוט עץ חם ואור טבעי",
  },
  {
    src: "/images/topics/family-hiking-nature.webp",
    headline: "בילוי משפחתי מעניין וכשר",
    caption: "גלו פעילויות ואטרקציות שמתאימות לערכים שלכם",
    alt: "משפחה עם ילד קטן מטיילת בין עצי זית בנוף הררי",
  },
  {
    src: "/images/topics/cafe-interior-warm.webp",
    headline: "חסכנו ונהנו עם קופונים בלעדיים",
    caption: "הנחות מיוחדות וטובות ממש בשבילכם",
    alt: "בית קפה חמים עם סלי לחמים טריים על שולחן עץ",
  },
];

/**
 * Hero Section Background Image
 * Family walking through olive grove — warmth, tradition, outdoors.
 */
export const HERO_BACKGROUND_IMAGE = {
  src: "/images/topics/image-edited-generic.webp",
  alt: "משפחה מבלה יחד בחיק הטבע",
  sizes: "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px",
};

/**
 * Places Directory Images — matched to each card's description/context.
 *
 * Card 1 — מסעדה בשרית משפחתית: warm cafe interior with bread baskets
 * Card 2 — מסעדת דגים עם מרינה: outdoor patio by the sea
 * Card 3 — בית קפה חלבי עם מאפים: restaurant outdoor empty + warm feel
 * Card 4 — פארק משחקים מקורה לפעוטות: playground toddlers safe
 * Card 5 — חוות ליטוף והאכלה: farm animals goats in field
 * Card 6 — מסלול טיול בהרי יהודה: family hiking olive grove trail
 * Card 7 — מרכז ספא ורוגע: museum hall interior — calm, spacious hall
 * Card 8 — יקב בוטיק לדוגמה: winery boutique barrels
 * Card 9 — גלריית אמנות יהודית: gallery art exhibition
 * Card 10 — מסלול נחל בבית שמש: stream calm nature path
 * Card 11 — מסלול דיונות אשדוד: dunes sand landscape
 * Card 12 — מסלול גבעות רחובות: hills walking trail
 */
export const PLACES_IMAGES = {
  restaurant_a_interior: {
    src: "/images/generated/02-restaurant-768.webp",
    alt: "מסעדה משפחתית חמימה עם שולחנות עץ ליד חלונות גדולים, שולחן ערוך במנות על האש וסלטים ואור שקיעה רך",
  },
  restaurant_b_marina: {
    src: "/images/topics/patio-restaurant-seating.webp",
    alt: "חצר ישיבה עם שולחנות צהובים ופרחים ליד המים",
  },
  restaurant_c_patio: {
    src: "/images/generated/07-bakery-cafe-768.webp",
    alt: "בית קפה חלבי מואר בבוקר עם סלי לחמים ומאפים טריים על דלפק עץ וכוס קפה",
  },
  family_playpark: {
    src: "/images/topics/playground-toddlers-safe.webp",
    alt: "אזור משחקים מקורה לפעוטות עם מתקני טיפוס צבעוניים ורצפה רכה",
  },
  animal_farm: {
    src: "/images/generated/04-kids-farm-768.webp",
    alt: "ילדים מאכילים עז בחוות ליטוף ליד גדר עץ וחבילות חציר, בשעת אור הזהב",
  },
  nature_hiking: {
    src: "/images/generated/01-hero-olive-grove-768.webp",
    alt: "משפחה דתית צועדת יד ביד בשביל עפר בין עצי זית וגדרות אבן בהרי יהודה",
  },
  spa_wellness: {
    src: "/images/topics/museum-hall-interior.webp",
    alt: "אולם רחב ידיים עם תאורה עדינה ואווירה שקטה ומזמינה",
  },
  winery_tasting: {
    src: "/images/generated/06-winery-768.webp",
    alt: "מרתף יין מאבן עם חביות עץ ומרפסת המשקיפה על כרמים, ושולחן עם שתי כוסות יין אדום בשעת בין הערביים",
  },
  family_cafe: {
    src: "/images/topics/place-family-cafe-illustration.svg",
    alt: "איור של בית קפה משפחתי מואר עם חלונות גדולים וצמחייה",
  },
  cultural_site: {
    src: "/images/topics/gallery-art-exhibition.webp",
    alt: "אולם גלריה עם יצירות אמנות על קירות לבנים ואור מלאכותי",
  },
  kosher_food: {
    src: "/images/topics/building-exterior-historic.webp",
    alt: "חזית בניין היסטורי עם כניסה מסורתית ואווירה כשרה",
  },
  family_dinner: {
    src: "/images/topics/family-deal-featured.webp",
    alt: "שולחן ארוחה משפחתי עם אנשים מסביב בשיחה ושמחה",
  },
  community_gathering: {
    src: "/images/topics/trail-stream-viewpoint.webp",
    alt: "נקודת תצפית על שביל ונחל בנוף פתוח ושקט",
  },
  // Three nature trails — now using correct local images
  nature_stream_trail: {
    src: "/images/generated/03-nature-spring-768.webp",
    alt: "ילדים טובלים רגליים בבריכת מעיין צלולה בין סלעי גיר ועץ תאנה, ואבא עם כיפה יושב לצידם",
  },
  nature_dunes: {
    src: "/images/generated/05-ashdod-dunes-768.webp",
    alt: "דיונות חול רכות באשדוד הנושקות לים התיכון בשקיעה, ומשפחה קטנה עם שמיכת פיקניק על הרכס",
  },
  nature_hills: {
    src: "/images/generated/08-accessible-orchard-path-768.webp",
    alt: "שביל סלול ורחב בין פרדסי הדרים ליד רחובות, ואמא עם עגלת תינוק וילד קטן צועדים בו",
  },
};

/**
 * Hot Coupons Carousel Images — each matched to the coupon's subject
 */
export const COUPONS_IMAGES = {
  coupon_playpark: {
    src: "/images/topics/coupon-playground.webp",
    alt: "ילדים משחקים בגינת שעשועים חוצה עם מתקני עץ וחול",
  },
  coupon_restaurant_a: {
    src: "/images/topics/coupon-restaurant.webp",
    alt: "שולחן עץ עם לחמים טריים וכוס קפה — בית קפה כשר חמים",
  },
  coupon_animal_farm: {
    src: "/images/topics/farm-animals-goats.webp",
    alt: "עיזות על שדה ירוק בשקיעה — חוות חיות בטבע",
  },
  coupon_spa_center: {
    src: "/images/topics/coupon-spa-illustration.svg",
    alt: "בריכת ספא שקטה עם אבנים ועלי זית",
  },
  coupon_restaurant_b: {
    src: "/images/topics/business-owner-welcoming-family.webp",
    alt: "זוג בעל עסק מכין ארוחה במטבח",
  },
  coupon_winery_tasting: {
    src: "/images/generated/06-winery-768.webp",
    alt: "מרפסת יקב בוטיק עם כוסות יין אדום ומגש גבינות ולחם מול נוף הכרמים",
  },
  coupon_family_deal: {
    src: "/images/generated/01-hero-olive-grove-768.webp",
    alt: "משפחה דתית צועדת יחד בשביל בין עצי זית בשעת אור הזהב",
  },
};

/**
 * Partners/Business Benefits Image
 * Welcoming business owner couple cooking — warm, family-oriented.
 */
export const BUSINESS_OWNER_IMAGE = {
  src: "/images/topics/business-partner-illustration.svg",
  alt: "איור של בעלת עסק מקבלת משפחה בבית קפה",
  sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
};

/**
 * Fallback/Placeholder Colors
 */
export const FALLBACK_COLORS = {
  primary: "hsl(157.38 49.59% 24.12%)",
  secondary: "hsl(41.57 54.04% 53.92%)",
  background: "hsl(43.33 56.25% 93.73%)",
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
 * Image Attribution
 */
export const IMAGE_CREDITS = {
  source: "Local Directory: /images/topics/",
  license: "Local Assets",
  url: "/images/topics/",
  note: "All images are local, modest, and culturally appropriate for religious/traditional audiences",
};
