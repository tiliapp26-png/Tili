/**
 * Address and visibility hooks of the admin kit. Every page lives at a real
 * address under /admin; filters, sort, page and picks live in the query string,
 * which survives reloads and can be shared. Links between pages are react-router
 * `<Link to="/admin/...">`, drawn only when `useCanOpen()` allows the page.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useManage } from "../context";

/** Query-string values; empty ones are dropped. */
export type Params = Record<string, string | number | undefined | null>;

/** Adds a query string to an address: `withQuery("/admin/bookings", { status: "today" })`. Empty values are dropped. */
export function withQuery(to: string, params?: Params): string {
  const search = new URLSearchParams();
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v === undefined || v === null || v === "") continue;
      search.set(k, String(v));
    }
  }
  const q = search.toString();
  return to + (q ? "?" + q : "");
}

/** Patches the query string, keeping the address: `setSearch({ page: 2 })`. Empty values remove a key. */
export function useSetSearch(): (patch: Params, replace?: boolean) => void {
  const [, setParams] = useSearchParams();
  return useCallback(
    (patch: Params, replace = true) =>
      setParams(
        (current) => {
          const next = new URLSearchParams(current);
          for (const [k, v] of Object.entries(patch)) {
            if (v === undefined || v === null || v === "") next.delete(k);
            else next.set(k, String(v));
          }
          return next;
        },
        { replace },
      ),
    [setParams],
  );
}

/** Moves to a dashboard address after an action: `go("/admin/bookings/12")`, `go("/admin/clients", { new: 1 })`. */
export function useGo(): (to: string, params?: Params, opts?: { replace?: boolean }) => void {
  const navigate = useNavigate();
  return useCallback(
    (to: string, params?: Params, opts: { replace?: boolean } = {}) => navigate(withQuery(to, params), opts),
    [navigate],
  );
}

/** Reads one query parameter as a string, with a default. */
export function param(search: URLSearchParams, key: string, fallback = ""): string {
  const v = search.get(key);
  return v === null || v === "" ? fallback : v;
}

/** Reads one query parameter as a positive integer, with a default. */
export function intParam(search: URLSearchParams, key: string, fallback = 0): number {
  const v = Number(search.get(key));
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

/** The current time, updated every minute: for the "now" line of a time grid (UX rule CA1). */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

/**
 * Scrolls a time grid's own box once, when it first has the current time, so
 * the "now" line is in view (UX rule CA1). `offset` is that line's distance in
 * px from the box's start (null when today is not shown); `axis` "y" for a day
 * or week grid, "x" for a timeline.
 */
export function useScrollToNow(ref: RefObject<HTMLElement | null>, offset: number | null, axis: "x" | "y" = "y"): void {
  const done = useRef(false);
  useEffect(() => {
    const box = ref.current;
    if (done.current || !box || offset === null) return;
    done.current = true;
    const room = axis === "y" ? box.clientHeight : box.clientWidth;
    const to = Math.max(0, offset - room / 3);
    if (axis === "y") box.scrollTop = to;
    else box.scrollLeft = to;
  }, [ref, offset, axis]);
}

/**
 * The admin area's own width in px (the frame's `main`), for logic that must
 * switch with it, such as a phone view chosen in code (UX rule L1). Styles use
 * container variants (`@min-[600px]:`) instead.
 */
export function useAdminWidth(): number {
  const measure = () => {
    if (typeof document === "undefined") return 1280;
    return document.querySelector<HTMLElement>('[data-wvc-admin="main"]')?.clientWidth ?? window.innerWidth;
  };
  const [width, setWidth] = useState(measure);
  useEffect(() => {
    const main = document.querySelector<HTMLElement>('[data-wvc-admin="main"]');
    if (!main || typeof ResizeObserver === "undefined") {
      const onResize = () => setWidth(window.innerWidth);
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }
    const observer = new ResizeObserver((entries) => setWidth(Math.round(entries[0].contentRect.width)));
    observer.observe(main);
    return () => observer.disconnect();
  }, []);
  return width;
}

/** The kinds of page parts a business can switch off. */
export type OptionKind = "columns" | "filters" | "fields" | "sections";

/** Whether this person may open a page, by its path pattern (`canOpen("/bookings/:id")`): link only to pages they can open. */
export function useCanOpen(): (path: string) => boolean {
  const pages = useManage().pages;
  return (path) => !pages || pages.includes(path);
}

/** Whether a part of the page is shown: `shown("columns", "source")` is false when the business switched it off. */
export function useShown(): (kind: OptionKind, key: string) => boolean {
  const hidden = new Set(useManage().hidden ?? []);
  return (kind, key) => !hidden.has(`${kind}:${key}`);
}

