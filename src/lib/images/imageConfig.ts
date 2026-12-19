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
    headline: "בילוי משפחתי מעניין",
    caption: "גלו פעילויות ואטרקציות שמתאימות למשפחה שלכם",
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
    src: "/images/cards/restaurant_a-800.webp",
    alt: "מסעדה משפחתית חמימה בשקיעה: משפחה עם ילדים וסבא וסבתא סביב שולחן עם שיפודים, סלטים, חומוס ופיתות, ומלצר מגיש צלחת",
  },
  restaurant_b_marina: {
    src: "/images/cards/restaurant_b-800.webp",
    alt: "מרפסת מסעדה במרינה עם שולחנות ושמשיות צהובים, זוג ומשפחה אוכלים דגים וסלטים מול סירות המפרש",
  },
  restaurant_c_patio: {
    src: "/images/cards/cafe-800.webp",
    alt: "מאפייה ובית קפה בבוקר: אמא וילדה בוחרות מאפה מתוך ויטרינה מלאה קרואסונים ורוגלך, וברמנית מכינה קפה",
  },
  family_playpark: {
    src: "/images/cards/playpark-800.webp",
    alt: "פארק משחקים מקורה ומואר עם מגלשה, מנהרות רכות ובריכת כדורים, ילדים קטנים משחקים והורים מנופפים",
  },
  animal_farm: {
    src: "/images/cards/farm-800.webp",
    alt: "חוות חיות בשעת אור הזהב: ילדים מלטפים פוני, עזים וארנבים, ואבא מרים פעוט לראות כבשה",
  },
  nature_hiking: {
    src: "/images/cards/hiking-800.webp",
    alt: "משפחה עם שני ילדים צועדת יד ביד בשביל עפר בין עצי זית וטרסות אבן, פרחי בר ונוף גבעות",
  },
  spa_wellness: {
    src: "/images/cards/spa-800.webp",
    alt: "טרקלין ספא שקט עם קירות אבן, מיטות עץ עם מגבות לבנות, נרות, צמחייה ומגש תה צמחים",
  },
  winery_tasting: {
    src: "/images/cards/winery-800.webp",
    alt: "זוג משיק כוסות יין אדום על מרפסת יקב מאבן עם חביות עץ, מגש גבינות ולחם ונוף כרמים בשקיעה",
  },
  family_cafe: {
    src: "/images/topics/place-family-cafe-illustration.svg",
    alt: "איור של בית קפה משפחתי מואר עם חלונות גדולים וצמחייה",
  },
  cultural_site: {
    src: "/images/cards/gallery-800.webp",
    alt: "סבתא ונכד מתבוננים יחד בציור צבעוני בגלריה מוארת עם קירות לבנים ופסל",
  },
  kosher_food: {
    src: "/images/topics/building-exterior-historic.webp",
    alt: "חזית בניין היסטורי עם כניסה מסורתית ואווירה חמה",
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
    src: "/images/cards/stream-800.webp",
    alt: "אבא ושני ילדים על גשר עץ מעל נחל צלול בין סלעים ועצים, מצביעים על דגים קטנים במים",
  },
  nature_dunes: {
    src: "/images/cards/dunes-800.webp",
    alt: "משפחה בפיקניק על רכס דיונה מול הים בשקיעה, וילד מחליק במורד החול",
  },
  nature_hills: {
    src: "/images/cards/orchard-800.webp",
    alt: "שביל סלול ונגיש בין פרדסי תפוזים: אמא עם עגלת תינוק, ילד על קורקינט וסבא בכיסא גלגלים",
  },
};

/**
 * Hot Coupons Carousel Images — each matched to the coupon's subject
 */
export const COUPONS_IMAGES = {
  coupon_playpark: {
    src: "/images/cards/playpark-800.webp",
    alt: "ילדים משחקים בפארק משחקים מקורה עם מגלשה ובריכת כדורים",
  },
  coupon_restaurant_a: {
    src: "/images/cards/cafe-800.webp",
    alt: "ויטרינת מאפים טריים ובית קפה חמים בבוקר",
  },
  coupon_animal_farm: {
    src: "/images/cards/farm-800.webp",
    alt: "ילדים מלטפים פוני, עזים וארנבים בחוות חיות",
  },
  coupon_spa_center: {
    src: "/images/cards/spa-800.webp",
    alt: "טרקלין ספא שקט עם מיטות עץ, נרות ותה צמחים",
  },
  coupon_restaurant_b: {
    src: "/images/cards/restaurant_b-800.webp",
    alt: "ארוחת דגים וסלטים במרפסת מסעדה במרינה",
  },
  coupon_winery_tasting: {
    src: "/images/cards/winery-800.webp",
    alt: "מרפסת יקב בוטיק עם כוסות יין אדום ומגש גבינות ולחם מול נוף הכרמים",
  },
  coupon_family_deal: {
    src: "/images/cards/hiking-800.webp",
    alt: "משפחה צועדת יחד בשביל בין עצי זית בשעת אור הזהב",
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
