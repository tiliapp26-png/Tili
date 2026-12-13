/**
 * "השמורים שלי": rich cards (photo, city, deal), filter tabs, sort, remove with undo.
 * Items live on this device; signing in is suggested so they won't be lost.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Bookmark, BookmarkX, MapPin, TicketPercent, Undo2 } from "lucide-react";
import { Link } from "@/components/common/Link";
import { TiliLogo } from "@/components/common/TiliLogo";
import { useAuth } from "@/lib/auth/authContext";
import {
  getSavedItems, removeSavedItem, restoreSavedItem, subscribeToSavedItems, type SavedItem,
} from "@/lib/storage/savedItems";

type Tab = "all" | "place" | "coupon";
const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "הכל" },
  { key: "place", label: "מקומות" },
  { key: "coupon", label: "קופונים" },
];

function timeAgo(ts: number) {
  const days = Math.floor((Date.now() - ts) / 86_400_000);
  if (days <= 0) return "נשמר היום";
  if (days === 1) return "נשמר אתמול";
  if (days < 30) return `נשמר לפני ${days} ימים`;
  return `נשמר ב-${new Date(ts).toLocaleDateString("he-IL")}`;
}

export default function SavedItemsPage() {
  const { user, openLogin } = useAuth();
  const [items, setItems] = useState<SavedItem[]>(getSavedItems);
  const [tab, setTab] = useState<Tab>("all");
  const [undo, setUndo] = useState<SavedItem | null>(null);
  const undoTimer = useRef<number | undefined>(undefined);

  useEffect(() => subscribeToSavedItems(() => setItems(getSavedItems())), []);
  useEffect(() => () => window.clearTimeout(undoTimer.current), []);
  useEffect(() => { document.title = "השמורים שלי · Tili"; }, []);

  const counts = useMemo(() => ({
    all: items.length,
    place: items.filter((i) => i.type === "place").length,
    coupon: items.filter((i) => i.type === "coupon").length,
  }), [items]);

  const shown = useMemo(
    () => items.filter((i) => tab === "all" || i.type === tab).sort((a, b) => b.timestamp - a.timestamp),
    [items, tab],
  );

  const remove = (item: SavedItem) => {
    removeSavedItem(item.id);
    setUndo(item);
    window.clearTimeout(undoTimer.current);
    undoTimer.current = window.setTimeout(() => setUndo(null), 6000);
  };

  const openTarget = (item: SavedItem) => (item.type === "coupon" ? "/#קופונים-חמים" : "/#ספריית-מקומות");

  return (
    <main dir="rtl" className="min-h-[100dvh] bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <Link to="/" aria-label="Tili, דף הבית"><TiliLogo /></Link>
          <Link to="/" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground hover:text-primary">
            <ArrowRight className="size-4" aria-hidden="true" />חזרה לאתר
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 pb-24 pt-10">
        <h1 className="font-serif text-4xl font-bold">השמורים שלי</h1>
        <p className="mt-2 text-muted-foreground">מקומות וקופונים ששמרתם לבילוי הבא.</p>

        {!user && items.length > 0 && (
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#C8963E]/40 bg-[#C8963E]/8 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm">השמורים נשמרים כרגע רק במכשיר הזה. התחברו כדי לא לאבד אותם.</p>
            <button type="button" onClick={() => openLogin("save")} className="min-h-10 shrink-0 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">התחברות</button>
          </div>
        )}

        <div role="tablist" aria-label="סינון שמורים" className="mt-8 flex gap-2">
          {TABS.map((t) => (
            <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition ${tab === t.key ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/50"}`}>
              {t.label}
              <span className={`rounded-full px-1.5 text-xs ${tab === t.key ? "bg-white/20" : "bg-muted text-muted-foreground"}`}>{counts[t.key]}</span>
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <div className="mt-10 rounded-[28px] border border-dashed border-border bg-card px-6 py-16 text-center">
            <span className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/8 text-primary">
              <Bookmark className="size-7" aria-hidden="true" />
            </span>
            <h2 className="font-serif text-2xl font-bold">{tab === "coupon" ? "עוד אין קופונים שמורים" : tab === "place" ? "עוד אין מקומות שמורים" : "עוד לא שמרתם כלום"}</h2>
            <p className="mx-auto mt-2 max-w-sm text-muted-foreground">לחצו על סמל הסימנייה בכרטיס של מקום או קופון, והם יחכו לכם כאן.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/#ספריית-מקומות" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground"><MapPin className="size-4" aria-hidden="true" />לגילוי מקומות</Link>
              <Link to="/#קופונים-חמים" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border px-6 font-semibold hover:bg-muted"><TicketPercent className="size-4" aria-hidden="true" />לקופונים</Link>
            </div>
          </div>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((item) => (
              <li key={`${item.type}-${item.id}`} className="group relative overflow-hidden rounded-[22px] border border-border bg-card shadow-[0_2px_4px_rgba(45,74,47,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(45,74,47,0.15)]">
                <Link to={openTarget(item)} className="block focus-visible:outline-none">
                  <div className="relative aspect-[16/10] bg-muted">
                    {item.image ? (
                      <img src={item.image} alt="" loading="lazy" className="size-full object-cover" />
                    ) : (
                      <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#2D4A2F] to-[#4a6b4c] text-[#EBC98A]">
                        {item.type === "coupon" ? <TicketPercent className="size-10" aria-hidden="true" /> : <MapPin className="size-10" aria-hidden="true" />}
                      </div>
                    )}
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-[#2D4A2F] backdrop-blur">
                      {item.type === "coupon" ? <TicketPercent className="size-3.5" aria-hidden="true" /> : <MapPin className="size-3.5" aria-hidden="true" />}
                      {item.type === "coupon" ? "קופון" : "מקום"}
                    </span>
                  </div>
                  <div className="p-4 pb-5">
                    <h2 className="truncate font-serif text-xl font-bold group-hover:text-primary">{item.name}</h2>
                    {item.city && <p className="mt-0.5 text-sm text-muted-foreground">{item.city}</p>}
                    {item.subtitle && <p className="mt-2 line-clamp-2 text-sm font-medium text-[#8A6420] dark:text-[#EBC98A]">{item.subtitle}</p>}
                    <p className="mt-3 text-xs text-muted-foreground">{timeAgo(item.timestamp)}</p>
                  </div>
                </Link>
                <button type="button" onClick={() => remove(item)} aria-label={`הסרת ${item.name} מהשמורים`}
                  className="absolute left-3 top-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-[#2D4A2F] shadow backdrop-blur transition hover:bg-white hover:text-destructive">
                  <BookmarkX className="size-[18px]" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {undo && (
        <div role="status" className="fixed inset-x-4 bottom-6 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl bg-[#1A1A1A] px-5 py-3.5 text-sm text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          <span className="truncate"><b>{undo.name}</b> הוסר מהשמורים</span>
          <button type="button" onClick={() => { restoreSavedItem(undo); setUndo(null); }}
            className="inline-flex shrink-0 items-center gap-1.5 font-bold text-[#EBC98A] hover:underline">
            <Undo2 className="size-4" aria-hidden="true" />ביטול
          </button>
        </div>
      )}
    </main>
  );
}
