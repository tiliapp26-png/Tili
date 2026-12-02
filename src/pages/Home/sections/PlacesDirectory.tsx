"use client";

import React, { useState, useId, useEffect } from "react";
import {
  MapPin,
  Star,
  CheckCircle2,
  Accessibility,
  Tag,
  Ticket,
  Calendar,
  Sparkles,
  SearchX,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

interface PlaceItem {
  id: string;
  category: "restaurants" | "family" | "adults" | "nature";
  name: string;
  city: string;
  desc: string;
  kashrut: string;
  shabbat: string;
  accessible: boolean;
  accessText: string;
  deal: string;
  caption: string;
  code: string;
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
    desc: "מסעדה בשרית משפחתית באווירה רגועה וחמה, המציעה תפריט עשיר ומגוון לילדים ולהורים.",
    kashrut: "כשר למהדרין (בד\"ץ)",
    shabbat: "שומר שבת",
    accessible: true,
    accessText: "נגיש מלא לנכים ולעגלות",
    deal: "1+1 על המנות העיקריות",
    caption: "חלל ישיבה פנימי מרווח וממוזג",
    code: "BS-MEAT-101",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/restaurant_a_interior.webp",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/restaurant_a_interior.webp-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/restaurant_a_interior.webp-wvc-sizes",
      alt: "חלל ישיבה פנימי מרווח וממוזג במסעדה לדוגמה א׳",
    },
    initialRating: 5,
  },
  {
    id: "card-2",
    category: "restaurants",
    name: "מסעדה לדוגמה ב׳",
    city: "אשדוד",
    desc: "מסעדת דגים ים-תיכונית כשרה ומשובחת המשקיפה למרינה, עם דגים טריים ומאפים חמים.",
    kashrut: "כשרות רבנות מהדרין",
    shabbat: "שומר שבת",
    accessible: true,
    accessText: "נגיש מלא",
    deal: "20% הנחה למשפחות",
    caption: "מרפסת ישיבה מול הגלים והמרינה",
    code: "ASH-FISH-202",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/restaurant_b_marina.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/restaurant_b_marina.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/restaurant_b_marina.png-wvc-sizes",
      alt: "מרפסת ישיבה מול המרינה במסעדה לדוגמה ב׳",
    },
    initialRating: 5,
  },
  {
    id: "card-3",
    category: "restaurants",
    name: "מסעדה לדוגמה ג׳",
    city: "רחובות",
    desc: "בית קפה ומסעדה חלבית נעימה עם מאפי בוטיק, פסטות טריות וארוחות עסקיות משתלמות.",
    kashrut: "רבנות רחובות",
    shabbat: "שומר שבת",
    accessible: false,
    accessText: "נגישות חלקית",
    deal: "קינוח משפחתי במתנה",
    caption: "הכניסה הראשית וחצר הישיבה",
    code: "REH-DAIRY-303",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/restaurant_c_patio.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/restaurant_c_patio.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/restaurant_c_patio.png-wvc-sizes",
      alt: "הכניסה הראשית וחצר הישיבה במסעדה לדוגמה ג׳",
    },
    initialRating: 4,
  },
  {
    id: "card-4",
    category: "family",
    name: "פארק משחקים לדוגמה",
    city: "בית שמש",
    desc: "מתחם ג'ימבורי ומשחקים מקורה וממוזג לגילאי שנתיים עד עשר, עם מתקני טיפוס ואתגר.",
    kashrut: "מתאים לימי בין הזמנים / חול המועד",
    shabbat: "סגור בשבת",
    accessible: true,
    accessText: "נגיש מלא",
    deal: "כרטיס שני ב-50%",
    caption: "אזור פעילות ייעודי לפעוטות",
    code: "BS-PLAY-404",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/play_park_toddlers.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/play_park_toddlers.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/play_park_toddlers.png-wvc-sizes",
      alt: "אזור פעילות ייעודי לפעוטות בפארק המשחקים",
    },
    initialRating: 5,
  },
  {
    id: "card-5",
    category: "family",
    name: "חוות חיות לדוגמה",
    city: "רחובות",
    desc: "חוות ליטוף והאכלה חינוכית בטבע עם פינות יצירה, רכיבה על פוני והדרכות על עולם החי.",
    kashrut: "מתאים לימי בין הזמנים / חול המועד",
    shabbat: "שומר שבת",
    accessible: false,
    accessText: "נגישות חלקית",
    deal: "שקית האכלה חינם לכל ילד",
    caption: "מתחם ליטוף והאכלת עיזים",
    code: "REH-FARM-505",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/animal_farm_goats.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/animal_farm_goats.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/animal_farm_goats.png-wvc-sizes",
      alt: "מתחם ליטוף והאכלת בעלי חיים בחוות חיות",
    },
    initialRating: 4,
  },
  {
    id: "card-6",
    category: "family",
    name: "מוזיאון ילדים לדוגמה",
    city: "אשדוד",
    desc: "תערוכות אינטראקטיביות, מדע חווייתי וסדנאות יצירה מודרכות המתאימות לכל המשפחה.",
    kashrut: "מתאים לימי בין הזמנים / חול המועד",
    shabbat: "סגור בשבת",
    accessible: true,
    accessText: "נגיש מלא",
    deal: "כרטיס משפחתי משולב בהנחה",
    caption: "אולם התערוכות המרכזי",
    code: "ASH-MUSEUM-606",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/children_museum_hall.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/children_museum_hall.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/children_museum_hall.png-wvc-sizes",
      alt: "אולם התערוכות המרכזי במוזיאון הילדים באשדוד",
    },
    initialRating: 5,
  },
  {
    id: "card-7",
    category: "adults",
    name: "מרכז ספא לדוגמה",
    city: "אשדוד",
    desc: "מתחם בריאות, ספא ובריכה באווירה שקטה ומפנקת למבוגרים וזוגות בתיאום מראש בלבד.",
    kashrut: "שעות רחצה נפרדות / ימי זוגות",
    shabbat: "שומר שבת",
    accessible: true,
    accessText: "נגיש מלא",
    deal: "15% הנחה לטיפול זוגי",
    caption: "מתחם הבריכה והרוגע",
    code: "ASH-SPA-707",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/wellness_center_pool.webp",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/wellness_center_pool.webp-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/wellness_center_pool.webp-wvc-sizes",
      alt: "מתחם הבריכה והספא למבוגרים באשדוד",
    },
    initialRating: 4,
  },
  {
    id: "card-8",
    category: "adults",
    name: "יקב בוטיק לדוגמה",
    city: "בית שמש",
    desc: "סיור כרמים מודרך, הסבר על תהליך הייצור וטעימות יין כשרות למבוגרים בנוף הרי יהודה.",
    kashrut: "כשר למהדרין",
    shabbat: "סגור בשבת",
    accessible: false,
    accessText: "נגישות חלקית",
    deal: "בקבוק יין שי ברכישת סיור",
    caption: "חדר החביות וטעימות היין",
    code: "BS-WINE-808",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/boutique_winery_barrels.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/boutique_winery_barrels.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/boutique_winery_barrels.png-wvc-sizes",
      alt: "חדר החביות וטעימות היין ביקב בוטיק בבית שמש",
    },
    initialRating: 5,
  },
  {
    id: "card-9",
    category: "adults",
    name: "גלריה לדוגמה",
    city: "רחובות",
    desc: "גלריית אמנות יהודית עכשווית ותערוכות מתחלפות של יוצרים מקומיים באווירה תרבותית.",
    kashrut: "אווירה צנועה ומכבדת",
    shabbat: "שומר שבת",
    accessible: true,
    accessText: "נגיש מלא",
    deal: "כניסה 1+1 למבקרים",
    caption: "אולם הגלריה והמיצגים",
    code: "REH-ART-909",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/art_gallery_exhibition.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/art_gallery_exhibition.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/art_gallery_exhibition.png-wvc-sizes",
      alt: "אולם הגלריה והתערוכות ברחובות",
    },
    initialRating: 4,
  },
  {
    id: "card-10",
    category: "nature",
    name: "מסלול נחל לדוגמה",
    city: "בית שמש",
    desc: "מסלול שטח בדרגת קושי בינונית לרכבי שטח ומשפחות אוהבות לכת, בין עצי חורש ומעיינות.",
    kashrut: "מתאים לחול המועד",
    shabbat: "פתוח ללא תשלום",
    accessible: false,
    accessText: "לא מונגש (דרך עפר)",
    deal: "מפת מסלול מפורטת להורדה",
    caption: "נקודת תצפית מוצלת לאורך המסלול",
    code: "BS-TRACK-010",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/stream_trail_viewpoint.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/stream_trail_viewpoint.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/stream_trail_viewpoint.png-wvc-sizes",
      alt: "תצפית פנורמית מוצלת לאורך מסלול הנחל בבית שמש",
    },
    initialRating: 5,
  },
  {
    id: "card-11",
    category: "nature",
    name: "מסלול דיונות לדוגמה",
    city: "אשדוד",
    desc: "טיול שטח בדיונות החול הנושקות לים, הכולל עצירה לפיקניק משפחתי ותצפית שקיעה.",
    kashrut: "טבע פתוח לכולם",
    shabbat: "ללא תשלום",
    accessible: false,
    accessText: "נגישות חלקית לרכבים",
    deal: "מדריך כיס לצמחיית הדיונה",
    caption: "שביל חולות ומרחבי הדיונה",
    code: "ASH-DUNE-011",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/sand_dune_trail.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/sand_dune_trail.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/sand_dune_trail.png-wvc-sizes",
      alt: "שביל חולות ודיונות זהובות באשדוד",
    },
    initialRating: 4,
  },
  {
    id: "card-12",
    category: "nature",
    name: "מסלול גבעות לדוגמה",
    city: "רחובות",
    desc: "שביל הליכה קל, נעים ומונגש בין שדות ופרדסים, מושלם לטיול קצר עם עגלות וילדים קטנים.",
    kashrut: "מתאים למשפחות עם פעוטות",
    shabbat: "ללא חילול שבת",
    accessible: true,
    accessText: "נגיש מלא לעגלות",
    deal: "ערכת פעילות וחידון טבע",
    caption: "שביל נוח בין שדות ירוקים",
    code: "REH-HILL-012",
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/hills_walking_path.png",
      srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/hills_walking_path.png-wvc-srcset",
      sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1865445/img/hills_walking_path.png-wvc-sizes",
      alt: "שביל הליכה נוח בין שדות ירוקים ברחובות",
    },
    initialRating: 5,
  },
];

