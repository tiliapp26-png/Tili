"use client";

import React, { useState, useId } from "react";
import { 
  MapPin, 
  Heart, 
  Star, 
  Accessibility, 
  Camera, 
  UtensilsCrossed, 
  Check, 
  SlidersHorizontal 
} from "lucide-react";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { useRevealOnScroll } from "../../../hooks/useRevealOnScroll";

interface PlaceItem {
  id: string;
  title: string;
  city: string;
  category: string;
  description: string;
  accessibilityStatus: string;
  accessible: boolean;
  image: {
    src: string;
    alt: string;
  };
  rating: number;
}

const PLACES_DATA: PlaceItem[] = [
  {
    id: "place-1",
    title: "מסעדה לדוגמה א'",
    city: "בית שמש",
    category: "מסעדות כשרות",
    description: "מסעדת בשרים כשרה למהדרין עם אווירה משפחתית חמה, אזור ישיבה פנימי מרווח ותפריט עשיר.",
    accessibilityStatus: "נגישות: זמינה",
    accessible: true,
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1864763/img/photo-of-the-interior-of-a-bright-spacio-c5236e.png",
      alt: "אולם ישיבה מרווח ומואר במסעדת בשרים כשרה"
    },
    rating: 5
  },
  {
    id: "place-2",
    title: "מסעדה לדוגמה ב'",
    city: "אשדוד",
    category: "מסעדות כשרות",
    description: "מסעדת דגים מול הים ליד המרינה, עם מרפסת פתוחה לבריזה ותפריט דגים טרי יומי.",
    accessibilityStatus: "נגישות: זמינה",
    accessible: true,
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1864763/img/photo-of-an-empty-outdoor-restaurant-ter-20c53a.png",
      alt: "מרפסת ישיבה מול המרינה והים"
    },
    rating: 5
  },
  {
    id: "place-3",
    title: "מסעדה לדוגמה ג'",
    city: "רחובות",
    category: "מסעדות כשרות",
    description: "מסעדה חלבית נעימה במרכז העיר המציעה ארוחות בוקר מפנקות ועסקיות צהריים מגוונות.",
    accessibilityStatus: "נגישות: חלקית / לא ידוע",
    accessible: false,
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1864763/img/photo-of-the-interior-of-a-bakery-cafe-w-5bc3ed.png",
      alt: "אולם ישיבה מואר ושולחנות ערוכים במסעדה חלבית"
    },
    rating: 4
  },
  {
    id: "place-4",
    title: "פארק אתגרים לילדים",
    city: "בית שמש",
    category: "אטרקציות לילדים",
    description: "מתחם פעילות חיצוני הכולל מתקני עץ מוצלים, מסלולי חבלים מותאמים ומרחבי דשא לפיקניק.",
    accessibilityStatus: "נגישות: זמינה",
    accessible: true,
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1864763/img/photo-of-a-children-s-outdoor-playground-efcfe0.png",
      alt: "מתקני משחק לילדים בפארק מוצל"
    },
    rating: 5
  },
  {
    id: "place-5",
    title: "שמורת נחל ומעיין",
    city: "אשדוד",
    category: "טיולים בטבע",
    description: "שביל הליכה מישורי ומונגש לאורך המים עם פינות תצפית על עופות מים וצמחיית נחלים עשירה.",
    accessibilityStatus: "נגישות: זמינה",
    accessible: true,
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1864763/img/photo-of-a-calm-stream-with-a-footpath-a-c17173.png",
      alt: "שביל הליכה לצד נחל וצמחייה ירוקה"
    },
    rating: 5
  },
  {
    id: "place-6",
    title: "מרכז מבקרים ותרבות",
    city: "רחובות",
    category: "אטרקציות למבוגרים",
    description: "סיורים מודרכים במתחם היסטורי משוחזר, תערוכות מתחלפות וסדנאות יצירה לזוגות ומשפחות.",
    accessibilityStatus: "נגישות: חלקית / לא ידוע",
    accessible: false,
    image: {
      src: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1864763/img/photo-of-the-exterior-of-an-old-jerusale-9923fb.png",
      alt: "מבנה אבן עתיק של מרכז מבקרים ותרבות"
    },
    rating: 4
  }
];

