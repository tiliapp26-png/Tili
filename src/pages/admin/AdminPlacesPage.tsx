/**
 * /admin — the staff screen for businesses: add, edit, hide or delete a place,
 * upload its photo and set its prices. Only accounts in the "admins" table get in;
 * the database enforces the same rule (supabase/migrations/003_places_admin.sql).
 */
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ImagePlus, Loader2, Plus, Search, ShieldAlert, Trash2, X } from "lucide-react";
import { useAuth } from "@/lib/auth/authContext";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { TiliLogo } from "@/components/common/TiliLogo";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { LOCALITIES } from "@/lib/data/places-search";
import { CouponsManager } from "./AdminCoupons";
import {
  blankPlace,
  checkIsAdmin,
  deletePlace,
  listAllPlaces,
  savePlace,
  uploadPlaceImage,
  type PlaceCategory,
  type PlaceRecord,
} from "@/lib/data/placesDb";

const CATEGORIES: { value: PlaceCategory; label: string }[] = [
  { value: "restaurants", label: "מסעדות" },
  { value: "family", label: "ילדים ומשפחות" },
  { value: "adults", label: "מבוגרים וזוגות" },
  { value: "nature", label: "טיולי טבע" },
];
const categoryLabel = (c: PlaceCategory) => CATEGORIES.find((x) => x.value === c)?.label ?? c;

const inputClass =
  "w-full min-w-0 min-h-11 rounded-xl border border-input bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

export default function AdminPlacesPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "ניהול · Tili";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    return () => {
      document.title = prevTitle;
      robots.remove();
    };
  }, []);

  return (
    <AuthGuard>
      <AdminGate />
    </AuthGuard>
  );
}

function AdminGate() {
  const { user } = useAuth();
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    checkIsAdmin().then((ok) => alive && setAllowed(ok));
    return () => { alive = false; };
  }, [user?.id]);

  if (allowed === null) return <FullPageSpinner />;
  if (!allowed) {
    return (
      <Shell>
        <section className="rounded-3xl border border-border bg-card p-8 text-center shadow-sm">
          <ShieldAlert className="mx-auto mb-4 size-10 text-secondary" aria-hidden="true" />
          <h1 className="font-serif text-2xl font-bold">אין לך הרשאת ניהול</h1>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            החשבון {user?.email} מחובר, אבל הוא לא ברשימת המנהלים. אם זה החשבון שלך כבעל האתר, צריך להוסיף אותו לרשימה פעם אחת במסד הנתונים.
          </p>
        </section>
      </Shell>
    );
  }
  return <AdminHome />;
}

type AdminTab = "places" | "coupons";

