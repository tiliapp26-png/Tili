/**
 * Search helpers for the places directory: every locality in Israel, matching by dish or food style,
 * and distances for "near me". Location never leaves the browser.
 */
import LOCALITIES_JSON from "./localities.json";

/** All localities (cities, councils, villages) from the CBS list on data.gov.il, sorted in Hebrew. */
export const LOCALITIES = LOCALITIES_JSON as string[];

/** Quick food chips shown under the search box. */
export const FOOD_SUGGESTIONS = ["בשרי", "חלבי", "דגים", "פיצה", "פסטה", "המבורגר", "שווארמה", "קפה ומאפה", "ארוחת בוקר", "קינוחים"];

/** Lower-case, no niqqud, one kind of quote and dash, single spaces: so "בָּשָׂרִי" finds "בשרי". */
export function normalize(text: string) {
  return text
    .replace(/[֑-ׇ]/g, "")
    .replace(/[׳'`"״]/g, "")
    .replace(/[-–—־]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/** Typed text → a locality: exact match, else the only one that starts with it, else "all". */
export function resolveCity(text: string): string {
  const q = normalize(text);
  if (!q || q === "כל הערים") return "all";
  const exact = LOCALITIES.find((n) => normalize(n) === q);
  if (exact) return exact;
  const starts = LOCALITIES.filter((n) => normalize(n).startsWith(q));
  return starts.length === 1 ? starts[0] : "all";
}

/** Does a place match the words typed (each word must appear in its name, description, dishes or kashrut)? */
export function matchesQuery(place: { name: string; desc: string; foods?: string[]; kashrut?: string; city?: string }, query: string) {
  const words = normalize(query).split(" ").filter(Boolean);
  if (words.length === 0) return true;
  const hay = normalize([place.name, place.desc, place.kashrut ?? "", place.city ?? "", ...(place.foods ?? [])].join(" "));
  return words.every((w) => hay.includes(w) || (w.length > 3 && hay.includes(w.slice(0, -1))));
}

/** Great-circle distance in km. */
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export const formatKm = (km: number) => (km < 1 ? `${Math.round(km * 1000)} מ׳` : `${km < 10 ? km.toFixed(1) : Math.round(km)} ק״מ`);

export type Coords = { lat: number; lng: number };

/** Asks the browser for the user's position (only when they press the button). */
export function locateMe(): Promise<Coords> {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) return reject(new Error("unsupported"));
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
      (e) => reject(new Error(e.code === e.PERMISSION_DENIED ? "denied" : "unavailable")),
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 5 * 60 * 1000 },
    );
  });
}

export function locateErrorText(err: unknown) {
  const m = err instanceof Error ? err.message : "";
  if (m === "denied") return "לא קיבלנו הרשאת מיקום. אפשר לאשר אותה בהגדרות הדפדפן ולנסות שוב.";
  if (m === "unsupported") return "הדפדפן הזה לא תומך באיתור מיקום.";
  return "לא הצלחנו לאתר את המיקום. נסו שוב בעוד רגע.";
}
