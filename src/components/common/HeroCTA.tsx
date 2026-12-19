import { ArrowDown } from "lucide-react";
import { useState } from "react";

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Glides the page to an element with a slow start and a soft landing (instant with reduced motion). */
function glideTo(el: HTMLElement, offset = 64) {
  const target = el.getBoundingClientRect().top + window.scrollY - offset;
  const reduce =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("a11y-reduce-motion");
  const focusTarget = () => {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  };
  if (reduce) {
    window.scrollTo(0, target);
    focusTarget();
    return;
  }
  const start = window.scrollY;
  const distance = target - start;
  const duration = Math.min(1400, Math.max(700, Math.abs(distance) * 0.45));
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / duration);
    window.scrollTo(0, start + distance * easeInOutCubic(p));
    if (p < 1) requestAnimationFrame(step);
    else focusTarget();
  };
  requestAnimationFrame(step);
}

/**
 * The hero's "התחילו כאן": the site's cream pill with a gold disc below it, arrow pointing down.
 * Pressing it glides the page down to `targetId`. Styles: .hero-cta in src/index.css.
 */
export function HeroCTA({ targetId, label }: { targetId: string; label: string }) {
  const [launching, setLaunching] = useState(false);
  return (
    <button
      type="button"
      className={`hero-cta${launching ? " is-launching" : ""}`}
      onClick={() => {
        const el = document.getElementById(targetId);
        if (!el) return;
        setLaunching(true);
        window.setTimeout(() => setLaunching(false), 700);
        glideTo(el);
      }}
    >
      <span className="hero-cta-label">{label}</span>
      <span className="hero-cta-dot" aria-hidden="true">
        <ArrowDown className="size-5" strokeWidth={2.5} />
      </span>
    </button>
  );
}
