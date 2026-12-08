"use client";

import React, { useMemo, useRef, useEffect, useState } from "react";
import { Compass, Sparkles, Utensils, Baby, Mountain, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";
import { VideoShowcase } from "@/components/ui/VideoShowcase";

export default function Hero() {
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [touchDelta, setTouchDelta] = useState(0);
  const touchStartRef = useRef(0);

  // Check for prefers-reduced-motion on mount
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Scroll event listener for scroll-linked animation (Hack #2: Screenshot Loop ready)
  // This animation ties video scale and fade to scroll progress (0 to 1 scale)
  useEffect(() => {
    if (prefersReducedMotion || !videoContainerRef.current) return;

    const handleScroll = () => {
      if (!videoContainerRef.current) return;

      const rect = videoContainerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress: 0 when section is at bottom of viewport, 1 when at top
      // This follows Hack #1 (Frontend Design Skill) for smooth, spring-easing motion
      const progress = Math.max(
        0,
        Math.min(1, (viewportHeight - rect.top) / (viewportHeight + rect.height))
      );

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prefersReducedMotion]);

  // Touch event handlers for subtle interaction
  const handleTouchStart = (e: React.TouchEvent) => {
    if (prefersReducedMotion) return;
    touchStartRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (prefersReducedMotion) return;
    const delta = e.touches[0].clientY - touchStartRef.current;
    // Limit touch delta to prevent jarring movements (-10 to +10px)
    setTouchDelta(Math.max(-10, Math.min(10, delta / 10)));
  };

  const handleTouchEnd = () => {
    if (prefersReducedMotion) return;
    setTouchDelta(0);
  };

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
      className="relative overflow-x-clip bg-background text-foreground pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-border/70"
    >
      {/* Soft organic blob shape in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-32 w-[520px] h-[520px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, hsl(157 49% 55%) 0%, transparent 70%)" }}
      />

      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* Text Stack: 6 Columns */}
          <div className="lg:col-span-6 flex flex-col justify-center z-10 animation-fade-in">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card shadow-2xs w-fit mb-5 animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-forwards animation-fade-in-staggered">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-secondary inline-block shrink-0 ring-2 ring-secondary/20"
              />
              <span className="text-xs sm:text-sm font-semibold text-primary tracking-wide">
                מדריך הפנאי והנופש לשומרי מסורת, דתיים וחרדים
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight leading-[1.18] text-balance mb-4 animate-in fade-in slide-in-from-bottom-3 duration-600 fill-mode-forwards animation-fade-in-staggered">
              <span className="text-foreground">נופשים, מבלים וחוסכים — </span>
              <span className="text-primary block mt-1">בערים שלכם ובכשרות למהדרין</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-prose mb-8 animate-in fade-in slide-in-from-bottom-3 duration-700 delay-100 fill-mode-forwards animation-fade-in-staggered">
              כל האטרקציות, מסלולי הטבע והמסעדות הכשרות בבית שמש, אשדוד ורחובות. עם קופונים בלעדיים למשפחה ובדיקת נגישות ושבת בכל מקום.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8 animate-in fade-in slide-in-from-bottom-3 duration-700 delay-200 fill-mode-forwards animation-fade-in-staggered">
              <Button
                onClick={() => {
                  const el = document.getElementById("ספריית-מקומות");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                size="lg"
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-7 h-12 text-base font-medium shadow-sm transition-transform active:scale-[0.98] animation-hover-lift"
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
                className="rounded-full border-border bg-card/80 hover:bg-card text-foreground px-6 h-12 text-base font-medium shadow-2xs hover:border-primary/40 transition-all active:scale-[0.98] animation-hover-lift"
              >
                <Sparkles className="size-4 ml-1.5 text-secondary" aria-hidden="true" />
                לקופוני השבוע
              </Button>
            </div>

            {/* Quick Category Selector Pills */}
            <div className="pt-4 border-t border-border/80 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-300 fill-mode-forwards animation-fade-in-staggered">
              <span className="block text-xs font-medium text-muted-foreground mb-2.5">
                חיפוש מהיר:
              </span>
              <div role="list" className="flex flex-wrap items-center gap-2">
                {quickCategories.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      data-index={i}
                      type="button"
                      onClick={() => handleCategoryClick(item.category)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground bg-card hover:text-primary rounded-full border border-border hover:border-primary shadow-2xs transition-all hover:-translate-y-0.5 animation-hover-lift"
                    >
                      <Icon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Video Slot: 6 Columns — responsive, clean, warm */}
          <div
            ref={videoContainerRef}
            className="lg:col-span-6 relative animation-fade-in"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{ touchAction: "pan-y" }}
          >
            {/* Offset decorative border frame */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-primary/20"
              style={{
                transform: !prefersReducedMotion
                  ? `translateY(${scrollProgress * -8 + touchDelta}px)`
                  : "none",
                transition: touchDelta === 0 ? "transform 0.3s ease-out" : "none",
              }}
            />
            <div
              className="relative rounded-3xl overflow-hidden border border-border/60 bg-muted shadow-lg group"
              style={{
                transform: !prefersReducedMotion
                  ? `scale(${1 + scrollProgress * 0.02}) translateY(${scrollProgress * -4 + touchDelta}px)`
                  : "none",
                transition: touchDelta === 0 ? "transform 0.3s ease-out" : "none",
              }}
            >
              {/* Responsive aspect ratio: 3:2 mobile, 4:3 tablet+ */}
              <div className="aspect-[3/2] sm:aspect-[4/3] w-full min-h-[70svh] lg:min-h-auto overflow-hidden">
                <VideoShowcase
                  mp4Src="/videos/hero-hiking.mp4"
                  webmSrc="/videos/hero-hiking.webm"
                  posterSrc="/images/topics/family-hiking-nature.webp"
                  alt="משפחה טיילת ביער בשעות הזהב — בילוי טבע איכותי למשפחה דתית"
                  muted
                  playsInline
                  autoPlay
                  loop
                  preload="metadata"
                  className="w-full h-full object-cover object-center"
                  animationClass="animation-ken-burns"
                />
              </div>

              {/* Soft gradient overlay for text readability */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, transparent 0%, rgba(0,0,0,0.08) 60%, rgba(0,0,0,0.12) 100%)",
                }}
              />

              {/* Floating info badge */}
              <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 bg-white/95 backdrop-blur-sm border border-border/50 rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-md flex items-center gap-2 sm:gap-2.5 pointer-events-none max-w-[90%] sm:max-w-none">
                <span className="size-2.5 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                <div className="text-right">
                  <p className="text-xs sm:text-sm font-semibold text-foreground leading-tight">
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