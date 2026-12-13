"use client";

import React, { useMemo, useRef, useEffect, useState } from "react";
import { Compass, Sparkles, Utensils, Baby, Mountain, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";
import { VideoShowcase } from "@/components/ui/VideoShowcase";

export default function Hero() {
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const rafIdRef = useRef<number | null>(null);
  const tiltStateRef = useRef({ x: 0, y: 0 });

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

  // Cinematic depth effect: parallax + scale on scroll, using RAF + CSS custom props
  // No setState per frame — updates CSS variables directly
  useEffect(() => {
    if (prefersReducedMotion || !heroSectionRef.current) {
      // Reset CSS vars if reduced motion is on
      if (heroSectionRef.current) {
        heroSectionRef.current.style.setProperty("--hero-progress", "0");
        heroSectionRef.current.style.setProperty("--hero-scale", "1");
        heroSectionRef.current.style.setProperty("--hero-tilt-x", "0");
        heroSectionRef.current.style.setProperty("--hero-tilt-y", "0");
      }
      return;
    }

    const handleScroll = () => {
      if (!heroSectionRef.current || !videoContainerRef.current) return;

      const rect = heroSectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Normalized progress: 0 when section exits top, 1 when section enters bottom
      const progress = Math.max(
        0,
        Math.min(1, (viewportHeight - rect.top) / (viewportHeight + rect.height))
      );

      // Use RAF to batch CSS updates (not state updates)
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }

      rafIdRef.current = requestAnimationFrame(() => {
        if (!heroSectionRef.current) return;

        // Update CSS custom properties directly (no React state batch)
        heroSectionRef.current.style.setProperty("--hero-progress", String(progress));
        
        // Parallax scale: 1.02 at top (exit), 1.09 at bottom (enter) + slight translate for no crop
        const scale = 1.02 + progress * 0.07;
        heroSectionRef.current.style.setProperty("--hero-scale", String(scale));
        
        // Soft y-translate to keep composition centered (no blank edges)
        const translateY = progress * -4;
        heroSectionRef.current.style.setProperty("--hero-translate-y", String(translateY));

        // Counter-tilt for text layer: fades in/out as you scroll
        const textOpacity = 1 - progress * 0.15; // Subtle fade as you scroll away
        heroSectionRef.current.style.setProperty("--hero-text-opacity", String(Math.max(0.85, textOpacity)));

        // Debug: Log progress to verify animation is working
        if (progress > 0 && progress % 0.1 === 0) {
          console.log("Hero scroll progress:", progress.toFixed(2), "scale:", scale.toFixed(3));
        }

        rafIdRef.current = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [prefersReducedMotion]);

  // Pointer tilt interaction (subtle 3D-like effect without actual 3D transform)
  // Only when hovering/touching Hero section, doesn't block scroll
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !heroSectionRef.current) return;

    const rect = heroSectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalize to -1..1 range
    const nx = (x / rect.width) * 2 - 1;
    const ny = (y / rect.height) * 2 - 1;

    // Subtle tilt: max ±3px offset on video layer, based on mouse position
    // This creates a parallax-like effect without true 3D transforms
    const tiltX = nx * 2; // -2 to +2
    const tiltY = ny * 2; // -2 to +2

    tiltStateRef.current = { x: tiltX, y: tiltY };

    heroSectionRef.current.style.setProperty("--hero-tilt-x", String(tiltX));
    heroSectionRef.current.style.setProperty("--hero-tilt-y", String(tiltY));
  };

  const handlePointerLeave = () => {
    if (!heroSectionRef.current) return;

    // Smooth easing back to center
    const easeTilt = () => {
      tiltStateRef.current.x *= 0.85;
      tiltStateRef.current.y *= 0.85;

      heroSectionRef.current?.style.setProperty("--hero-tilt-x", String(tiltStateRef.current.x));
      heroSectionRef.current?.style.setProperty("--hero-tilt-y", String(tiltStateRef.current.y));

      if (Math.abs(tiltStateRef.current.x) > 0.01 || Math.abs(tiltStateRef.current.y) > 0.01) {
        requestAnimationFrame(easeTilt);
      } else {
        tiltStateRef.current = { x: 0, y: 0 };
        heroSectionRef.current?.style.setProperty("--hero-tilt-x", "0");
        heroSectionRef.current?.style.setProperty("--hero-tilt-y", "0");
      }
    };

    requestAnimationFrame(easeTilt);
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
      ref={heroSectionRef}
      className="relative overflow-x-clip bg-background text-foreground pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-border/70"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--hero-progress": "0",
          "--hero-scale": "1",
          "--hero-translate-y": "0px",
          "--hero-tilt-x": "0",
          "--hero-tilt-y": "0",
          "--hero-text-opacity": "1",
        } as React.CSSProperties & Record<string, string>
      }
    >
      {/* LAYER 1 (Back): Soft organic blob — parallax base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-32 w-[520px] h-[520px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, hsl(157 49% 55%) 0%, transparent 70%)",
          transform: `translate3d(${-tiltStateRef.current.x}px, calc(-8px + var(--hero-translate-y, 0px) + ${-tiltStateRef.current.y}px), 0)`,
          transition: "transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      />

      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* LAYER 2 (Mid): Text stack with counter-tilt and fade */}
          <div
            className="lg:col-span-6 flex flex-col justify-center z-10 animation-fade-in"
            style={{
              transform: `translateX(calc(var(--hero-tilt-x, 0) * -0.5px)) translateY(calc(var(--hero-tilt-y, 0) * -0.5px))`,
              opacity: `var(--hero-text-opacity, 1)`,
              transition: "transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s ease-out",
            }}
          >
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

          {/* LAYER 3 (Front): Video container with parallax scale and tilt */}
          <div
            ref={videoContainerRef}
            className="lg:col-span-6 relative animation-fade-in"
            style={{ touchAction: "pan-y" }}
          >
            {/* Offset decorative border frame — parallax offset */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl border-2 border-primary/20 pointer-events-none"
              style={{
                transform: `translate3d(calc(3px + var(--hero-tilt-x, 0) * 0.3px), calc(3px + var(--hero-translate-y, 0px) + var(--hero-tilt-y, 0) * 0.3px), 0)`,
                transition: "transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                willChange: "transform",
              }}
            />

            {/* Main video container with parallax scale + translate + tilt */}
            <div
              className="relative rounded-3xl overflow-hidden border border-border/60 bg-muted shadow-lg group"
              style={{
                transform: `scale(var(--hero-scale, 1)) translate3d(calc(var(--hero-tilt-x, 0) * 0.6px), calc(var(--hero-translate-y, 0px) + var(--hero-tilt-y, 0) * 0.6px), 0)`,
                transition: "transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                willChange: "transform",
              }}
            >
              {/* Responsive aspect ratio: 3:2 mobile, 4:3 tablet+ */}
              <div className="aspect-[3/2] sm:aspect-[4/3] w-full overflow-hidden">
                <VideoShowcase
                  mp4Src="/videos/hero-olive-grove.mp4"
                  webmSrc="/videos/hero-olive-grove.webm"
                  posterSrc="/images/generated/hero-olive-grove-poster.webp"
                  alt="משפחה דתית צועדת בשביל בין עצי זית בהרי יהודה בשעת השקיעה, והמצלמה עולה אל נוף הגבעות"
                  muted={true}
                  playsInline={true}
                  autoPlay={true}
                  loop={true}
                  preload="metadata"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Soft gradient overlay for text readability — responsive opacity */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, transparent 0%, rgba(0,0,0,0.08) 60%, rgba(0,0,0,0.12) 100%)",
                  opacity: `calc(0.6 + var(--hero-progress, 0) * 0.4)`,
                  transition: "opacity 0.3s ease-out",
                }}
              />

              {/* Floating info badge — tilt responsive */}
              <div
                className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 bg-white/95 backdrop-blur-sm border border-border/50 rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-md flex items-center gap-2 sm:gap-2.5 pointer-events-none max-w-[90%] sm:max-w-none"
                style={{
                  transform: `translate3d(calc(var(--hero-tilt-x, 0) * -0.4px), calc(var(--hero-tilt-y, 0) * -0.4px), 0)`,
                  transition: "transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                }}
              >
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