export default function PlaceListings() {
  const [selectedCity, setSelectedCity] = useState<string>("הכל");
  const [selectedCategory, setSelectedCategory] = useState<string>("הכל");
  const [onlyAccessible, setOnlyAccessible] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});
  const [photoMessage, setPhotoMessage] = useState<string | null>(null);
  const [menuMessage, setMenuMessage] = useState<string | null>(null);

  const cityFilterId = useId();
  const categoryFilterId = useId();
  const accessibleCheckboxId = useId();

  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLElement>({
    threshold: 0.1,
    once: true
  });

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleRate = (id: string, star: number) => {
    setUserRatings((prev) => ({
      ...prev,
      [id]: star
    }));
  };

  const handleActionToast = (type: "photo" | "menu", placeTitle: string) => {
    if (type === "photo") {
      setPhotoMessage(`טופס הוספת תמונה עבור "${placeTitle}" נפתח בהצלחה.`);
      setTimeout(() => setPhotoMessage(null), 3500);
    } else {
      setMenuMessage(`בקשת עדכון תפריט עבור "${placeTitle}" נשלחה לבדיקה.`);
      setTimeout(() => setMenuMessage(null), 3500);
    }
  };

  const filteredPlaces = PLACES_DATA.filter((place) => {
    const matchesCity = selectedCity === "הכל" || place.city === selectedCity;
    const matchesCategory =
      selectedCategory === "הכל" || place.category === selectedCategory;
    const matchesAccessibility = !onlyAccessible || place.accessible;
    return matchesCity && matchesCategory && matchesAccessibility;
  });

  const cities = ["הכל", "בית שמש", "אשדוד", "רחובות"];
  const categories = [
    "הכל",
    "מסעדות כשרות",
    "אטרקציות לילדים",
    "אטרקציות למבוגרים",
    "טיולים בטבע"
  ];

  return (
    <section
      id="place-listings"
      ref={sectionRef}
      data-nav="light"
      dir="rtl"
      className="relative bg-muted/60 text-foreground py-16 md:py-20 lg:py-24 border-y border-border overflow-x-clip"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        {/* Intro Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 md:mb-10">
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight leading-tight text-foreground">
              רשימת המקומות
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground font-sans max-w-2xl">
              מקומות נבחרים המותאמים להעדפות שלכם, עם פירוט נגישות מלא
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-left text-sm font-medium text-muted-foreground flex items-center lg:justify-end gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-card border border-border text-foreground font-semibold">
              נמצאו {filteredPlaces.length} מקומות
            </span>
          </div>
        </div>

        {/* Dynamic In-Section Filters Console */}
        <div className="bg-card border border-border rounded-xl p-4 sm:p-6 mb-10 shadow-xs">
          <div className="flex items-center gap-2 mb-4 text-primary font-semibold text-sm">
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            <span>סינון מהיר של הרשימה</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-center">
            {/* City Selector */}
            <div className="lg:col-span-4">
              <label
                htmlFor={cityFilterId}
                className="block text-xs font-semibold text-muted-foreground mb-1.5"
              >
                עיר
              </label>
              <select
                id={cityFilterId}
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-background border border-border text-foreground rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city === "הכל" ? "כל הערים" : city}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Selector */}
            <div className="lg:col-span-4">
              <label
                htmlFor={categoryFilterId}
                className="block text-xs font-semibold text-muted-foreground mb-1.5"
              >
                קטגוריה
              </label>
              <select
                id={categoryFilterId}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-background border border-border text-foreground rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-primary transition-colors"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "הכל" ? "כל הקטגוריות" : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Accessibility Checkbox Switch */}
            <div className="lg:col-span-4 flex items-center pt-2 sm:pt-6">
              <label
                htmlFor={accessibleCheckboxId}
                className="relative flex items-center gap-3 cursor-pointer select-none group"
              >
                <input
                  id={accessibleCheckboxId}
                  type="checkbox"
                  checked={onlyAccessible}
                  onChange={(e) => setOnlyAccessible(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-5 h-5 rounded border border-border bg-background peer-checked:bg-primary peer-checked:border-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring flex items-center justify-center transition-colors">
                  {onlyAccessible && (
                    <Check className="size-3.5 text-primary-foreground stroke-[3]" aria-hidden="true" />
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  <Accessibility className="size-4 text-primary" aria-hidden="true" />
                  <span>מקומות מונגשים בלבד</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Status notification live region */}
        {(photoMessage || menuMessage) && (
          <div
            role="status"
            className="mb-6 p-4 rounded-lg bg-card border border-primary/40 text-sm text-foreground flex items-center gap-2 shadow-sm animate-in fade-in"
          >
            <Check className="size-4 text-primary" aria-hidden="true" />
            <span>{photoMessage || menuMessage}</span>
          </div>
        )}

        {/* Places Card Grid */}
        {filteredPlaces.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-12 text-center my-6">
            <p className="text-lg font-medium text-foreground">
              לא נמצאו מקומות התואמים לסינון שנבחר.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              נסו לאפס את הבחירה בעיר, בקטגוריה או בסינון הנגישות.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-6"
              onClick={() => {
                setSelectedCity("הכל");
                setSelectedCategory("הכל");
                setOnlyAccessible(false);
              }}
            >
              הצג את כל המקומות
            </Button>
          </div>
        ) : (
          <div
            role="list"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {filteredPlaces.map((place, index) => {
              const isFav = !!favorites[place.id];
              const currentRating = userRatings[place.id] || place.rating;

              return (
                <div
                  key={place.id}
                  role="listitem"
                  data-index={index}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(8px)",
                    transition: `opacity 400ms ease ${index * 60}ms, transform 400ms ease ${index * 60}ms`
                  }}
                  className="h-full"
                >
                  <Card className="h-full overflow-hidden bg-card border border-border rounded-xl shadow-xs hover:shadow-md transition-all duration-200 group flex flex-col justify-between">
                    <div>
                      {/* Image Frame with Aspect Ratio */}
                      <div className="relative aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden bg-muted">
                        <img
                          src={place.image.src}
                          alt={place.image.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                        {/* Overlay Badges */}
                        <div className="absolute top-3 right-3 flex flex-wrap gap-1.5 items-center z-10">
                          <Badge
                            variant="secondary"
                            className="bg-background/95 backdrop-blur-xs text-foreground font-medium text-xs px-2.5 py-1 border border-border/80 shadow-xs flex items-center gap-1"
                          >
                            <MapPin className="size-3 text-primary shrink-0" aria-hidden="true" />
                            <span>{place.city}</span>
                          </Badge>
                          <Badge
                            variant="secondary"
                            className="bg-background/95 backdrop-blur-xs text-foreground font-medium text-xs px-2.5 py-1 border border-border/80 shadow-xs"
                          >
                            {place.category}
                          </Badge>
                        </div>

                        {/* Save Favorite Quick Action */}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleFavorite(place.id)}
                          aria-label={isFav ? "הסר ממועדפים" : "שמור למועדפים"}
                          className="absolute top-3 left-3 size-9 rounded-full bg-background/90 backdrop-blur-xs text-foreground hover:bg-background hover:text-destructive border border-border/70 shadow-xs z-10"
                        >
                          <Heart
                            className={`size-4 ${isFav ? "fill-destructive text-destructive" : ""}`}
                            aria-hidden="true"
                          />
                        </Button>
                      </div>

                      {/* Card Content */}
                      <CardContent className="p-5 sm:p-6 flex flex-col gap-3">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-xl font-bold font-sans text-foreground leading-snug">
                            {place.title}
                          </h3>
                        </div>

                        {/* Accessibility Status indicator */}
                        <div className="flex items-center">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md ${
                              place.accessible
                                ? "bg-primary/10 text-primary border border-primary/20"
                                : "bg-muted text-muted-foreground border border-border"
                            }`}
                          >
                            <Accessibility className="size-3.5" aria-hidden="true" />
                            <span>{place.accessibilityStatus}</span>
                          </span>
                        </div>

                        {/* Short Description */}
                        <p className="text-sm text-muted-foreground font-sans leading-relaxed mt-1">
                          {place.description}
                        </p>
                      </CardContent>
                    </div>

                    {/* Card Actions & Utility Row */}
                    <div className="p-5 sm:p-6 pt-0 border-t border-border mt-auto flex flex-col gap-3.5">
                      {/* Rating Component */}
                      <div className="flex items-center justify-between pt-3">
                        <span className="text-xs font-medium text-muted-foreground">
                          דירוג המקום:
                        </span>
                        <div
                          className="flex items-center gap-1"
                          role="group"
                          aria-label={`דירוג עבור ${place.title}`}
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Button
                              key={star}
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRate(place.id, star)}
                              aria-label={`דרג ${star} כוכבים עבור ${place.title}`}
                              className="size-7 p-1 rounded hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-primary transition-colors cursor-pointer"
                            >
                              <Star
                                className={`size-4 ${
                                  star <= currentRating
                                    ? "fill-primary text-primary"
                                    : "text-border"
                                }`}
                                aria-hidden="true"
                              />
                            </Button>
                          ))}
                        </div>
                      </div>

                      {/* Utilities: Save button, photo link, menu link */}
                      <div className="grid grid-cols-3 gap-2 pt-1 border-t border-border/70 text-xs">
                        <Button
                          variant={isFav ? "default" : "secondary"}
                          size="sm"
                          onClick={() => toggleFavorite(place.id)}
                          className="w-full text-xs h-8 px-2"
                        >
                          <Heart
                            className={`size-3.5 ${isFav ? "fill-primary-foreground" : ""}`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{isFav ? "נשמר" : "שמור"}</span>
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleActionToast("photo", place.title)}
                          className="w-full text-xs h-8 px-2"
                        >
                          <Camera className="size-3.5 text-muted-foreground" aria-hidden="true" />
                          <span className="truncate">הוסף תמונה</span>
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleActionToast("menu", place.title)}
                          className="w-full text-xs h-8 px-2"
                        >
                          <UtensilsCrossed className="size-3.5 text-muted-foreground" aria-hidden="true" />
                          <span className="truncate">עדכן תפריט</span>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}