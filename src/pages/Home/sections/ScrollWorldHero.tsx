import { useEffect, useRef, useState } from "react";
import { ArrowDown, Compass, Sparkles } from "lucide-react";
import HeroSearch from "./HeroSearch";
import { applyPlacesFilter } from "../placesFilter";

/**
 * "Scroll World" hero: a drone fly-through from the olive groves of the Judean
 * hills westward to the sea at Ashdod, scrubbed by the scroll position
 * (canvas image sequence; two Flow clips joined on a matching frame).
 *  - Landscape screens use 1280x720 frames, portrait phones a sharp 9:16 crop.
 *  - Frames load progressively (sparse pass first), the poster paints instantly.
 *  - prefers-reduced-motion: no pinning, no scrubbing, a still full-screen hero.
 */
const FRAME_COUNT = 191;
const POSTER = "/images/generated/hero-olive-grove-poster.webp";
type FrameSet = "sm" | "lg" | "xl";
const framePath = (set: FrameSet, i: number) =>
  `/frames/hero/${set}/f_${String(i + 1).padStart(3, "0")}.webp`;

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
/** 0 → fade in over [a,b] → hold → fade out over [c,d] → 0 */
const windowed = (p: number, a: number, b: number, c: number, d: number) => {
  if (p <= a || p >= d) return 0;
  if (p < b) return (p - a) / (b - a);
  if (p <= c) return 1;
  return 1 - (p - c) / (d - c);
};

/** OS setting OR the site's own accessibility widget (html.a11y-reduce-motion). */
const isReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.classList.contains("a11y-reduce-motion");

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && isReduced());
  useEffect(() => {
    const sync = () => setReduced(isReduced());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", sync);
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    sync();
    return () => {
      mq.removeEventListener("change", sync);
      mo.disconnect();
    };
  }, []);
  return reduced;
}

