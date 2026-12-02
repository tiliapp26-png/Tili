"use client";

import React, { useMemo } from "react";
import { Compass, Sparkles, Utensils, Baby, Mountain, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";
import { ImageWithFallback, useImagePreloader } from "@/components/ui/ImageWithFallback";
import { HERO_BACKGROUND_IMAGE } from "@/lib/images/imageConfig";

export default function Hero() {
  // Preload hero image
  useImagePreloader([HERO_BACKGROUND_IMAGE.src]);

  const quickCategories = [
    { label: "מסעדות כשרות", icon: Utensils, category: "restaurants" },
    { label: "ילדים ומשפחות", icon: Baby, category: "family" },
    { label: "מבוגרים וזוגות", icon: Users, category: "adults" },
    { label: "טיולי טבע", icon: Mountain, category: "nature" },
  ];

  const handleCategoryClick = (category: string) => {
    // Store the selected category in sessionStorage for the PlacesDirectory to pick up
    sessionStorage.setItem("tili_selected_category", category);
    // Smooth scroll to directory
    const el = document.getElementById("ספריית-מקומות");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="אזור-פתיחה"
      data-nav="light"
      dir="rtl"
      className="relative overflow-x-clip bg-background text-foreground pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-border/70"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Text Stack: 6 Columns */}
          <div className="lg:col-span-6 flex flex-col justify-center z-10">
            {/* Chotam Mehadrin Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card shadow-2xs w-fit mb-5 animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-forwards">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-secondary inline-block shrink-0 ring-2 ring-secondary/20"
              />
              <span className="text-xs sm:text-sm font-semibold text-primary tracking-wide">
                מדריך הפנאי והנופש לשומרי מסורת, דתיים וחרדים
              </span>
            </div>

            {/* Headline at Display scale with two-tone treatment */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight leading-[1.18] text-balance mb-4 animate-in fade-in slide-in-from-bottom-3 duration-600 fill-mode-forwards">
              <span className="text-foreground">נופשים, מבלים וחוסכים — </span>
              <span className="text-primary block mt-1">בערים שלכם ובכשרות למהדרין</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-prose mb-8 animate-in fade-in slide-in-from-bottom-3 duration-700 delay-100 fill-mode-forwards">
              כל האטרקציות, מסלולי הטבע והמסעדות הכשרות בבית שמש, אשדוד ורחובות. עם קופונים בלעדיים למשפחה ובדיקת נגישות ושבת בכל מקום.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8 animate-in fade-in slide-in-from-bottom-3 duration-700 delay-200 fill-mode-forwards">
              <Button
                onClick={() => {
                  const el = document.getElementById("ספריית-מקומות");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                size="lg"
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-7 h-12 text-base font-medium shadow-sm transition-transform active:scale-[0.98]"
              >
                <Compass className="size-5 ml-1.5" aria-hidden="true" />
                גלו מקומות בסביבה
              </Button>

              <Button
                onClick={() => {
                  const el = document.getElementById("קופונים-חמים");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                variant="outline"
                size="lg"
                className="rounded-full border-border bg-card/80 hover:bg-card text-foreground px-6 h-12 text-base font-medium shadow-2xs hover:border-primary/40 transition-all active:scale-[0.98]"
              >
                <Sparkles className="size-4 ml-1.5 text-secondary" aria-hidden="true" />
                לקופוני השבוע
              </Button>
            </div>

            {/* Quick Category Selector Pills */}
            <div className="pt-4 border-t border-border/80 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-300 fill-mode-forwards">
              <span className="block text-xs font-medium text-muted-foreground mb-2.5">
                חיפוש מהיר:
              </span>
              <div
                role="list"
                className="flex flex-wrap items-center gap-2"
              >
                {quickCategories.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      data-index={i}
                      type="button"
                      onClick={() => handleCategoryClick(item.category)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground bg-card hover:text-primary rounded-full border border-border hover:border-primary shadow-2xs transition-all hover:-translate-y-0.5"
                    >
                      <Icon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Photo Slot: 6 Columns */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-border/80 bg-muted shadow-md group">
              <div className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/10] w-full overflow-hidden">
                <ImageWithFallback
                  src={HERO_BACKGROUND_IMAGE.src}
                  alt={HERO_BACKGROUND_IMAGE.alt}
                  className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  objectFit="cover"
                  fallbackColor="primary"
                  sizes={HERO_BACKGROUND_IMAGE.sizes}
                  // Performance: High priority for hero (above-fold)
                  priority={true}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  width={1920}
                  height={1080}
                  aspectRatio="16/9"
                />
              </div>

              {/* Verified Family Leisure Badge overlay */}
              <div className="absolute bottom-3.5 right-3.5 bg-card/95 backdrop-blur-xs border border-border/70 rounded-xl px-3.5 py-2 shadow-sm flex items-center gap-2.5 pointer-events-none">
                <span className="size-2 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                <div className="text-right">
                  <p className="text-xs font-semibold text-foreground leading-tight">
                    בילוי איכותי ומשתלם למשפחה הדתית
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
                    טיולים, מסעדות ואטרקציות לפי עיר
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}