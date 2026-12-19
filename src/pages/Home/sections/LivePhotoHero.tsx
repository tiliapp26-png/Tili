import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { HeroCTA } from "@/components/common/HeroCTA";

/**
 * "Live photos" hero: four scenes (restaurant, beach, nature, attraction) that cross-fade slowly.
 * Each scene breathes: a slow drift (Ken Burns) while it is on screen, and a soft band of light.
 * Desktop: the photo leans a few pixels away from the pointer, the text leans less (depth).
 * Scrolling out: the photo moves slower than the page, the text lifts away.
 * Auto-advance can be paused (WCAG 2.2.2) and stops off screen. Reduced motion: first scene, still.
 * Photos: /images/hero-live/<id>-wide-<w>.webp (16:9) and <id>-tall-<w>.webp (9:16, phones).
 */
type Scene = { id: string; label: string; wide: number[]; tall: number[] };
const SCENES: Scene[] = [
  { id: "restaurant", label: "מסעדות", wide: [1280, 1536], tall: [486] },
  { id: "beach", label: "חופים", wide: [1280, 1536], tall: [486] },
  { id: "nature", label: "טבע", wide: [1280, 1536], tall: [486] },
  { id: "attraction", label: "אטרקציות", wide: [1280, 1536], tall: [486] },
];
const SCENE_MS = 7000;
const src = (id: string, kind: "wide" | "tall", w: number) => `/images/hero-live/${id}-${kind}-${w}.webp`;
const srcSet = (id: string, kind: "wide" | "tall", ws: number[]) => ws.map((w) => `${src(id, kind, w)} ${w}w`).join(", ");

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

export default function LivePhotoHero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  // Scenes after the first load only once they're needed, so the first paint stays light.
  const [loaded, setLoaded] = useState<boolean[]>(() => SCENES.map((_, i) => i === 0));

  const go = useCallback((i: number) => {
    const n = (i + SCENES.length) % SCENES.length;
    setLoaded((l) => (l[n] && l[(n + 1) % SCENES.length] ? l : l.map((v, j) => v || j === n || j === (n + 1) % SCENES.length)));
    setActive(n);
  }, []);

  // Auto-advance.
  const running = !reduced && !paused && onScreen;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => go(active + 1), SCENE_MS);
    return () => window.clearTimeout(t);
  }, [running, active, go]);

  // Preload the second scene after the page has loaded.
  useEffect(() => {
    if (reduced) return;
    const warm = () => setLoaded((l) => l.map((v, j) => v || j === 1));
    if (document.readyState === "complete") warm();
    else window.addEventListener("load", warm, { once: true });
    return () => window.removeEventListener("load", warm);
  }, [reduced]);

  // Pointer + scroll depth.
  useEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    const text = textRef.current;
    if (!section || !photo || !text) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(section);
    if (reduced) return () => io.disconnect();

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let px = 0, py = 0, cx = 0, cy = 0, raf = 0;
    const frame = () => {
      raf = 0;
      cx += (px - cx) * 0.06;
      cy += (py - cy) * 0.06;
      const h = section.offsetHeight || 1;
      const s = Math.min(1, Math.max(0, window.scrollY / h));
      if (s >= 1 && cx === px && cy === py) return;
      photo.style.transform = `translate3d(${(-cx * 14).toFixed(2)}px, ${(s * h * 0.28 - cy * 10).toFixed(2)}px, 0)`;
      text.style.transform = `translate3d(${(-cx * 5).toFixed(2)}px, ${(-s * 60 - cy * 4).toFixed(2)}px, 0)`;
      text.style.opacity = (1 - Math.min(1, s * 1.6)).toFixed(3);
      if (Math.abs(px - cx) > 0.001 || Math.abs(py - cy) > 0.001) schedule();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onPointer = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth) * 2 - 1;
      py = (e.clientY / window.innerHeight) * 2 - 1;
      schedule();
    };
    if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", schedule);
    };
  }, [reduced]);

  const shown = reduced ? 0 : active;

  return (
    <section
      ref={sectionRef}
      id="hero-flight"
      aria-label="טילי — לאן יוצאים היום"
      className="live-hero relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#1b2a1d]"
      data-paused={!onScreen || undefined}
      data-reduced={reduced || undefined}
    >
      <div ref={photoRef} aria-hidden="true" className="absolute -inset-[4%] will-change-transform">
        {SCENES.map((s, i) =>
          loaded[i] || i === shown ? (
            <picture
              key={s.id}
              data-active={i === shown || undefined}
              className="live-hero-scene absolute inset-0 block"
            >
              <source media="(max-aspect-ratio: 4/5)" type="image/webp" srcSet={srcSet(s.id, "tall", s.tall)} sizes="108vw" />
              <img
                src={src(s.id, "wide", s.wide[s.wide.length - 1])}
                srcSet={srcSet(s.id, "wide", s.wide)}
                sizes="108vw"
                alt=""
                fetchPriority={i === 0 ? "high" : "low"}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </picture>
          ) : null,
        )}
        {!reduced && <div className="live-hero-light absolute inset-0" />}
      </div>

      {/* Scrims for text contrast */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/65" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 55% at 50% 58%, rgba(8,16,10,0.42), transparent 75%)" }}
      />

      <div
        ref={textRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-5 pt-20 text-center will-change-transform"
      >
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#FDFAF4] backdrop-blur-sm">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-secondary" />
          מדריך הבילויים והקופונים לכל המשפחה
        </p>
        <h1 className="font-serif font-black text-[#FDFAF4] text-[48px] leading-[1.05] sm:text-7xl lg:text-[96px] tracking-[-0.01em] text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
          לאן יוצאים היום?
          <span className="mt-3 block text-[0.42em] font-bold text-[#EBC98A]">מסעדות, טיולים ואטרקציות בכל הארץ</span>
        </h1>
        <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-white/90">
          מצאו מקום לבלות בו קרוב אליכם, עם קופונים שחוסכים ופרטים על כשרות, שבת ונגישות בכל מקום.
        </p>
        <div className="mt-10 flex w-full justify-center">
          <HeroCTA targetId="ספריית-מקומות" label="התחילו כאן" />
        </div>
      </div>

      {/* Scene picker + pause */}
      {!reduced && (
        <div className="absolute end-4 top-[84px] sm:end-auto sm:top-auto sm:bottom-5 sm:inset-x-0 flex items-center justify-center gap-2">
          <div role="group" aria-label="תמונות רקע" className="hidden sm:flex items-center gap-1 rounded-full bg-black/30 p-1 backdrop-blur-sm">
            {SCENES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => go(i)}
                aria-pressed={i === active}
                className="live-hero-dot relative min-h-9 overflow-hidden rounded-full px-3.5 text-xs font-semibold text-white/80 transition-colors hover:text-white aria-pressed:bg-white/15 aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {s.label}
                {i === active && running && (
                  <span key={active} aria-hidden="true" className="live-hero-progress absolute inset-x-3 bottom-1 h-0.5 origin-right rounded-full bg-secondary" />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"}
            className="flex size-11 items-center justify-center rounded-full bg-black/30 text-white/85 backdrop-blur-sm hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
        </div>
      )}
    </section>
  );
}
