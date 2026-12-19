import { BookOpen, ChevronLeft, Copy, EllipsisVertical, Glasses, Lock, RotateCw, Share, SquarePlus, Star } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Drawn phone screens for the "add to home screen" guide (/app). Built from HTML, not
 * screenshots, so they stay sharp, in Hebrew, and match the real iPhone (Safari) and
 * Android (Chrome) screens step by step. The gold ring + tap dot marks what to press.
 * Styles: .phone-mock / .mock-tap in src/index.css.
 */

const ICON = "/brand/icon-192.png";

function Phone({ kind, children, label }: { kind: "ios" | "android"; children: ReactNode; label: string }) {
  return (
    <figure className={`phone-mock phone-${kind}`} role="img" aria-label={label}>
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          {kind === "ios" ? <span className="phone-island" /> : <span className="phone-cam" />}
          <span className="phone-bars"><i /><i /><i /></span>
        </div>
        {children}
      </div>
    </figure>
  );
}

/** A tap target: gold ring that pulses, with a soft finger dot. */
function Tap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`mock-tap ${className}`}>
      {children}
      <span className="mock-tap-ring" aria-hidden="true" />
    </span>
  );
}

/** A faded Tili page behind the browser chrome, so the scene reads as "you're on the site". */
function SitePage({ dim = false }: { dim?: boolean }) {
  return (
    <div className={`flex-1 overflow-hidden bg-[#FDFAF4] px-3 pt-3 ${dim ? "opacity-40" : ""}`}>
      <div className="flex items-center justify-between">
        <img src="/brand/tili-wordmark-240.webp" alt="" className="h-5" />
        <span className="h-4 w-10 rounded-full border border-[#2D4A2F]/25" />
      </div>
      <div className="mt-3 h-20 rounded-xl bg-[linear-gradient(160deg,#2D4A2F,#4d6b46_60%,#C8963E)]" />
      <div className="mt-2.5 h-2.5 w-3/4 rounded-full bg-[#2D4A2F]/80" />
      <div className="mt-1.5 h-2 w-1/2 rounded-full bg-[#2D4A2F]/25" />
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="h-14 rounded-lg bg-[#e9e2d2]" />
        <div className="h-14 rounded-lg bg-[#e9e2d2]" />
      </div>
    </div>
  );
}

/* ── iPhone · Safari ─────────────────────────────────────────────────────── */

