"use client";

import React, { useRef, useEffect, useState } from "react";
import { Star } from "lucide-react";

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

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

  // Staggered intersection observer for card animations
  useEffect(() => {
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(card);
      }
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, [prefersReducedMotion]);

  const testimonials = [
    {
      quote: "חיפשנו מקום שאנחנו יכולים להביא את הילדים בלי דאגות — Tili עזר לנו למצוא את המקומות המושלמים ביער",
      author: "שרה כהן",
      role: "אמא, בית שמש",
      avatar: "שכ",
      rating: 5,
      color: "from-primary/10 to-primary/5",
    },
    {
      quote: "הקופונים החסכו לנו הרבה כסף, והחברה היא מדהימה — משפחות שחוזרות שוב ושוב",
      author: "דוד ישראלי",
      role: "אבא, אשדוד",
      avatar: "די",
      rating: 5,
      color: "from-secondary/10 to-secondary/5",
    },
    {
      quote: "כל מקום בדוק לנגישות וקדושה — בדיוק מה שהצפנו. קהילה שמבינה את הצרכים שלנו",
      author: "רחל גולדברג",
      role: "אמא, רחובות",
      avatar: "רג",
      rating: 5,
      color: "from-accent/20 to-accent/5",
    },
    {
      quote: "הפלטפורמה עוזרת לנו להתחבר עם משפחות שדומות לנו — היחידות שמבינות את הערכים שלנו",
      author: "יעקב רוטמן",
      role: "אבא, בית שמש",
      avatar: "יר",
      rating: 5,
      color: "from-primary/10 to-primary/5",
    },
  ];

  return (
    <section
      id="המלצות"
      dir="rtl"
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-muted/30 via-background to-background overflow-hidden"
    >
      {/* Background decorative elements */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          background: `radial-gradient(circle at 30% 60%, hsl(157 49% 55%) 0%, transparent 50%), 
                       radial-gradient(circle at 70% 40%, hsl(45 85% 55%) 0%, transparent 50%)`,
        }}
      />

      <div className="mx-auto max-w-[1200px] relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-primary mb-4">
            מה אומרת הקהילה
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            סיפורים אמיתיים מהמשפחות שחיות בערכים שלנו
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className={`group relative p-6 md:p-8 rounded-2xl border border-border/50 bg-gradient-to-br ${testimonial.color} backdrop-blur-sm
                         hover:border-primary/50 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-default`}
            >
              {/* Quote mark decoration */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 w-12 h-12 text-secondary/30 opacity-30 text-5xl"
              >
                "
              </div>

              {/* Star rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-secondary text-secondary"
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-base md:text-lg text-foreground leading-relaxed mb-6 font-medium">
                "{testimonial.quote}"
              </p>

              {/* Author info */}
              <div className="flex items-center gap-4 pt-4 border-t border-border/40">
                {/* Avatar */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary shadow-md flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {testimonial.avatar}
                  </span>
                </div>

                {/* Author details */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-primary truncate">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 md:mt-24 text-center">
          <p className="text-muted-foreground mb-6">
            גם אתם חלק מהקהילה? שתפו את הסיפור שלכם
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-primary/90 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all active:scale-95"
          >
            שתף את הסיפור שלך
          </a>
        </div>
      </div>
    </section>
  );
}