export default function PlacesDirectory() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [accessibleOnly, setAccessibleOnly] = useState<boolean>(false);
  const [activeCouponPlace, setActiveCouponPlace] = useState<PlaceItem | null>(null);
  const [ratings, setRatings] = useState<Record<string, number>>(() =>
    PLACES_DATA.reduce((acc, place) => ({ ...acc, [place.id]: place.initialRating }), {})
  );

  const accessibilityInputId = useId();

  // Check sessionStorage for pre-selected category from Hero quick filters
  useEffect(() => {
    const selectedCategory = sessionStorage.getItem("tili_selected_category");
    if (selectedCategory) {
      setActiveCategory(selectedCategory);
      sessionStorage.removeItem("tili_selected_category");
    }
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
    return true;
  });

  return (
    <section
      id="ספריית-מקומות"
      data-nav="light"
      dir="rtl"
      className="relative bg-background text-foreground py-16 md:py-20 overflow-x-clip"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          {/* Signature Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-card text-xs font-medium mb-4 shadow-2xs">
            <span
              className="size-2 rounded-full bg-secondary shrink-0"
              aria-hidden="true"
            />
            <span className="text-primary font-bold">אינדקס המקומות המפוקחים</span>
            <span className="text-muted-foreground text-[11px]">|</span>
            <span className="text-muted-foreground">התאמה לשומרי מסורת</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground font-serif">
            ספריית המקומות והבילויים
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-sans">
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

            {/* City & Accessibility Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-3 border-t border-border">
              {/* City selector */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                  סינון לפי עיר:
                </span>
                <Select
                  value={selectedCity}
                  onValueChange={(val) => setSelectedCity(val)}
                >
                  <SelectTrigger className="w-full sm:w-44 bg-background border-border text-xs sm:text-sm">
                    <SelectValue placeholder="כל הערים" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="all">כל הערים</SelectItem>
                    <SelectItem value="בית שמש">בית שמש</SelectItem>
                    <SelectItem value="אשדוד">אשדוד</SelectItem>
                    <SelectItem value="רחובות">רחובות</SelectItem>
                  </SelectContent>
                </Select>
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
          </div>
        </div>

        {/* Places Grid or Empty State */}
        {filteredPlaces.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-10 text-center shadow-xs">
            <div className="size-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 text-muted-foreground">
              <SearchX className="size-6" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              לא נמצאו מקומות התואמים את הסינון
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
              נסו לבחור עיר אחרת או להסיר את סינון הנגישות כדי לצפות בכל ההצעות.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setActiveCategory("all");
                setSelectedCity("all");
                setAccessibleOnly(false);
              }}
              className="rounded-full"
            >
              איפוס כל הסינונים
            </Button>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]"
            role="list"
          >
            {filteredPlaces.map((place, i) => (
              <article
                key={place.id}
                data-index={i}
                className="group bg-card text-card-foreground border border-border rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col hover:-translate-y-[3px]"
              >
                {/* Photo Cell (16:10 aspect ratio) */}
                <div className="relative overflow-hidden bg-muted">
                  <AspectRatio ratio={16 / 10}>
                    <img
                      src={place.image.src}
                      data-wvc-srcset={place.image.srcset}
                      data-wvc-sizes={place.image.sizes}
                      alt={place.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </AspectRatio>

                  {/* Gold Deal Ribbon */}
                  {place.deal && (
                    <div className="absolute top-2.5 right-2.5 z-10">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-[11px] font-bold shadow-xs">
                        <Tag className="size-3" aria-hidden="true" />
                        <span>{place.deal}</span>
                      </div>
                    </div>
                  )}

                  {/* City Pill */}
                  <div className="absolute bottom-2.5 right-2.5 z-10">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-foreground/75 text-background text-[11px] font-medium backdrop-blur-xs">
                      <MapPin className="size-3" aria-hidden="true" />
                      {place.city}
                    </span>
                  </div>
                </div>

                {/* Photo Caption */}
                <div className="px-4 py-1.5 bg-muted/60 border-b border-border/80 text-[11px] text-muted-foreground truncate">
                  {place.caption}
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
                      onClick={() => setActiveCouponPlace(place)}
                      className="w-full text-xs font-medium rounded-full mt-1 bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
                    >
                      <Ticket className="size-3.5" aria-hidden="true" />
                      קבלת קופון
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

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
                <span className="font-mono text-xl sm:text-2xl font-bold tracking-wider text-foreground select-all">
                  {activeCouponPlace.code}
                </span>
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