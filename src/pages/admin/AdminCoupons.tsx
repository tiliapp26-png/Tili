/**
 * /admin → "קופונים": the owner chooses, per coupon, whether it is free for every signed-in user
 * or Pro-only, turns it on or off, and sets its code. Data: src/lib/data/couponsAdmin.ts.
 */
import { useEffect, useId, useMemo, useState } from "react";
import { Crown, Loader2, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { listAllPlaces, type PlaceRecord } from "@/lib/data/placesDb";
import { listCoupons, saveCoupon, SECTION_COUPON_NAMES, type CouponRecord } from "@/lib/data/couponsAdmin";
import { placeCouponId } from "@/lib/billing/freeCoupons";

type Row = { couponId: string; name: string; where: string; record: CouponRecord | null };
type Filter = "all" | "free" | "pro";

const inputClass =
  "w-full min-w-0 min-h-11 rounded-xl border border-input bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

export function CouponsManager() {
  const [coupons, setCoupons] = useState<CouponRecord[] | null>(null);
  const [places, setPlaces] = useState<PlaceRecord[]>([]);
  const [loadError, setLoadError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [notice, setNotice] = useState("");

  const load = () => {
    setLoadError("");
    Promise.all([listCoupons(), listAllPlaces().catch(() => [] as PlaceRecord[])])
      .then(([c, p]) => { setCoupons(c); setPlaces(p); })
      .catch((e: Error) => { setCoupons([]); setLoadError(e.message); });
  };
  useEffect(load, []);

  const rows = useMemo<Row[]>(() => {
    const byId = new Map((coupons ?? []).map((c) => [c.couponId, c]));
    const section: Row[] = Object.entries(SECTION_COUPON_NAMES).map(([id, name]) => ({
      couponId: id, name, where: "קופונים חמים", record: byId.get(id) ?? null,
    }));
    const placeRows: Row[] = places.map((p) => ({
      couponId: placeCouponId(p.id), name: p.name || "ללא שם", where: `ספריית המקומות · ${p.city}`,
      record: byId.get(placeCouponId(p.id)) ?? null,
    }));
    return [...section, ...placeRows];
  }, [coupons, places]);

  const counts = useMemo(() => {
    const withCode = rows.filter((r) => r.record?.active);
    return { free: withCode.filter((r) => !r.record!.proOnly).length, pro: withCode.filter((r) => r.record!.proOnly).length };
  }, [rows]);

  const visible = rows.filter((r) =>
    filter === "all" ? true : filter === "free" ? r.record && !r.record.proOnly : r.record?.proOnly,
  );

  const onSaved = (c: CouponRecord, name: string, what: string) => {
    setCoupons((list) => [...(list ?? []).filter((x) => x.couponId !== c.couponId), c]);
    setNotice(`"${name}": ${what}`);
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold">ניהול קופונים</h1>
        <p className="mt-1 text-muted-foreground">
          {coupons ? `${counts.free} קופונים חינם · ${counts.pro} קופונים ל־Pro` : "טוען…"}
        </p>
        <p className="mt-3 rounded-xl bg-muted/60 px-4 py-3 text-sm text-muted-foreground">
          קופון <b className="text-foreground">חינם</b> פתוח לכל מי שמחובר לאתר, גם בלי מנוי. קופון <b className="text-foreground">Pro</b> נפתח רק למנויים.
          השינוי מופיע באתר מיד.
        </p>
      </div>

      <p role="status" aria-live="polite" className={notice ? "mb-4 rounded-xl bg-primary/10 px-4 py-3 font-medium text-primary" : "sr-only"}>
        {notice}
      </p>

      <div role="radiogroup" aria-label="סינון קופונים" className="mb-5 inline-flex rounded-full bg-muted p-1">
        {([["all", "הכל"], ["free", "חינם"], ["pro", "Pro"]] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={filter === key}
            onClick={() => setFilter(key)}
            className={`min-h-10 rounded-full px-5 text-sm font-semibold transition ${filter === key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {loadError && (
        <div role="alert" className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-destructive">
          {loadError}{" "}
          <button type="button" onClick={load} className="font-semibold underline">נסו שוב</button>
        </div>
      )}

      {!coupons ? (
        <div className="space-y-3" role="status" aria-label="טוען קופונים">
          {[0, 1, 2].map((i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted/70" />)}
        </div>
      ) : visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
          אין קופונים בסינון הזה.
        </p>
      ) : (
        <ul className="space-y-3">
          {visible.map((r) => <CouponRow key={r.couponId} row={r} onSaved={onSaved} />)}
        </ul>
      )}
    </>
  );
}

function CouponRow({ row, onSaved }: { row: Row; onSaved: (c: CouponRecord, name: string, what: string) => void }) {
  const id = useId();
  const rec = row.record;
  const [code, setCode] = useState(rec?.code ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => setCode(rec?.code ?? ""), [rec?.code]);

  const save = async (next: CouponRecord, what: string) => {
    setBusy(true);
    setError("");
    try {
      await saveCoupon(next);
      onSaved({ ...next, code: next.code.trim() }, row.name, what);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const base: CouponRecord = rec ?? { couponId: row.couponId, code: "", proOnly: true, active: true };
  const codeChanged = code.trim() !== (rec?.code ?? "");

  return (
    <li className="rounded-2xl border border-border/70 bg-card p-4 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-lg font-bold">{row.name}</p>
          <p className="text-sm text-muted-foreground">{row.where}</p>
        </div>

        {rec ? (
          <div role="radiogroup" aria-label={`מי יכול לפתוח את ${row.name}`} className="inline-flex shrink-0 rounded-full bg-muted p-1">
            <button
              type="button" role="radio" aria-checked={!rec.proOnly} disabled={busy}
              onClick={() => rec.proOnly && save({ ...rec, proOnly: false }, "עכשיו חינם לכל המחוברים.")}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-bold transition ${!rec.proOnly ? "bg-[#2D4A2F] text-[#FDFAF4] shadow-sm" : "text-muted-foreground"}`}
            >
              <Ticket className="size-4" aria-hidden="true" /> חינם
            </button>
            <button
              type="button" role="radio" aria-checked={rec.proOnly} disabled={busy}
              onClick={() => !rec.proOnly && save({ ...rec, proOnly: true }, "עכשיו רק למנויי Pro.")}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-bold transition ${rec.proOnly ? "bg-gradient-to-b from-[#E2B866] to-[#C8963E] text-[#1A1A1A] shadow-sm" : "text-muted-foreground"}`}
            >
              <Crown className="size-4" aria-hidden="true" /> Pro
            </button>
          </div>
        ) : (
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">אין קופון עדיין</span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <div className="min-w-[12rem] flex-1">
          <label htmlFor={`${id}-code`} className="mb-1 block text-sm font-medium">קוד הקופון</label>
          <input
            id={`${id}-code`}
            dir="ltr"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="למשל TILI-PLAY-11"
            className={`${inputClass} text-left font-mono`}
          />
        </div>
        <Button
          type="button"
          className="min-h-11 rounded-full px-5"
          disabled={busy || !codeChanged || !code.trim()}
          onClick={() => save({ ...base, code }, rec ? "הקוד עודכן." : "נוסף קופון (Pro). אפשר להפוך אותו לחינם.")}
        >
          {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          {rec ? "שמירת קוד" : "הוספת קופון"}
        </Button>
        {rec && (
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              className="size-5 accent-[#2D4A2F]"
              checked={rec.active}
              disabled={busy}
              onChange={(e) => save({ ...rec, active: e.target.checked }, e.target.checked ? "הקופון פעיל." : "הקופון הושבת.")}
            />
            פעיל באתר
          </label>
        )}
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-medium text-destructive">{error}</p>}
    </li>
  );
}
