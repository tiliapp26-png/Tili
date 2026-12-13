/**
 * Lightweight channel that lets any homepage section (hero search, experience
 * cards) set the filters of PlacesDirectory and scroll to it.
 */
export type PlaceCategory = "all" | "restaurants" | "family" | "adults" | "nature";

export interface PlacesFilterDetail {
  category?: PlaceCategory;
  city?: string; // "all" | "בית שמש" | "אשדוד" | "רחובות"
  accessible?: boolean;
}

export const PLACES_FILTER_EVENT = "tili:places-filter";
export const PLACES_SECTION_ID = "ספריית-מקומות";

export function applyPlacesFilter(detail: PlacesFilterDetail) {
  window.dispatchEvent(new CustomEvent<PlacesFilterDetail>(PLACES_FILTER_EVENT, { detail }));
  const el = document.getElementById(PLACES_SECTION_ID);
  if (!el) return;
  const reduce =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("a11y-reduce-motion");
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}
