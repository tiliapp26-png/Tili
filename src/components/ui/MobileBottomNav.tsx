import { Home, MapPin, Store, Ticket, UserRound, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/** iPhone-style tab bar (Apple HIG: 3 to 5 top-level sections, always visible, the selected tab filled).
 *  A floating "glass" capsule above the home indicator. Phones only, on every visitor page.
 *  Styles: .ios-tabbar / .ios-tab in src/index.css. */
type Tab = { key: string; label: string; icon: LucideIcon; target?: string; route?: string };

const TABS: Tab[] = [
  { key: "home", label: "ראשי", icon: Home, target: "top" },
  { key: "places", label: "מקומות", icon: MapPin, target: "ספריית-מקומות" },
  { key: "coupons", label: "קופונים", icon: Ticket, target: "קופונים-חמים" },
  { key: "business", label: "לעסקים", icon: Store, target: "הצטרפות-עסקים" },
  { key: "profile", label: "פרופיל", icon: UserRound, route: "/account" },
];

const HIDDEN_ON = ["/admin", "/login"];

function scrollToTarget(target: string) {
  if (target === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(target);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top, behavior: "smooth" });
}

/** Which home section is on screen, so the matching tab looks selected while scrolling. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const probe = window.innerHeight * 0.35;
      let current = "home";
      for (const t of TABS) {
        if (!t.target || t.target === "top") continue;
        const el = document.getElementById(t.target);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) current = t.key;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);
  return active;
}

export function MobileBottomNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";
  const scrolledActive = useActiveSection(onHome);
  const active = onHome ? scrolledActive : pathname.startsWith("/account") ? "profile" : "";

  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  const go = (tab: Tab) => {
    if (tab.route) {
      navigate(tab.route);
      return;
    }
    if (onHome) {
      scrollToTarget(tab.target!);
      return;
    }
    navigate("/");
    window.setTimeout(() => scrollToTarget(tab.target!), 350);
  };

  return (
    <nav aria-label="תפריט תחתון" dir="rtl" className="ios-tabbar md:hidden">
      <ul className="grid grid-cols-5">
        {TABS.map((tab) => {
          const selected = active === tab.key;
          return (
            <li key={tab.key}>
              <button
                type="button"
                onClick={() => go(tab)}
                aria-current={selected ? "page" : undefined}
                className={`ios-tab${selected ? " is-selected" : ""}`}
              >
                <span className="ios-tab-icon" aria-hidden="true">
                  <tab.icon
                    className="size-[22px]"
                    strokeWidth={selected ? 2.3 : 1.8}
                    fill={selected ? "currentColor" : "none"}
                    fillOpacity={selected ? 0.18 : 0}
                  />
                </span>
                <span className="ios-tab-label">{tab.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
