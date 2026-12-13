"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  Search,
  MapPin,
  Sparkles,
  BookmarkPlus,
} from "lucide-react";

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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

  // Track scroll progress for step highlighting
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Calculate which step is in view
      const progress = Math.max(
        0,
        Math.min(1, (viewportHeight - rect.top) / (viewportHeight + rect.height))
      );

      setScrollProgress(progress);

      // Highlight steps based on scroll position
      stepsRef.current.forEach((step, idx) => {
        if (!step) return;

        const stepProgress = Math.max(0, Math.min(1, progress * 4 - idx));
        step.style.opacity = String(0.4 + stepProgress * 0.6);
        step.style.transform = `scale(${0.95 + stepProgress * 0.05})`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prefersReducedMotion]);

  const steps = [
    {
      number: "1",
      title: "חפש",
      subtitle: "בחר קטגוריה",
      description: "מסעדות כשרות, טיולי טבע, אטרקציות משפחה או בילויים לזוגות",
      icon: Search,
      color: "from-primary/20 to-primary/5",
    },
    {
      number: "2",
      title: "גלה",
      subtitle: "מקומות מאומתים",
      description: "כל המקומות בדוקים לנגישות, שבת, הלכה והעדפות קהילה",
      icon: MapPin,
      color: "from-secondary/20 to-secondary/5",
    },
    {
      number: "3",
      title: "חסוך",
      subtitle: "קופונים בלעדיים",
      description: "הצעות מיוחדות רק לחברי Tili — מתעדכנות בכל שבוע",
      icon: Sparkles,
      color: "from-accent/20 to-accent/5",
    },
    {
      number: "4",
      title: "שתף",
      subtitle: "המלץ וחסוך",
      description: "שתף המלצות שלך עם הקהילה וחסוך עוד על הביקור הבא",
      icon: BookmarkPlus,
      color: "from-primary/20 to-primary/5",
    },
  ];

  return (
    <section
      id="איך-זה-עובד"
      dir="rtl"
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-background via-background to-muted/30 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          background: `radial-gradient(circle at 20% 50%, hsl(157 49% 55%) 0%, transparent 50%), 
                       radial-gradient(circle at 80% 80%, hsl(45 85% 55%) 0%, transparent 50%)`,
        }}
      />

      <div className="mx-auto max-w-[1200px] relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-primary mb-4">
            איך זה עובד?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ארבעה שלבים קלים כדי למצוא את המקומות המושלמים ולחסוך על בילויים איכותיים
          </p>
        </div>

        {/* Timeline Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                ref={(el) => {
                  stepsRef.current[idx] = el;
                }}
                className="relative group"
                style={{
                  opacity: 0.4,
                  transform: "scale(0.95)",
                  transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
                }}
              >
                {/* Step card */}
                <div
                  className={`relative p-6 md:p-8 rounded-2xl border border-border/50 bg-gradient-to-br ${step.color} backdrop-blur-sm
                             hover:border-primary/50 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1`}
                >
                  {/* Step number badge */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary shadow-lg flex items-center justify-center">
                    <span className="text-sm font-bold text-white">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-white/50 group-hover:bg-white transition-colors">
                    <Icon className="w-8 h-8 text-primary" aria-hidden="true" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-primary mb-2">{step.title}</h3>
                  <p className="text-sm font-semibold text-muted-foreground mb-3">
                    {step.subtitle}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connecting line (between steps, hidden on mobile) */}
                {idx < steps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-1/2 -right-3 w-6 h-1 bg-gradient-to-r from-primary/40 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile timeline visualization */}
        <div className="lg:hidden mt-12">
          <div className="relative pl-8">
            {/* Vertical line */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary/50"
              aria-hidden="true"
            />

            {/* Mobile step markers */}
            {steps.map((step, idx) => (
              <div key={idx} className="mb-8 relative">
                {/* Dot on timeline */}
                <div
                  className="absolute -left-4.5 top-1 w-8 h-8 rounded-full bg-white border-2 border-primary shadow-md flex items-center justify-center text-xs font-bold text-primary"
                  aria-hidden="true"
                >
                  {step.number}
                </div>

                {/* Text content */}
                <h4 className="text-lg font-bold text-primary mb-1">{step.title}</h4>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 md:mt-24 text-center">
          <p className="text-muted-foreground mb-6">
            מוכנים להתחיל? בואו נמצא לכם מקומות מדהימים!
          </p>
          <a
            href="#ספריית-מקומות"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-primary/90 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all active:scale-95"
          >
            <MapPin className="w-5 h-5" aria-hidden="true" />
            גלו מקומות בסביבה
          </a>
        </div>
      </div>
    </section>
  );
}
