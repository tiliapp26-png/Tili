"use client";

import { ArrowUpLeft, Sparkles } from "lucide-react";
import { useReveal } from "./useReveal";

export default function FinalCTA() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section
      id="תחילה"
      dir="rtl"
      aria-labelledby="final-cta-title"
      className="relative isolate overflow-hidden bg-[#1b2a1d] px-4 sm:px-6 py-28 md:py-40"
    >
      <img
        src="/images/generated/05-ashdod-dunes.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/45 to-black/75" />

      <div ref={ref} className="mx-auto max-w-[900px] text-center text-white">
        <p className="reveal mb-4 text-sm font-bold text-[#EBC98A]">500+ משפחות כבר יוצאות איתנו</p>
        <h2
          id="final-cta-title"
          className="reveal font-serif font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
        >
          מוכנים לטייל יחד?
        </h2>
        <p className="reveal mx-auto mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-white/90">
          הצטרפו ל-Tili היום והתחילו לגלות מקומות מדהימים, חסכו עם קופונים בלעדיים, וגלו כל שבוע מקומות חדשים לבלות בהם
        </p>

        <div className="reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#ספריית-מקומות"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-8 text-lg font-bold text-[#1A1A1A] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            התחילו עכשיו
            <ArrowUpLeft className="size-5 transition-transform motion-safe:group-hover:-translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
          <a
            href="#איך-זה-עובד"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 text-lg font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Sparkles className="size-5 text-[#EBC98A]" aria-hidden="true" />
            איך זה עובד
          </a>
        </div>

        <ul className="reveal mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/25 pt-8 text-sm font-semibold text-white/90">
          <li>500+ משפחות</li>
          <li aria-hidden="true" className="text-[#EBC98A]">·</li>
          <li>50+ מקומות מאומתים</li>
          <li aria-hidden="true" className="text-[#EBC98A]">·</li>
          <li>פרטי כשרות, שבת ונגישות</li>
        </ul>
      </div>
    </section>
  );
}