/** Two areas: places and coupons. The tab is kept in the address (#coupons) so a reload stays put. */
function AdminHome() {
  const [tab, setTab] = useState<AdminTab>(() => (window.location.hash === "#coupons" ? "coupons" : "places"));
  const choose = (t: AdminTab) => {
    setTab(t);
    window.history.replaceState(null, "", t === "coupons" ? "#coupons" : window.location.pathname);
  };
  const tabs = (
    <div role="tablist" aria-label="אזורי ניהול" className="mb-6 grid grid-cols-2 rounded-full bg-muted p-1">
      {([["places", "עסקים"], ["coupons", "קופונים"]] as const).map(([key, label]) => (
        <button
          key={key}
          type="button"
          role="tab"
          aria-selected={tab === key}
          onClick={() => choose(key)}
          className={`min-h-11 rounded-full text-base font-semibold transition ${tab === key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
  if (tab === "coupons") {
    return (
      <Shell>
        {tabs}
        <CouponsManager />
      </Shell>
    );
  }
  return <PlacesManager tabs={tabs} />;
}

/* ------------------------------------------------------------------ list */

function PlacesManager({ tabs }: { tabs?: ReactNode }) {
  const [places, setPlaces] = useState<PlaceRecord[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState<PlaceRecord | null>(null);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  const load = () => {
    setLoadError("");
    listAllPlaces()
      .then(setPlaces)
      .catch((e: Error) => { setPlaces([]); setLoadError(e.message); });
  };
  useEffect(() => {
    load();
  }, []);

  const visible = useMemo(() => {
    const q = query.trim();
    if (!places) return [];
    return q ? places.filter((p) => p.name.includes(q) || p.city.includes(q)) : places;
  }, [places, query]);

  if (editing) {
    return (
      <PlaceEditor
        initial={editing}
        onClose={() => setEditing(null)}
        onSaved={(saved, wasNew) => {
          setPlaces((list) => {
            const rest = (list ?? []).filter((p) => p.id !== saved.id);
            return [...rest, saved].sort((a, b) => a.sortOrder - b.sortOrder);
          });
          setEditing(null);
          setNotice(wasNew ? `"${saved.name}" נוסף לאתר.` : `השינויים ב"${saved.name}" נשמרו.`);
        }}
        onDeleted={(id, name) => {
          setPlaces((list) => (list ?? []).filter((p) => p.id !== id));
          setEditing(null);
          setNotice(`"${name}" נמחק.`);
        }}
      />
    );
  }

  return (
    <Shell>
      {tabs}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold">ניהול עסקים</h1>
          <p className="mt-1 text-muted-foreground">
            {places ? `${places.length} עסקים · ${places.filter((p) => p.published).length} מוצגים באתר` : "טוען…"}
          </p>
        </div>
        <Button
          className="min-h-11 rounded-full px-5"
          onClick={() => {
            setNotice("");
            const next = Math.max(0, ...(places ?? []).map((p) => p.sortOrder)) + 10;
            setEditing({ ...blankPlace(), sortOrder: next });
          }}
        >
          <Plus className="ml-1 size-4" aria-hidden="true" /> הוספת עסק
        </Button>
      </div>

      <p role="status" aria-live="polite" className={notice ? "mb-4 rounded-xl bg-primary/10 px-4 py-3 font-medium text-primary" : "sr-only"}>
        {notice}
      </p>

      <div className="relative mb-5">
        <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <label htmlFor="admin-search" className="sr-only">חיפוש עסק</label>
        <input
          id="admin-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="חיפוש לפי שם או עיר"
          className={`${inputClass} pr-9`}
        />
      </div>

      {loadError && (
        <div role="alert" className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-destructive">
          {loadError}{" "}
          <button type="button" onClick={load} className="font-semibold underline">נסו שוב</button>
        </div>
      )}

      {!places ? (
        <div className="space-y-3" role="status" aria-label="טוען עסקים">
          {[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted/70" />)}
        </div>
      ) : visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
          {query ? `לא נמצא עסק בשם "${query}".` : "עוד אין עסקים. לחצו על \"הוספת עסק\" כדי להתחיל."}
        </p>
      ) : (
        <ul className="space-y-3">
          {visible.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => { setNotice(""); setEditing(p); }}
                className="flex w-full items-center gap-4 rounded-2xl border border-border/70 bg-card p-3 text-right shadow-xs transition hover:border-primary/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <span className="size-20 shrink-0 overflow-hidden rounded-xl bg-muted">
                  {p.image.src ? <img src={p.image.src} alt="" className="size-full object-cover" loading="lazy" /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-lg font-bold">{p.name || "ללא שם"}</span>
                  <span className="block truncate text-sm text-muted-foreground">
                    {p.city} · {categoryLabel(p.category)}
                    {p.priceLevel ? ` · ${"₪".repeat(p.priceLevel)}` : ""}
                  </span>
                </span>
                {p.published ? (
                  <span className="hidden shrink-0 items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary sm:inline-flex">
                    <Eye className="size-3.5" aria-hidden="true" /> מוצג
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    <EyeOff className="size-3.5" aria-hidden="true" /> מוסתר
                  </span>
                )}
                <ArrowLeft className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="sr-only">עריכה</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}

/* ------------------------------------------------------------------ editor */

function PlaceEditor({
  initial,
  onClose,
  onSaved,
  onDeleted,
}: {
  initial: PlaceRecord;
  onClose: () => void;
  onSaved: (p: PlaceRecord, wasNew: boolean) => void;
  onDeleted: (id: string, name: string) => void;
}) {
  const isNew = !initial.id;
  const [p, setP] = useState<PlaceRecord>(() => ({ ...initial, prices: initial.prices ?? [] }));
  const [foodsText, setFoodsText] = useState((initial.foods ?? []).join(", "));
  const [locationText, setLocationText] = useState(
    Number.isFinite(initial.lat) && Number.isFinite(initial.lng) ? `${initial.lat}, ${initial.lng}` : "",
  );
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const ids = useId();
  const dirty = useRef(false);

  const set = <K extends keyof PlaceRecord>(key: K, value: PlaceRecord[K]) => {
    dirty.current = true;
    setP((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const close = () => {
    if (dirty.current && !window.confirm("יש שינויים שלא נשמרו. לצאת בלי לשמור?")) return;
    onClose();
  };

  const onPickImage = async (file: File | undefined) => {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const url = await uploadPlaceImage(file);
      set("image", { ...p.image, src: url, srcset: url });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!p.name.trim()) return setError("צריך למלא שם לעסק.");
    if (!p.city.trim()) return setError("צריך למלא עיר.");
    let lat = NaN, lng = NaN;
    if (locationText.trim()) {
      const nums = locationText.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
      [lat, lng] = nums;
      if (nums.length < 2 || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
        return setError("המיקום לא נראה תקין. העתיקו מגוגל מפות שני מספרים, למשל 31.7516, 34.989");
      }
    }
    setSaving(true);
    try {
      const saved = await savePlace({
        ...p,
        lat,
        lng,
        foods: foodsText.split(/[,،\n]/).map((s) => s.trim()).filter(Boolean),
        image: { ...p.image, alt: p.image.alt.trim() || p.name.trim() },
      });
      dirty.current = false;
      onSaved(saved, isNew);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const doDelete = async () => {
    setConfirmDelete(false);
    setSaving(true);
    try {
      await deletePlace(p.id);
      onDeleted(p.id, p.name);
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  };

  const updatePrice = (i: number, key: "label" | "price", value: string) =>
    set("prices", (p.prices ?? []).map((x, j) => (j === i ? { ...x, [key]: value } : x)));

  return (
    <Shell>
      <button type="button" onClick={close} className="mb-4 inline-flex min-h-11 items-center gap-1 font-medium text-primary hover:underline">
        <ArrowRight className="size-4" aria-hidden="true" /> חזרה לרשימה
      </button>
      <h1 className="mb-6 font-serif text-3xl font-bold">{isNew ? "עסק חדש" : `עריכה: ${initial.name}`}</h1>

      <form onSubmit={submit} className="space-y-6" noValidate>
        <Section title="פרטי העסק">
          <Field label="שם העסק" required id={`${ids}-name`}>
            <input id={`${ids}-name`} className={inputClass} value={p.name} onChange={(e) => set("name", e.target.value)} required maxLength={120} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="סוג" id={`${ids}-cat`}>
              <select id={`${ids}-cat`} className={inputClass} value={p.category} onChange={(e) => set("category", e.target.value as PlaceCategory)}>
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </Field>
            <Field label="עיר או יישוב" required id={`${ids}-city`}>
              <input id={`${ids}-city`} className={inputClass} list={`${ids}-cities`} value={p.city} onChange={(e) => set("city", e.target.value)} required autoComplete="off" />
              <datalist id={`${ids}-cities`}>{LOCALITIES.map((n) => <option key={n} value={n} />)}</datalist>
            </Field>
          </div>
          <Field label="תיאור" id={`${ids}-desc`}>
            <textarea id={`${ids}-desc`} rows={4} className={inputClass} value={p.desc} onChange={(e) => set("desc", e.target.value)} />
          </Field>
          <Field label="סוגי אוכל ומילות חיפוש" hint="מופרדים בפסיקים, למשל: בשרי, פיצה, ארוחת בוקר" id={`${ids}-foods`}>
            <input id={`${ids}-foods`} className={inputClass} value={foodsText} onChange={(e) => { dirty.current = true; setFoodsText(e.target.value); }} />
          </Field>
        </Section>

        <Section title="תמונה">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-muted sm:w-64">
              {p.image.src ? (
                <img src={p.image.src} alt={p.image.alt || p.name} className="size-full object-cover" />
              ) : (
                <div className="flex size-full items-center justify-center text-sm text-muted-foreground">אין תמונה</div>
              )}
            </div>
            <div className="flex-1 space-y-3">
              <input ref={fileRef} id={`${ids}-file`} type="file" accept="image/*" className="sr-only" onChange={(e) => onPickImage(e.target.files?.[0])} />
              <Button type="button" variant="outline" className="min-h-11 rounded-full" disabled={uploading} onClick={() => fileRef.current?.click()}>
                {uploading ? <Loader2 className="ml-1 size-4 animate-spin" aria-hidden="true" /> : <ImagePlus className="ml-1 size-4" aria-hidden="true" />}
                {uploading ? "מעלה…" : p.image.src ? "החלפת תמונה" : "העלאת תמונה"}
              </Button>
              <p className="text-sm text-muted-foreground">אפשר לצלם או לבחור מהגלריה. התמונה מוקטנת אוטומטית.</p>
              <Field label="תיאור התמונה לקוראי מסך" hint="מה רואים בתמונה, למשל: חצר המסעדה עם שולחנות עץ" id={`${ids}-alt`}>
                <input id={`${ids}-alt`} className={inputClass} value={p.image.alt} onChange={(e) => set("image", { ...p.image, alt: e.target.value })} />
              </Field>
              <Field label="כיתוב לתמונה" id={`${ids}-caption`}>
                <input id={`${ids}-caption`} className={inputClass} value={p.caption} onChange={(e) => set("caption", e.target.value)} />
              </Field>
            </div>
          </div>
        </Section>

        <Section title="מחירים">
          <fieldset>
            <legend className="mb-2 font-medium">רמת מחיר</legend>
            <div className="flex flex-wrap gap-2">
              {([null, 1, 2, 3] as const).map((lvl) => {
                const active = (p.priceLevel ?? null) === lvl;
                return (
                  <label key={String(lvl)} className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 font-semibold transition ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/50"}`}>
                    <input type="radio" name={`${ids}-level`} className="sr-only" checked={active} onChange={() => set("priceLevel", lvl)} />
                    {lvl ? "₪".repeat(lvl) : "בלי"}
                    {lvl ? <span className="sr-only">{["זול", "בינוני", "יקר"][lvl - 1]}</span> : null}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <p className="mb-2 font-medium">מחירון</p>
            <p className="mb-3 text-sm text-muted-foreground">כניסה, מנות או חבילות. מוצג בחלון הפרטים של העסק.</p>
            <ul className="space-y-2">
              {(p.prices ?? []).map((x, i) => (
                <li key={i} className="grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-2 rounded-2xl bg-muted/40 p-2 sm:grid-cols-[minmax(0,1fr)_7rem_2.75rem] sm:bg-transparent sm:p-0">
                  <label className="sr-only" htmlFor={`${ids}-pl-${i}`}>שם הפריט {i + 1}</label>
                  <input id={`${ids}-pl-${i}`} className={`${inputClass} col-span-2 sm:col-span-1`} placeholder="למשל: כניסה למבוגר" value={x.label} onChange={(e) => updatePrice(i, "label", e.target.value)} />
                  <label className="sr-only" htmlFor={`${ids}-pp-${i}`}>מחיר {i + 1}</label>
                  <input id={`${ids}-pp-${i}`} className={inputClass} placeholder="45 ₪" value={x.price} onChange={(e) => updatePrice(i, "price", e.target.value)} />
                  <button type="button" onClick={() => set("prices", (p.prices ?? []).filter((_, j) => j !== i))} className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive" aria-label={`הסרת ${x.label || `שורה ${i + 1}`}`}>
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <Button type="button" variant="ghost" className="mt-2 min-h-11 rounded-full text-primary" onClick={() => set("prices", [...(p.prices ?? []), { label: "", price: "" }])}>
              <Plus className="ml-1 size-4" aria-hidden="true" /> הוספת מחיר
            </Button>
          </div>
        </Section>

        <Section title="כשרות, שבת ונגישות">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="כשרות" hint='למשל: כשר למהדרין (בד"ץ)' id={`${ids}-kashrut`}>
              <input id={`${ids}-kashrut`} className={inputClass} value={p.kashrut} onChange={(e) => set("kashrut", e.target.value)} />
            </Field>
            <Field label="שבת" hint="למשל: שומר שבת" id={`${ids}-shabbat`}>
              <input id={`${ids}-shabbat`} className={inputClass} value={p.shabbat} onChange={(e) => set("shabbat", e.target.value)} />
            </Field>
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-3">
            <input type="checkbox" className="size-5 accent-[var(--color-primary)]" checked={p.accessible} onChange={(e) => set("accessible", e.target.checked)} />
            <span className="font-medium">נגיש לכיסאות גלגלים ולעגלות</span>
          </label>
          <Field label="פירוט הנגישות" id={`${ids}-access`}>
            <input id={`${ids}-access`} className={inputClass} value={p.accessText} onChange={(e) => set("accessText", e.target.value)} />
          </Field>
        </Section>

        <Section title="הטבה ומיקום">
          <Field label="הטבה למנויי Pro" hint="למשל: 1+1 על המנות העיקריות" id={`${ids}-deal`}>
            <input id={`${ids}-deal`} className={inputClass} value={p.deal} onChange={(e) => set("deal", e.target.value)} />
          </Field>
          <Field label="מיקום במפה" hint='בגוגל מפות: לחיצה ימנית על המקום, ואז לחיצה על המספרים כדי להעתיק. משמש ל"קרוב אליי".' id={`${ids}-loc`}>
            <input id={`${ids}-loc`} dir="ltr" inputMode="decimal" className={`${inputClass} text-left`} placeholder="31.7516, 34.989" value={locationText} onChange={(e) => { dirty.current = true; setLocationText(e.target.value); }} />
          </Field>
        </Section>

        <Section title="הצגה באתר">
          <label className="flex min-h-11 cursor-pointer items-center gap-3">
            <input type="checkbox" className="size-5 accent-[var(--color-primary)]" checked={p.published} onChange={(e) => set("published", e.target.checked)} />
            <span className="font-medium">להציג את העסק באתר</span>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="סדר הופעה" hint="מספר קטן מופיע קודם" id={`${ids}-order`}>
              <input id={`${ids}-order`} type="number" inputMode="numeric" className={inputClass} value={p.sortOrder} onChange={(e) => set("sortOrder", Number(e.target.value) || 0)} />
            </Field>
            <Field label="דירוג התחלתי (0–5)" id={`${ids}-rating`}>
              <input id={`${ids}-rating`} type="number" min={0} max={5} step={0.5} inputMode="decimal" className={inputClass} value={p.initialRating} onChange={(e) => set("initialRating", Math.min(5, Math.max(0, Number(e.target.value) || 0)))} />
            </Field>
          </div>
        </Section>

        {error && <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 font-medium text-destructive">{error}</p>}

        <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-border bg-background/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
          <Button type="submit" className="min-h-11 rounded-full px-6" disabled={saving || uploading}>
            {saving && <Loader2 className="ml-1 size-4 animate-spin" aria-hidden="true" />}
            {isNew ? "הוספה לאתר" : "שמירת שינויים"}
          </Button>
          <Button type="button" variant="outline" className="min-h-11 rounded-full" onClick={close} disabled={saving}>ביטול</Button>
          {!isNew && (
            <Button type="button" variant="ghost" className="mr-auto min-h-11 rounded-full text-destructive hover:bg-destructive/10" onClick={() => setConfirmDelete(true)} disabled={saving}>
              <Trash2 className="ml-1 size-4" aria-hidden="true" /> מחיקה
            </Button>
          )}
        </div>
      </form>

      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>למחוק את "{p.name}"?</AlertDialogTitle>
            <AlertDialogDescription>
              העסק יימחק מהאתר ומהרשימה, ואי אפשר לשחזר אותו. אם רק רוצים להוריד אותו זמנית, עדיף לבטל את הסימון "להציג את העסק באתר".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel>ביטול</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={doDelete}>מחיקה</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Shell>
  );
}

/* ------------------------------------------------------------------ parts */

function Shell({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  return (
    <main className="min-h-screen bg-background px-4 pb-16 pt-6 text-foreground sm:px-6" dir="rtl">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex items-center justify-between gap-4">
          <TiliLogo />
          <Button variant="outline" className="min-h-11 rounded-full" onClick={() => navigate("/")}>
            לאתר <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
          </Button>
        </header>
        {children}
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4 rounded-3xl border border-border/70 bg-card p-5 shadow-xs sm:p-6">
      <h2 className="font-serif text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, hint, required, id, children }: { label: string; hint?: string; required?: boolean; id: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block font-medium">
        {label}
        {required && <span className="text-destructive" aria-hidden="true"> *</span>}
        {required && <span className="sr-only"> (חובה)</span>}
      </label>
      {children}
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
    </div>
  );
}

function FullPageSpinner() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-background" role="status">
      <span className="size-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary" aria-hidden="true" />
      <span className="sr-only">טוען…</span>
    </div>
  );
}
