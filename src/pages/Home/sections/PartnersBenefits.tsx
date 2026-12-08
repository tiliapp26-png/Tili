"use client";

import * as React from "react";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { ImageWithFallback, useImagePreloader } from "@/components/ui/ImageWithFallback";
import { BUSINESS_OWNER_IMAGE } from "@/lib/images/imageConfig";

interface BenefitItem {
  id: string;
  numeral: string;
  title: string;
  description: string;
}

const benefitsData: BenefitItem[] = [
  {
    id: "benefit-1",
    numeral: "01",
    title: "הגעה לקהל דתי איכותי וממוקד",
    description:
      "חשיפה ישירה לעשרות אלפי משפחות שומרות מצוות המחפשות בדיוק את רמת הכשרות והאווירה שלכם.",
  },
  {
    id: "benefit-2",
    numeral: "02",
    title: "תשלום מבוסס תוצאות וחשיפה ממוקדת",
    description:
      "המודל שלנו הוגן ושקוף לחלוטין: פרסום אפקטיבי שמביא לקוחות אמיתיים לבית העסק ללא עלויות סרק.",
  },
  {
    id: "benefit-3",
    numeral: "03",
    title: "יותר לקוחות בימי חול",
    description:
      "מלאו את השעות הרגועות של אמצע השבוע במבקרים, סדנאות ומשפחות באמצעות קופונים מותאמים.",
  },
];

export default function PartnersBenefits() {
  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLElement>({
    threshold: 0.15,
    once: true,
  });

  // Preload business owner image
  useImagePreloader([BUSINESS_OWNER_IMAGE.src]);

  return (
    <section
      id="שותפים-לדרך"
      data-nav="light"
      ref={sectionRef}
      dir="rtl"
      className="relative overflow-x-clip bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Right column: Merchant benefits presentation (7 columns on desktop) */}
          <div className="lg:col-span-7 animation-fade-in">
            {/* Header stack */}
            <div
              className="transition-all duration-500 ease-out"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(16px)",
              }}
            >
              <span className="mb-2 block text-xs font-semibold tracking-wide text-primary sm:text-sm">
                שותפים לדרך ולעשייה
              </span>

              <h2 className="font-serif text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                <span className="text-foreground">מחברים את העסק שלכם </span>
                <span className="text-muted-foreground font-normal">
                  למשפחות הנכונות
                </span>
              </h2>

              <p className="mt-4 max-w-prose text-base leading-relaxed text-muted-foreground sm:text-lg">
                הצטרפו למאות עסקים בבית שמש, אשדוד ורחובות שנהנים מחשיפה ממוקדת
                ואמינה לציבור שומר המסורת.
              </p>
            </div>

            {/* Three structured benefit rows */}
            <div
              role="list"
              className="mt-8 divide-y divide-border border-y border-border"
            >
              {benefitsData.map((item, index) => {
                const delayMs = 160 + index * 80;
                return (
                  <div
                    key={item.id}
                    data-index={index}
                    role="listitem"
                    className="group relative flex items-start gap-4 py-6 transition-colors duration-200 hover:bg-primary/[0.04] sm:gap-6 sm:p-6 animation-fade-in-staggered"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? "translateY(0)"
                        : "translateY(12px)",
                      transition: `opacity 450ms ease-out ${delayMs}ms, transform 450ms ease-out ${delayMs}ms, background-color 200ms ease`,
                    }}
                  >
                    {/* Bold numeral indicator */}
                    <span
                      aria-hidden="true"
                      className="font-serif text-2xl font-bold tracking-tight text-primary/70 tabular-nums transition-colors duration-200 group-hover:text-primary sm:text-3xl"
                    >
                      {item.numeral}
                    </span>

                    {/* Benefit content */}
                    <div className="flex-1">
                      <h3 className="font-serif text-lg font-semibold text-foreground transition-colors duration-200 group-hover:text-primary sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Left column: Framed documentary photograph (5 columns on desktop) */}
          <div
            className="lg:col-span-5 animation-fade-in"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(-12px)",
              transition: "opacity 600ms ease-out 250ms, transform 600ms ease-out 250ms",
            }}
          >
            <div className="relative mx-auto max-w-xs sm:max-w-sm lg:max-w-none">
              {/* Subtle hairline framing offset */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl border border-border sm:translate-x-4 sm:translate-y-4"
              />

              {/* Photo card */}
              <div className="relative z-10 aspect-[3/4] overflow-hidden rounded-2xl border border-border/60 bg-muted shadow-lg animation-hover-lift">
                <ImageWithFallback
                  src={BUSINESS_OWNER_IMAGE.src}
                  alt={BUSINESS_OWNER_IMAGE.alt}
                  className="h-full w-full"
                  objectFit="contain"
                  fallbackColor="primary"
                  sizes={BUSINESS_OWNER_IMAGE.sizes}
                  loading="lazy"
                  fetchPriority="low"
                  decoding="async"
                  width={800}
                  height={1067}
                  aspectRatio="3/4"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}