export default function ScrollWorldHero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chapter1 = useRef<HTMLDivElement>(null);
  const chapter2 = useRef<HTMLDivElement>(null);
  const chapter3 = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!section || !canvas || !ctx) return;

    // Portrait phones get a sharp 9:16 crop; big or high-density screens get 1920px frames.
    const portrait = window.innerWidth < 768 && window.innerHeight > window.innerWidth;
    const physicalWidth = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
    const set: FrameSet = portrait ? "sm" : physicalWidth > 1500 ? "xl" : "lg";
    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    let target = 0; // where the scroll says we should be (fractional frame index)
    let pos = 0; // where the playhead actually is — eased toward target for smooth motion
    let drawnKey = "";
    let raf = 0;
    let disposed = false;

    const nearestLoaded = (i: number) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (frames[i - d]) return i - d;
        if (frames[i + d]) return i + d;
      }
      return -1;
    };

    const paint = (img: HTMLImageElement, alpha: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    /** Draws the playhead position, cross-fading the two neighbouring frames so motion
     *  between source frames is continuous instead of stepping. */
    const draw = (force = false) => {
      const lo = Math.floor(pos);
      const hi = Math.min(FRAME_COUNT - 1, lo + 1);
      const t = pos - lo;
      const a = frames[lo] ? lo : nearestLoaded(lo);
      if (a < 0) return;
      const b = frames[hi] && hi !== a ? hi : -1;
      const mix = b >= 0 ? Math.round(t * 16) / 16 : 0; // 1/16 steps: smooth, and lets us skip redundant paints
      const key = `${a}|${b}|${mix}|${canvas.width}`;
      if (!force && key === drawnKey) return;
      paint(frames[a]!, 1);
      if (b >= 0 && mix > 0) paint(frames[b]!, mix);
      ctx.globalAlpha = 1;
      drawnKey = key;
    };

    const fade = (el: HTMLElement | null, o: number, lift = 28) => {
      if (!el) return;
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - o) * lift).toFixed(1)}px, 0)`;
      el.style.visibility = o < 0.01 ? "hidden" : "visible";
    };

    const readTarget = () => {
      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      target = clamp(travel > 0 ? -rect.top / travel : 0) * (FRAME_COUNT - 1);
    };

    const update = () => {
      raf = 0;
      readTarget();
      // Ease the playhead toward the scroll position (critically damped feel). Mouse-wheel
      // jumps of 100px become a glide instead of a jump of several frames.
      const gap = target - pos;
      pos = Math.abs(gap) < 0.02 ? target : pos + gap * 0.16;
      draw();
      const p = pos / (FRAME_COUNT - 1);

      // Timing follows the footage: grove + family (0–0.2), open hills (0.3–0.68),
      // the sea comes into view from ~0.8.
      fade(chapter1.current, 1 - clamp((p - 0.09) / 0.09), -40);
      fade(chapter2.current, windowed(p, 0.3, 0.38, 0.6, 0.68));
      fade(chapter3.current, windowed(p, 0.82, 0.9, 1.5, 2));
      if (railRef.current) railRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      if (cueRef.current) cueRef.current.style.opacity = (1 - clamp(p / 0.06)).toFixed(3);
      if (pos !== target) schedule(); // keep gliding until we arrive
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw(true);
      schedule();
    };

    // Load order: frame 0, a sparse pass (every 8th) so scrubbing works early, then the rest.
    const order: number[] = [0];
    for (let i = 8; i < FRAME_COUNT; i += 8) order.push(i);
    order.push(FRAME_COUNT - 1);
    for (let i = 1; i < FRAME_COUNT; i++) if (!order.includes(i)) order.push(i);
    // The sparse pass (≈25 frames) is enough to scrub. The rest wait until the page itself
    // (cards, photos) has loaded, and are skipped on data-saver or slow connections, so the
    // fly-through never competes with the images people are looking at.
    const sparseCount = order.indexOf(FRAME_COUNT - 1) + 1;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const lightMode = !!conn && (conn.saveData === true || /(^|-)(2g|3g)$/.test(conn.effectiveType ?? ""));
    let limit = sparseCount;
    let next = 0;
    let inFlight = 0;
    const loadNext = () => {
      if (disposed || next >= limit) return;
      const i = order[next++];
      inFlight++;
      const img = new Image();
      img.decoding = "async";
      if (i !== 0) img.fetchPriority = "low";
      img.onload = () => {
        // Decode off the main thread before the frame is ever drawn: drawing an undecoded
        // image forces a synchronous decode mid-scroll, which is what caused the hitches.
        img
          .decode()
          .catch(() => undefined)
          .then(() => {
            inFlight--;
            if (disposed) return;
            frames[i] = img;
            schedule();
            loadNext();
          });
      };
      img.onerror = () => {
        inFlight--;
        loadNext();
      };
      img.src = framePath(set, i);
    };
    for (let k = 0; k < 4; k++) loadNext();

    // Full pass: after window load, when the browser is idle.
    let idleId = 0;
    const startFullPass = () => {
      if (disposed || lightMode) return;
      const go = () => {
        limit = order.length;
        for (let k = inFlight; k < 4; k++) loadNext();
      };
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(go, { timeout: 3000 });
      else idleId = setTimeout(go, 1500) as unknown as number;
    };
    if (document.readyState === "complete") startFullPass();
    else window.addEventListener("load", startFullPass, { once: true });

    readTarget();
    pos = target; // start where the page is (e.g. after a reload mid-hero), no glide
    resize();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("load", startFullPass);
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      window.clearTimeout(idleId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  const goPlaces = () => applyPlacesFilter({});
  const goCoupons = () => {
    const el = document.getElementById("קופונים-חמים");
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero-flight"
      aria-label="טילי — מדריך הפנאי הכשר"
      className={reduced ? "relative h-[100svh] min-h-[640px]" : "relative h-[380svh] md:h-[480svh]"}
    >
      <div className="sticky top-0 h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#1b2a1d]">
        {/* Poster paints immediately; the canvas covers it once frames arrive */}
        <img
          src={POSTER}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {!reduced && <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />}

        {/* Scrims for text contrast */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/70" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 55% at 50% 58%, rgba(8,16,10,0.45), transparent 75%)" }}
        />

        {/* Chapter 1 — headline + search */}
        <div
          ref={chapter1}
          className="absolute inset-0 flex flex-col items-center justify-center px-5 pt-20 text-center will-change-transform"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#FDFAF4] backdrop-blur-sm">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-secondary" />
            מדריך הפנאי לשומרי מסורת, דתיים וחרדים
          </p>
          <h1 className="font-serif font-black text-[#FDFAF4] text-[44px] leading-[1.05] sm:text-6xl lg:text-[88px] tracking-[-0.01em] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            נופשים, מבלים וחוסכים
            <span className="mt-2 block text-[0.55em] font-bold text-[#EBC98A]">בערים שלכם, בכשרות למהדרין</span>
          </h1>
          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-white/90">
            מסעדות, מסלולי טבע ואטרקציות בבית שמש, אשדוד ורחובות — כל מקום נבדק לכשרות, שבת ונגישות.
          </p>
          <div className="mt-8 w-full flex justify-center">
            <HeroSearch />
          </div>
        </div>

        {/* Chapter 2 — the cities */}
        {!reduced && (
          <div
            ref={chapter2}
            style={{ opacity: 0, visibility: "hidden" }}
            className="absolute inset-x-0 bottom-[14%] flex flex-col items-center px-6 text-center will-change-transform"
          >
            <p className="text-sm font-bold text-[#EBC98A]">בית שמש · אשדוד · רחובות</p>
            <p className="mt-3 font-serif font-bold text-[#FDFAF4] text-4xl sm:text-5xl lg:text-7xl leading-[1.1] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
              מהרי יהודה ועד חוף הים
            </p>
            <p className="mt-4 max-w-lg text-base sm:text-lg text-white/90">
              שבילים בין עצי זית, מעיינות, דיונות ופרדסים — עם כל מה שמשפחה שומרת מסורת צריכה לדעת לפני היציאה.
            </p>
          </div>
        )}

        {/* Chapter 3 — call to action */}
        {!reduced && (
          <div
            ref={chapter3}
            style={{ opacity: 0, visibility: "hidden" }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center will-change-transform"
          >
            <p className="font-serif font-black text-[#FDFAF4] text-5xl sm:text-6xl lg:text-8xl leading-[1.05] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
              היציאה הבאה שלכם
              <span className="block text-[#EBC98A]">מתחילה כאן</span>
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={goPlaces}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-secondary px-8 text-base font-bold text-[#1A1A1A] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Compass className="size-5" aria-hidden="true" />
                גלו מקומות בסביבה
              </button>
              <button
                type="button"
                onClick={goCoupons}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Sparkles className="size-5 text-[#EBC98A]" aria-hidden="true" />
                לקופוני השבוע
              </button>
            </div>
          </div>
        )}

        {!reduced && (
          <>
            {/* Flight progress rail */}
            <div aria-hidden="true" className="absolute left-5 md:left-8 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-white/25 sm:block">
              <div ref={railRef} className="h-full w-full origin-top bg-secondary" style={{ transform: "scaleY(0)" }} />
            </div>
            {/* Scroll cue */}
            <div
              ref={cueRef}
              aria-hidden="true"
              className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/85"
            >
              <span className="text-xs font-semibold">גללו כדי לטוס</span>
              <ArrowDown className="size-4 motion-safe:animate-bounce" />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
