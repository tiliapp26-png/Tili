import { useId, useState, type FormEvent } from "react";
import { ChevronDown, MapPin, Search, Shapes, Accessibility } from "lucide-react";
import { applyPlacesFilter, type PlaceCategory } from "../placesFilter";

const CITIES = [
  { value: "all", label: "כל הערים" },
  { value: "בית שמש", label: "בית שמש" },
  { value: "אשדוד", label: "אשדוד" },
  { value: "רחובות", label: "רחובות" },
];

const CATEGORIES: { value: PlaceCategory; label: string }[] = [
  { value: "all", label: "כל סוגי הבילוי" },
  { value: "restaurants", label: "מסעדות כשרות" },
  { value: "family", label: "ילדים ומשפחות" },
  { value: "adults", label: "מבוגרים וזוגות" },
  { value: "nature", label: "טיולי טבע" },
];

/**
 * Booking-style search pill for the hero (the "date selector" of the
 * reference build, adapted to Tili: city + kind of outing + accessibility).
 */
export default function HeroSearch() {
  const id = useId();
  const [city, setCity] = useState("all");
  const [category, setCategory] = useState<PlaceCategory>("all");
  const [accessible, setAccessible] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    applyPlacesFilter({ city, category, accessible });
  };

  const field =
    "group relative flex flex-1 min-w-0 items-center gap-3 px-5 py-3 md:py-2.5 rounded-2xl md:rounded-full transition-colors hover:bg-primary/[0.06] focus-within:bg-primary/[0.06]";
  const select =
    "w-full appearance-none bg-transparent pe-6 text-[15px] font-semibold text-foreground outline-none cursor-pointer focus-visible:underline decoration-secondary decoration-2 underline-offset-4";

  return (
    <form
      role="search"
      aria-label="חיפוש מקומות ובילויים"
      onSubmit={onSubmit}
      className="w-full max-w-3xl rounded-3xl md:rounded-full bg-[#FDFAF4]/95 backdrop-blur-md p-2 shadow-[0_20px_50px_rgba(10,20,12,0.35)] ring-1 ring-white/40"
    >
      <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-0">
        <div className={field}>
          <MapPin className="size-5 shrink-0 text-secondary" aria-hidden="true" />
          <div className="flex min-w-0 flex-1 flex-col">
            <label htmlFor={`${id}-city`} className="text-[11px] font-bold text-primary/70">
              עיר
            </label>
            <select id={`${id}-city`} value={city} onChange={(e) => setCity(e.target.value)} className={select}>
              {CITIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <ChevronDown className="pointer-events-none absolute left-4 size-4 text-primary/50" aria-hidden="true" />
        </div>

        <span aria-hidden="true" className="hidden md:block h-9 w-px bg-primary/15" />

        <div className={field}>
          <Shapes className="size-5 shrink-0 text-secondary" aria-hidden="true" />
          <div className="flex min-w-0 flex-1 flex-col">
            <label htmlFor={`${id}-cat`} className="text-[11px] font-bold text-primary/70">
              סוג בילוי
            </label>
            <select
              id={`${id}-cat`}
              value={category}
              onChange={(e) => setCategory(e.target.value as PlaceCategory)}
              className={select}
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <ChevronDown className="pointer-events-none absolute left-4 size-4 text-primary/50" aria-hidden="true" />
        </div>

        <span aria-hidden="true" className="hidden md:block h-9 w-px bg-primary/15" />

        <label
          htmlFor={`${id}-acc`}
          className="flex items-center gap-2.5 px-5 py-3 md:py-2.5 rounded-2xl md:rounded-full cursor-pointer hover:bg-primary/[0.06] transition-colors min-h-11"
        >
          <input
            id={`${id}-acc`}
            type="checkbox"
            checked={accessible}
            onChange={(e) => setAccessible(e.target.checked)}
            className="size-4 accent-[#2D4A2F] cursor-pointer"
          />
          <Accessibility className="size-4 text-primary" aria-hidden="true" />
          <span className="text-sm font-semibold text-foreground whitespace-nowrap">נגיש לעגלות</span>
        </label>

        <button
          type="submit"
          className="mt-1 md:mt-0 md:ms-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl md:rounded-full bg-primary px-7 text-base font-bold text-primary-foreground shadow-md transition-[transform,background-color] duration-200 hover:bg-[#24402a] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <Search className="size-5" aria-hidden="true" />
          חיפוש
        </button>
      </div>
    </form>
  );
}