function SafariBar({ tapShare = false }: { tapShare?: boolean }) {
  return (
    <div className="bg-[#f2f2f4]/95 px-3 pb-4 pt-2 shadow-[0_-1px_0_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-1.5 rounded-xl bg-white px-2.5 py-1.5 text-[10px] text-[#1a1a1a] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <Lock className="size-2.5 text-[#8a8a8e]" aria-hidden="true" />
        <span dir="ltr" className="flex-1 text-center font-medium">tiliapp.co.il</span>
        <RotateCw className="size-2.5 text-[#8a8a8e]" aria-hidden="true" />
      </div>
      <div className="mt-2 flex items-center justify-between px-1 text-[#0a84ff]" dir="ltr">
        <ChevronLeft className="size-4" aria-hidden="true" />
        <ChevronLeft className="size-4 rotate-180 opacity-35" aria-hidden="true" />
        {tapShare ? <Tap><Share className="size-4" aria-hidden="true" /></Tap> : <Share className="size-4" aria-hidden="true" />}
        <BookOpen className="size-4" aria-hidden="true" />
        <Copy className="size-4" aria-hidden="true" />
      </div>
    </div>
  );
}

export function IosOpenSafari() {
  return (
    <Phone kind="ios" label="אייפון עם האתר פתוח בספארי">
      <SitePage />
      <SafariBar />
    </Phone>
  );
}

export function IosTapShare() {
  return (
    <Phone kind="ios" label="סרגל ספארי התחתון, כפתור השיתוף מסומן">
      <SitePage />
      <SafariBar tapShare />
    </Phone>
  );
}

export function IosShareSheet() {
  const rows: [string, ReactNode, boolean?][] = [
    ["העתקה", <Copy className="size-3.5" aria-hidden="true" />],
    ["הוספה לרשימת קריאה", <Glasses className="size-3.5" aria-hidden="true" />],
    ["הוספה לסימניות", <BookOpen className="size-3.5" aria-hidden="true" />],
    ["הוספה למסך הבית", <SquarePlus className="size-3.5" aria-hidden="true" />, true],
  ];
  return (
    <Phone kind="ios" label="חלון השיתוף של האייפון, השורה הוספה למסך הבית מסומנת">
      <SitePage dim />
      <div className="absolute inset-x-0 bottom-0 top-[30%] rounded-t-2xl bg-[#f2f2f7] px-2.5 pt-2 shadow-[0_-10px_30px_rgba(0,0,0,0.18)]">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-[#c7c7cc]" />
        <div className="flex items-center gap-2 rounded-xl bg-white p-2">
          <img src={ICON} alt="" className="size-7 rounded-lg" />
          <div className="min-w-0 text-[10px] leading-tight">
            <div className="font-semibold text-[#1a1a1a]">Tili</div>
            <div dir="ltr" className="text-right text-[#8a8a8e]">tiliapp.co.il</div>
          </div>
        </div>
        <ul className="mt-2 overflow-hidden rounded-xl bg-white text-[10.5px] text-[#1a1a1a]">
          {rows.map(([t, icon, hit]) => (
            <li key={t} className="flex items-center justify-between border-b border-[#e5e5ea] px-2.5 py-[7px] last:border-0">
              {hit ? (
                <Tap className="-mx-1.5 flex w-[calc(100%+12px)] items-center justify-between rounded-lg px-1.5 font-semibold">
                  <span>{t}</span>{icon}
                </Tap>
              ) : (
                <><span>{t}</span><span className="text-[#3a3a3c]">{icon}</span></>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Phone>
  );
}

export function IosConfirmAdd() {
  return (
    <Phone kind="ios" label="חלון הוספה למסך הבית באייפון, הכפתור הוספה מסומן">
      <div className="flex-1 bg-[#f2f2f7] px-2.5 pt-1">
        <div className="flex items-center justify-between py-2 text-[11px]">
          <span className="text-[#0a84ff]">ביטול</span>
          <span className="font-semibold text-[#1a1a1a]">הוספה למסך הבית</span>
          <Tap><span className="font-semibold text-[#0a84ff]">הוספה</span></Tap>
        </div>
        <div className="mt-1 flex items-start gap-2.5 rounded-xl bg-white p-2.5">
          <img src={ICON} alt="" className="size-11 rounded-[11px] shadow-sm" />
          <div className="flex-1 text-[10.5px]">
            <div className="border-b border-[#e5e5ea] pb-1.5 font-medium text-[#1a1a1a]">Tili</div>
            <div dir="ltr" className="pt-1.5 text-right text-[#8a8a8e]">tiliapp.co.il</div>
          </div>
        </div>
        <p className="mt-2 px-1 text-[9px] leading-snug text-[#8a8a8e]">
          צלמית תתווסף למסך הבית שלך כדי שתוכל לגשת במהירות לאתר זה.
        </p>
      </div>
    </Phone>
  );
}

/* ── Android · Chrome ────────────────────────────────────────────────────── */

function ChromeBar({ tapMenu = false }: { tapMenu?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 bg-white px-2 py-1.5 shadow-[0_1px_0_rgba(0,0,0,0.08)]">
      <div className="flex flex-1 items-center gap-1.5 rounded-full bg-[#eef1f6] px-2.5 py-1.5 text-[10px] text-[#1a1a1a]">
        <Lock className="size-2.5 text-[#5f6368]" aria-hidden="true" />
        <span dir="ltr" className="flex-1 text-right">tiliapp.co.il</span>
      </div>
      <span className="grid size-4 place-items-center rounded border border-[#5f6368] text-[8px] text-[#5f6368]">2</span>
      {tapMenu ? (
        <Tap><EllipsisVertical className="size-4 text-[#3c4043]" aria-hidden="true" /></Tap>
      ) : (
        <EllipsisVertical className="size-4 text-[#3c4043]" aria-hidden="true" />
      )}
    </div>
  );
}

export function AndroidOpenChrome() {
  return (
    <Phone kind="android" label="טלפון אנדרואיד עם האתר פתוח בכרום">
      <ChromeBar />
      <SitePage />
    </Phone>
  );
}

export function AndroidTapMenu() {
  return (
    <Phone kind="android" label="סרגל כרום העליון, כפתור שלוש הנקודות מסומן">
      <ChromeBar tapMenu />
      <SitePage />
    </Phone>
  );
}

export function AndroidMenu() {
  const items = ["כרטיסייה חדשה", "היסטוריה", "הורדות", "סימניות", "הוספה למסך הבית", "שיתוף…", "הגדרות"];
  return (
    <Phone kind="android" label="תפריט כרום, השורה הוספה למסך הבית מסומנת">
      <ChromeBar />
      <SitePage dim />
      <div className="absolute end-1.5 top-[38px] w-[72%] rounded-lg bg-white py-1 text-[10.5px] text-[#202124] shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
        <div className="flex items-center justify-between border-b border-[#eee] px-2.5 pb-1.5 pt-1 text-[#5f6368]" dir="ltr">
          <ChevronLeft className="size-3" aria-hidden="true" />
          <Star className="size-3" aria-hidden="true" />
          <RotateCw className="size-3" aria-hidden="true" />
        </div>
        {items.map((t) =>
          t === "הוספה למסך הבית" ? (
            <Tap key={t} className="mx-1 flex rounded-md px-1.5 py-[6px] font-semibold">{t}</Tap>
          ) : (
            <div key={t} className="px-2.5 py-[6px]">{t}</div>
          ),
        )}
      </div>
    </Phone>
  );
}

export function AndroidConfirmInstall() {
  return (
    <Phone kind="android" label="חלון התקנת אפליקציה באנדרואיד, הכפתור התקנה מסומן">
      <ChromeBar />
      <SitePage dim />
      <div className="absolute inset-x-3 top-[34%] rounded-2xl bg-white p-3 shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
        <div className="text-[12px] font-semibold text-[#202124]">התקנת האפליקציה</div>
        <div className="mt-2.5 flex items-center gap-2">
          <img src={ICON} alt="" className="size-8 rounded-full" />
          <div className="text-[10.5px] leading-tight">
            <div className="font-medium text-[#202124]">Tili</div>
            <div dir="ltr" className="text-right text-[#5f6368]">tiliapp.co.il</div>
          </div>
        </div>
        <div className="mt-3 flex justify-end gap-3 text-[10.5px] font-semibold text-[#1a73e8]">
          <span className="py-1">ביטול</span>
          <Tap><span className="block rounded-full px-2 py-1">התקנה</span></Tap>
        </div>
      </div>
    </Phone>
  );
}

/* ── The result: Tili on the home screen ─────────────────────────────────── */

export function HomeScreenDone({ kind }: { kind: "ios" | "android" }) {
  const others = ["#7cc0f5", "#f5b14c", "#6fd38d", "#f07a7a", "#a98cf0", "#5ec5c5", "#f2d16b", "#9aa5b1", "#e58fc4", "#7c9cf5", "#b7d36f"];
  return (
    <Phone kind={kind} label="מסך הבית של הטלפון עם הסמל של Tili">
      <div className="relative flex-1 bg-[radial-gradient(120%_80%_at_30%_10%,#5d7f5a,#2D4A2F_55%,#1f3321)] px-3 pt-4">
        <div className="grid grid-cols-4 gap-x-2 gap-y-3">
          {others.map((c, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className="size-9 rounded-[10px] opacity-90" style={{ background: c }} />
              <span className="h-1 w-6 rounded-full bg-white/40" />
            </div>
          ))}
          <div className="flex flex-col items-center gap-1">
            <Tap className={kind === "ios" ? "rounded-[10px]" : "rounded-full"}>
              <img src={ICON} alt="" className={`size-9 ${kind === "ios" ? "rounded-[10px]" : "rounded-full"} shadow-md`} />
            </Tap>
            <span className="text-[8.5px] font-medium text-white">Tili</span>
          </div>
        </div>
        <div className="absolute inset-x-3 bottom-3 flex justify-around rounded-2xl bg-white/20 py-2 backdrop-blur">
          {["#6fd38d", "#7cc0f5", "#f5b14c", "#f07a7a"].map((c) => (
            <span key={c} className="size-8 rounded-[9px]" style={{ background: c }} />
          ))}
        </div>
      </div>
    </Phone>
  );
}

