"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section
      id="תחילה"
      dir="rtl"
      className="relative py-16 md:py-24 px-4 sm:px-6 bg-gradient-to-r from-primary via-primary/95 to-primary shadow-2xl overflow-hidden"
    >
      {/* Background pattern (subtle animation) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10"
        style={{
          background: `radial-gradient(circle at 20% 50%, rgba(200, 150, 62, 0.4) 0%, transparent 50%), 
                       radial-gradient(circle at 80% 50%, rgba(200, 150, 62, 0.4) 0%, transparent 50%)`,
        }}
      />

      <div className="mx-auto max-w-[1200px] relative z-10">
        <div className="text-center">
          {/* Main headline */}
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-4 drop-shadow-lg">
            מוכנים ללתור יחד?
          </h2>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
            הצטרפו ל-Tili היום והתחילו לגלות מקומות מדהימים, חסכו עם קופונים בלעדיים, והיו חלק מקהילה חמה של משפחות דומות
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Primary CTA */}
            <a
              href="#ספריית-מקומות"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all active:scale-95 group"
            >
              <span>התחילו עכשיו</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </a>

            {/* Secondary CTA */}
            <a
              href="#איך-זה-עובד"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/20 text-white font-bold text-lg border-2 border-white hover:bg-white/30 transition-all"
            >
              <Sparkles className="w-5 h-5" aria-hidden="true" />
              <span>למד עוד</span>
            </a>
          </div>

          {/* Trust indicator */}
          <div className="mt-10 pt-8 border-t border-white/30">
            <p className="text-sm text-white/80 mb-3">מהימנים על ידי משפחות רבות:</p>
            <div className="flex justify-center items-center gap-4 flex-wrap">
              <span className="bg-white/20 px-4 py-2 rounded-full text-white text-sm font-semibold">
                500+ משפחות
              </span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-white text-sm font-semibold">
                50+ מקומות מאומתים
              </span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-white text-sm font-semibold">
                קוד בחברה
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
