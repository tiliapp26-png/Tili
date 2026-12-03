"use client";
import { Home, MapPin, Ticket, User } from "lucide-react";
import { useState } from "react";

export function MobileBottomNav() {
  const [active, setActive] = useState("home");

  const scrollTo = (id: string, key: string) => {
    setActive(key);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const items = [
    { key: "home", label: "ראשי", icon: Home, target: "top" },
    { key: "places", label: "מקומות", icon: MapPin, target: "ספריית-מקומות" },
    { key: "coupons", label: "קופונים", icon: Ticket, target: "קופונים-חמים" },
    { key: "profile", label: "פרופיל", icon: User, target: "הצטרפות-עסקים" },
  ];

  return (
    <nav
      dir="rtl"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card/95 backdrop-blur-md border-t border-border"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center justify-around py-2">
        {items.map(({ key, label, icon: Icon, target }) => (
          <button
            key={key}
            onClick={() => scrollTo(target, key)}
            className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-colors ${
              active === key
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className={`size-5 ${active === key ? "stroke-[2.5]" : "stroke-2"}`} />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
