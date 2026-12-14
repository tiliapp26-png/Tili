"use client";

import React, { useState, useId, useEffect, useRef } from "react";
import {
  Lock,
  MapPin,
  Star,
  CheckCircle2,
  Accessibility,
  Tag,
  Ticket,
  Calendar,
  Sparkles,
  SearchX,
  Info,
  Bookmark,
  LocateFixed,
  Loader2,
  Search,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { ImageWithFallback, useLazyImageLoad } from "@/components/ui/ImageWithFallback";
import { PLACES_IMAGES } from "@/lib/images/imageConfig";
import { isSaved, toggleSaved } from "@/lib/storage/savedItems";
import { useAuth } from "@/lib/auth/authContext";
import { revealCoupon } from "@/lib/services/api";
import { PLACES_FILTER_EVENT, type PlacesFilterDetail } from "../placesFilter";
import { CityInput } from "@/components/common/CityInput";
import { openContact } from "@/components/modals/ContactDialog";
import {
  FOOD_SUGGESTIONS,
  distanceKm,
  formatKm,
  locateErrorText,
  locateMe,
  matchesQuery,
  resolveCity,
  type Coords,
} from "@/lib/data/places-search";

interface PlaceItem {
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
}

const PLACES_DATA: PlaceItem[] = [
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

export default function PlacesDirectory() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  // The city box holds what was typed; the filter uses the locality it resolves to.
  const [cityText, setCityText] = useState<string>("");
  const selectedCity = resolveCity(cityText);
  const setSelectedCity = (city: string) => setCityText(city === "all" ? "" : city);
  const [query, setQuery] = useState<string>("");
  // "Near me": the position stays in this browser tab; it is never sent anywhere.
  const [me, setMe] = useState<Coords | null>(null);
  const [radius, setRadius] = useState<number>(0); // km, 0 = all
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState("");
  const findNearMe = async () => {
    setLocating(true);
    setLocError("");
    try {
      setMe(await locateMe());
      setSelectedCity("all");
    } catch (err) {
      setLocError(locateErrorText(err));
    } finally {
      setLocating(false);
    }
  };
  const [accessibleOnly, setAccessibleOnly] = useState<boolean>(false);
  const [activeCouponPlace, setActiveCouponPlace] = useState<PlaceItem | null>(null);
  const [placeCode, setPlaceCode] = useState<string | null>(null);
  const [placeCodeError, setPlaceCodeError] = useState("");
  const { user, isPro, isDemoMode, openLogin, openUpgrade } = useAuth();
  // Codes live on the server: signed out → sign in, Free → upgrade, Pro → fetch the code.
  const openPlaceCoupon = async (place: PlaceItem) => {
    if (!user) return openLogin("coupon");
    if (!isPro) return openUpgrade("locked_coupon");
    setActiveCouponPlace(place);
    setPlaceCode(null);
    setPlaceCodeError("");
    if (isDemoMode) { setPlaceCode("DEMO-1234"); return; }
    const res = await revealCoupon(`place-${place.id.replace("card-", "")}`);
    if (res.code) setPlaceCode(res.code);
    else if (res.error === "pro_required") { setActiveCouponPlace(null); openUpgrade("locked_coupon"); }
    else setPlaceCodeError("לא הצלחנו לטעון את הקוד. נסו שוב בעוד רגע.");
  };
  const [detailPlace, setDetailPlace] = useState<PlaceItem | null>(null);
  const [detailPlaceSaved, setDetailPlaceSaved] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>(() =>
    PLACES_DATA.reduce((acc, place) => ({ ...acc, [place.id]: place.initialRating }), {})
  );

  const accessibilityInputId = useId();
  const directorySectionRef = useRef<HTMLDivElement>(null);

  // Preload all place images but use lazy loading for below-fold gallery
  useLazyImageLoad(directorySectionRef, PLACES_DATA.map((place) => place.image.src));

  // Check sessionStorage for pre-selected category from Hero quick filters
  useEffect(() => {
    const selectedCategory = sessionStorage.getItem("tili_selected_category");
    if (selectedCategory) {
      setActiveCategory(selectedCategory);
      sessionStorage.removeItem("tili_selected_category");
    }
  }, []);

  // Live filters from the hero search bar and the experience cards
  useEffect(() => {
    const onFilter = (e: Event) => {
      const { category, city, accessible, query: q, nearMe } = (e as CustomEvent<PlacesFilterDetail>).detail ?? {};
      if (category) setActiveCategory(category);
      if (city) setSelectedCity(city);
      if (typeof accessible === "boolean") setAccessibleOnly(accessible);
      if (typeof q === "string") setQuery(q);
      if (nearMe) void findNearMe();
    };
    window.addEventListener(PLACES_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(PLACES_FILTER_EVENT, onFilter);
  }, []);

  const handleRating = (id: string, newRate: number) => {
    setRatings((prev) => ({ ...prev, [id]: newRate }));
  };

  const filteredPlaces = PLACES_DATA.filter((place) => {
    if (activeCategory !== "all" && place.category !== activeCategory) {
      return false;
    }
    if (selectedCity !== "all" && place.city !== selectedCity) {
      return false;
    }
    if (accessibleOnly && !place.accessible) {
      return false;
    }
    if (!matchesQuery(place, query)) {
      return false;
    }
    if (me && radius > 0 && distanceKm(me, place) > radius) {
      return false;
    }
    return true;
  });
  const distanceOf = (place: PlaceItem) => (me ? distanceKm(me, place) : null);
  if (me) filteredPlaces.sort((a, b) => distanceKm(me, a) - distanceKm(me, b));
  const resetFilters = () => {
    setActiveCategory("all");
    setSelectedCity("all");
    setAccessibleOnly(false);
    setQuery("");
    setRadius(0);
  };

  return (
    <section
      id="ספריית-מקומות"
      data-nav="light"
      dir="rtl"
      ref={directorySectionRef}
      className="relative bg-background text-foreground py-16 md:py-20 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 md:pt-8">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="mb-3 text-sm font-bold text-[#8A6420]">
            אינדקס המקומות המפוקחים · התאמה לשומרי מסורת
          </p>

          <h2 className="font-serif font-black text-primary text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-balance">
            ספריית המקומות והבילויים
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-sans">
            בחרו קטגוריה ועיר, סננו לפי נגישות ומצאו את המקום המושלם לבילוי משפחתי כשר
          </p>
        </div>

        {/* Cockpit / Controls Filter Bar */}
        <div className="bg-card border border-border rounded-xl p-4 sm:p-5 shadow-xs mb-8">
          <div className="flex flex-col gap-5">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              <Button
                variant={activeCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory("all")}
                className="rounded-full text-xs sm:text-sm font-medium"
              >
                כל הקטגוריות
              </Button>
              <Button
                variant={activeCategory === "family" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory("family")}
                className="rounded-full text-xs sm:text-sm font-medium"
              >
                ילדים ומשפחות
              </Button>
              <Button
                variant={activeCategory === "adults" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory("adults")}
                className="rounded-full text-xs sm:text-sm font-medium"
              >
                מבוגרים וזוגות
              </Button>
              <Button
                variant={activeCategory === "nature" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory("nature")}
                className="rounded-full text-xs sm:text-sm font-medium"
              >
                טיולי טבע
              </Button>
              <Button
                variant={activeCategory === "restaurants" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory("restaurants")}
                className="rounded-full text-xs sm:text-sm font-medium"
              >
                מסעדות כשרות
              </Button>
            </div>

            {/* Food search */}
            <div className="space-y-2.5">
              <label className="flex items-center gap-2 rounded-full border border-border bg-background px-4 min-h-11 focus-within:ring-2 focus-within:ring-primary/30">
                <Search className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="sr-only">חיפוש לפי מאכל, סגנון או שם</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="מה בא לכם? פיצה, בשרי, חלבי, דגים…"
                  enterKeyHint="search"
                  className="w-full min-w-0 bg-transparent text-sm outline-none [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="ניקוי החיפוש" className="grid size-7 place-items-center rounded-full text-muted-foreground hover:bg-primary/10">
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </label>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none" aria-label="הצעות לחיפוש לפי מאכל">
                {FOOD_SUGGESTIONS.map((food) => (
                  <button
                    key={food}
                    type="button"
                    onClick={() => setQuery(query === food ? "" : food)}
                    aria-pressed={query === food}
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${query === food ? "border-secondary bg-secondary text-secondary-foreground" : "border-border bg-background text-foreground hover:border-secondary/60"}`}
                  >
                    {food}
                  </button>
                ))}
              </div>
            </div>

            {/* City, near me & accessibility row */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 pt-3 border-t border-border">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
                <label className="flex items-center gap-2 rounded-full border border-border bg-background px-4 min-h-11 sm:w-72 focus-within:ring-2 focus-within:ring-primary/30">
                  <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <CityInput value={cityText} onChange={(t) => { setCityText(t); if (t) setMe(null); }} aria-label="סינון לפי עיר או יישוב" className="text-sm" />
                </label>
                <Button
                  type="button"
                  variant={me ? "default" : "outline"}
                  onClick={() => (me ? (setMe(null), setRadius(0)) : void findNearMe())}
                  disabled={locating}
                  aria-pressed={!!me}
                  className="min-h-11 rounded-full gap-1.5 text-sm"
                >
                  {locating ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <LocateFixed className="size-4" aria-hidden="true" />}
                  {locating ? "מאתרים…" : me ? "קרוב אליי ✓" : "קרוב אליי"}
                </Button>
                {me && (
                  <div className="flex items-center gap-1" role="group" aria-label="מרחק מקסימלי">
                    {[5, 15, 30, 0].map((km) => (
                      <button
                        key={km}
                        type="button"
                        onClick={() => setRadius(km)}
                        aria-pressed={radius === km}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium ${radius === km ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/50"}`}
                      >
                        {km ? `עד ${km} ק״מ` : "הכול"}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Accessibility Checkbox */}
              <div className="flex items-center gap-2">
                <Checkbox
                  id={accessibilityInputId}
                  checked={accessibleOnly}
                  onCheckedChange={(checked) => setAccessibleOnly(Boolean(checked))}
                />
                <Label
                  htmlFor={accessibilityInputId}
                  className="text-xs sm:text-sm font-medium text-foreground cursor-pointer flex items-center gap-1.5"
                >
                  <Accessibility className="size-4 text-primary" aria-hidden="true" />
                  מקומות נגישים בלבד (עגלות ונכים)
                </Label>
              </div>
            </div>
            {locError && <p role="alert" className="text-xs text-destructive">{locError}</p>}
            {me && !locError && (
              <p className="text-xs text-muted-foreground" role="status">
                מסודר לפי המרחק מכם. המיקום נשאר במכשיר שלכם ולא נשלח לשום מקום.
              </p>
            )}
          </div>
        </div>

        {/* Places Grid or Empty State */}
        {filteredPlaces.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-10 text-center shadow-xs">
            <div className="size-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 text-muted-foreground">
              <SearchX className="size-6" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {selectedCity !== "all" && !PLACES_DATA.some((p) => p.city === selectedCity)
                ? `עדיין אין לנו מקומות ב${selectedCity}`
                : query
                  ? `לא מצאנו מקום עם "${query}"`
                  : "לא נמצאו מקומות התואמים את הסינון"}
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
              {selectedCity !== "all" && !PLACES_DATA.some((p) => p.city === selectedCity)
                ? "אנחנו מתרחבים לעוד ערים ויישובים. מכירים מקום טוב באזור? ספרו לנו ונוסיף אותו."
                : "נסו מילה אחרת, עיר אחרת או מרחק גדול יותר, או הסירו חלק מהסינונים."}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="outline" size="sm" onClick={resetFilters} className="rounded-full">
                איפוס כל הסינונים
              </Button>
              <Button variant="default" size="sm" onClick={() => openContact("place_suggestion")} className="rounded-full">
                הציעו מקום
              </Button>
            </div>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            role="list"
          >
            {filteredPlaces.map((place, i) => (
              <article
                key={place.id}
                data-index={i}
                className="bg-card text-card-foreground border border-border/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col hover:-translate-y-1 animation-fade-in-staggered"
              >
                {/* Photo Cell — 4:3 matches source 1200x900 — zero cropping */}
                <div className="relative overflow-hidden bg-muted rounded-t-2xl">
                  <AspectRatio ratio={4 / 3}>
                    <ImageWithFallback
                      src={place.image.src}
                      alt={place.image.alt}
                      className="w-full h-full"
                      objectFit="contain"
                      fallbackColor="primary"
                      sizes={place.image.sizes}
                      loading="lazy"
                      fetchPriority="low"
                      decoding="async"
                      width={800}
                      height={600}
                      aspectRatio="4/3"
                    />
                  </AspectRatio>

                  {/* Deal Pill — top right */}
                  {place.deal && (
                    <div className="absolute top-3 right-3 z-10">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/95 text-secondary-foreground text-[11px] font-bold shadow-sm backdrop-blur-xs">
                        <Tag className="size-3" aria-hidden="true" />
                        <span>{place.deal}</span>
                      </div>
                    </div>
                  )}

                  {/* City Pill — bottom right */}
                  <div className="absolute bottom-3 right-3 z-10">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/85 text-foreground text-[11px] font-semibold backdrop-blur-xs shadow-xs">
                      <MapPin className="size-3 text-primary" aria-hidden="true" />
                      {place.city}
                      {distanceOf(place) !== null && <span className="text-primary"> · {formatKm(distanceOf(place)!)}</span>}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    {/* Tags: Kashrut & Shabbat */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge
                        variant="outline"
                        className="text-[11px] py-0 px-2 bg-background text-primary border-primary/30 font-medium"
                      >
                        {place.kashrut}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="text-[11px] py-0 px-2 bg-muted text-muted-foreground font-normal"
                      >
                        {place.shabbat}
                      </Badge>
                    </div>

                    {/* Place Name */}
                    <h3 className="font-serif font-bold text-base text-foreground leading-snug">
                      {place.name}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {place.desc}
                    </p>
                  </div>

                  {/* Accessibility & Rating */}
                  <div className="pt-2 border-t border-border/70 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      {/* Accessibility Status */}
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] ${
                          place.accessible
                            ? "text-primary font-medium"
                            : "text-muted-foreground"
                        }`}
                      >
                        <Accessibility className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>{place.accessText}</span>
                      </span>

                      {/* 1 to 5 Star Rating */}
                      <div
                        className="flex items-center gap-0.5"
                        role="group"
                        aria-label={`דירוג עבור ${place.name}: ${ratings[place.id] || place.initialRating} מתוך 5 כוכבים`}
                      >
                        {[1, 2, 3, 4, 5].map((starVal) => {
                          const isFilled = starVal <= (ratings[place.id] ?? place.initialRating);
                          return (
                            <Button
                              key={starVal}
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRating(place.id, starVal)}
                              className="size-auto p-0.5 text-muted hover:text-secondary hover:bg-transparent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded-xs transition-colors"
                              title={`דרג ${starVal} כוכבים`}
                              aria-label={`${starVal} כוכבים`}
                            >
                              <Star
                                className={`size-3.5 ${
                                  isFilled
                                    ? "fill-secondary text-secondary"
                                    : "text-border fill-transparent"
                                }`}
                                aria-hidden="true"
                              />
                            </Button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Action Button: Get Coupon */}
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => void openPlaceCoupon(place)}
                      className="w-full text-xs font-medium rounded-full mt-1 bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
                    >
                      {isPro ? <Ticket className="size-3.5" aria-hidden="true" /> : <Lock className="size-3.5" aria-hidden="true" />}
                      {isPro ? "קבלת קופון" : "קופון לחברי Pro"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setDetailPlace(place);
                        setDetailPlaceSaved(isSaved(place.id));
                      }}
                      className="min-h-11 w-full rounded-full text-sm"
                    >
                      <Info className="ml-1.5 size-4" aria-hidden="true" />
                      פרטים על העסק
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={Boolean(detailPlace)}
        onOpenChange={(open) => {
          if (!open) setDetailPlace(null);
        }}
      >
        <DialogContent className="max-h-[85dvh] overflow-y-auto rounded-2xl border-border bg-card text-card-foreground sm:max-w-lg" dir="rtl">
          <DialogHeader className="text-right">
            <DialogTitle className="font-serif text-2xl">{detailPlace?.name}</DialogTitle>
            <DialogDescription>{detailPlace?.city} · {detailPlace?.kashrut}</DialogDescription>
          </DialogHeader>
          {detailPlace && (
            <div className="space-y-5">
              <p className="text-sm leading-7 text-muted-foreground">{detailPlace.desc}</p>
              <dl className="grid gap-3 rounded-2xl bg-muted/50 p-4 text-sm sm:grid-cols-2">
                <div><dt className="text-muted-foreground">כשרות</dt><dd className="font-semibold">{detailPlace.kashrut}</dd></div>
                <div><dt className="text-muted-foreground">שבת</dt><dd className="font-semibold">{detailPlace.shabbat}</dd></div>
                <div><dt className="text-muted-foreground">נגישות</dt><dd className="font-semibold">{detailPlace.accessText}</dd></div>
                <div><dt className="text-muted-foreground">אווירה</dt><dd className="font-semibold">{detailPlace.caption}</dd></div>
                <div className="sm:col-span-2"><dt className="text-muted-foreground">הטבה בלעדית</dt><dd className="font-semibold text-primary">{detailPlace.deal}</dd></div>
              </dl>
              <Button
                type="button"
                variant={detailPlaceSaved ? "secondary" : "outline"}
                className="min-h-11 w-full rounded-full"
                onClick={() => {
                  const saved = toggleSaved(detailPlace.id, "place", detailPlace.name, { image: detailPlace.image.src, city: detailPlace.city, subtitle: detailPlace.deal });
                  setDetailPlaceSaved(saved);
                }}
              >
                <Bookmark className={`ml-2 size-4 ${detailPlaceSaved ? "fill-current" : ""}`} aria-hidden="true" />
                {detailPlaceSaved ? "הסר מהמקומות השמורים" : "שמור את המקום"}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Coupon Modal Dialog */}
      <Dialog
        open={Boolean(activeCouponPlace)}
        onOpenChange={(open) => {
          if (!open) setActiveCouponPlace(null);
        }}
      >
        <DialogContent className="sm:max-w-md bg-card text-card-foreground border-border" dir="rtl">
          <DialogHeader className="text-right sm:text-right">
            <div className="flex items-center gap-2 mb-1">
              <span className="p-2 rounded-full bg-secondary/15 text-secondary">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <DialogTitle className="text-lg font-bold font-serif text-foreground">
                פרטי הקופון וההטבה
              </DialogTitle>
            </div>
            <DialogDescription className="text-sm text-muted-foreground">
              {activeCouponPlace?.name} • {activeCouponPlace?.city}
            </DialogDescription>
          </DialogHeader>

          {activeCouponPlace && (
            <div className="space-y-4 py-2">
              {/* Highlight Box */}
              <div className="bg-muted p-4 rounded-xl border border-border/80 text-center">
                <span className="text-xs text-muted-foreground block mb-1">
                  ההטבה הבלעדית לגולשי Tili:
                </span>
                <span className="text-base sm:text-lg font-bold text-primary block">
                  {activeCouponPlace.deal}
                </span>
              </div>

              {/* Coupon Code Block */}
              <div className="border border-dashed border-secondary bg-secondary/5 rounded-xl p-4 text-center">
                <span className="text-xs text-muted-foreground block mb-1">
                  קוד הקופון להצגה במקום:
                </span>
                {placeCode ? (
                  <span dir="ltr" className="font-mono text-xl sm:text-2xl font-bold tracking-wider text-foreground select-all">{placeCode}</span>
                ) : placeCodeError ? (
                  <span role="alert" className="text-sm text-destructive">{placeCodeError}</span>
                ) : (
                  <span className="text-sm text-muted-foreground" role="status">טוען קוד…</span>
                )}
              </div>

              {/* Conditions & Validity */}
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>תוקף ההטבה: עד סוף החודש הנוכחי</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>{activeCouponPlace.kashrut} | {activeCouponPlace.shabbat}</span>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="sm:justify-start">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveCouponPlace(null)}
              className="w-full rounded-full"
            >
              סגירה
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}