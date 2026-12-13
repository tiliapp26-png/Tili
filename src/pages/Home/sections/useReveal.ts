import { useEffect, useRef } from "react";

/**
 * Adds `reveal-ready` to the container (so `.reveal` children start hidden only
 * when JS runs), then `is-visible` once it scrolls into view. Styles live in
 * index.css; reduced motion shows everything at once.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y-reduce-motion") ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }
    el.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
