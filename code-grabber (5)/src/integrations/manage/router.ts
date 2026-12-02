/**
 * The staff panel's addresses, routed by react-router.
 *
 * The site's router sends every /admin/* address to the panel page and the
 * frame's own <Routes> (relative to /admin) picks the page. There is no second
 * <Router>: in the preview it is App.tsx's BrowserRouter; on the live site the
 * page entry's router, which the theme asks for in browser mode
 * (window.__VC_PROPS__), so /admin/bookings/12 is a real address that survives
 * a reload. A site whose theme has not asked for it gets the entry's memory
 * router: <RouterBridge/> then copies the route into the address bar and back,
 * so the addresses stay real either way. On a site with plain permalinks (the
 * page served at /?page_id=N) the address bar is left alone and navigation
 * stays in the page.
 *
 * The functions below are the panel's address API from before, kept so code
 * that navigates from plain functions (after a save, an unsaved-changes guard)
 * keeps working. New code uses react-router directly (Link, NavLink,
 * useNavigate, useParams, useSearchParams) with full /admin/... paths.
 */
import { useEffect, useMemo, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import type { NavigateFunction } from "react-router-dom";

/** The panel's address, reserved on every site (the theme redirects the old /manage here). */
export const MANAGE_BASE = "/admin";

export interface ManageLocation {
    /** Always "": pages are no longer grouped by plugin in the address. Kept for screens written before. */
    section: string;
    /** The path under /admin, always starting with "/". */
    path: string;
    search: URLSearchParams;
}

/** The path under /admin ("/bookings/12") of a pathname. */
export function parseManagePath(pathname: string, query = ""): ManageLocation {
    const rest = pathname.startsWith(MANAGE_BASE) ? pathname.slice(MANAGE_BASE.length) : "";
    const parts = rest.split("/").filter(Boolean);
    // Not `path: "/" + ...`: the site build rewrites a `path: "/"` it finds
    // in the code to the site's home URL, as it does for menu links.
    return { section: "", path: `/${parts.join("/")}`, search: new URLSearchParams(query) };
}

// What the bridge last saw, for code outside React.
let navigateRef: NavigateFunction | null = null;
let current = { pathname: MANAGE_BASE, search: "" };
const listeners = new Set<() => void>();

function shownAddress(): string {
    return window.location.pathname + window.location.search;
}

/**
 * Whether the page is served at its /admin address. With plain permalinks it is
 * served at /?page_id=N: the address bar is then left alone and the panel keeps
 * in-page navigation (no deep links).
 */
function servedAtBase(): boolean {
    const path = window.location.pathname.replace(/\/+$/, "");
    return path === MANAGE_BASE || path.startsWith(MANAGE_BASE + "/");
}

/**
 * Hands the router's navigate and location to the functions below, and keeps
 * the address bar real under a memory router. The frame renders it once,
 * inside the site's router; screens never do.
 */
export function RouterBridge(): null {
    const navigate = useNavigate();
    const location = useLocation();
    const navigationType = useNavigationType();
    const started = useRef(false);
    // Set once the address bar is seen not to follow the router (a memory router).
    const memory = useRef(false);
    navigateRef = navigate;
    current = { pathname: location.pathname, search: location.search };

    useEffect(() => {
        const routed = location.pathname + location.search;
        if (!servedAtBase()) {
            for (const listener of [...listeners]) listener();
            return;
        }
        if (!started.current) {
            started.current = true;
            // A memory router starts at the page's own address: open the one
            // the visitor asked for (a deep link, a reload).
            if (routed !== shownAddress()) {
                memory.current = true;
                navigate(shownAddress(), { replace: true });
                return;
            }
        } else if (routed !== shownAddress()) {
            memory.current = true;
            if (navigationType === "REPLACE") window.history.replaceState(null, "", routed);
            else window.history.pushState(null, "", routed);
        }
        for (const listener of [...listeners]) listener();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname, location.search]);

    useEffect(() => {
        // Back and forward under a memory router: the address bar leads.
        const onPop = () => {
            if (memory.current && servedAtBase() && shownAddress() !== current.pathname + current.search) {
                navigate(shownAddress(), { replace: true });
            }
        };
        window.addEventListener("popstate", onPop);
        return () => window.removeEventListener("popstate", onPop);
    }, [navigate]);

    return null;
}

/**
 * Run ``onChange`` after every panel navigation and every back/forward move.
 * Returns the unsubscribe function. For code outside React (an unsaved-changes
 * guard); components use useLocation() or useManageLocation().
 */
export function subscribeManageLocation(onChange: () => void): () => void {
    listeners.add(onChange);
    return () => {
        listeners.delete(onChange);
    };
}

/**
 * The current location, re-rendering on every panel navigation.
 * @deprecated Kept for templates written before react-router: use `useLocation()` / `useSearchParams()`.
 */
export function useManageLocation(): ManageLocation {
    const location = useLocation();
    return useMemo(
        () => parseManagePath(location.pathname, location.search.slice(1)),
        [location.pathname, location.search],
    );
}

/** The current location outside React. */
export function currentManageLocation(): ManageLocation {
    return parseManagePath(current.pathname, current.search.slice(1));
}

/**
 * Absolute href for a page path ("/bookings/12?x=1"). `section` is ignored: kept for screens written before.
 * @deprecated Write the full address in a react-router `<Link to="/admin/...">`.
 */
export function sectionHref(_section: string, to: string): string {
    const target = to.startsWith("/") ? to : "/" + to;
    const [path, query] = target.split("?");
    const clean = path === "/" ? "" : path.replace(/\/+$/, "");
    return `${MANAGE_BASE}${clean}${query ? "?" + query : ""}`;
}

/**
 * Go to an absolute /admin address without reloading, from code outside React.
 * @deprecated In components, use `useGo()` or react-router's `useNavigate()`.
 */
export function navigateTo(absolute: string, opts: { replace?: boolean } = {}): void {
    if (navigateRef) {
        navigateRef(absolute, { replace: !!opts.replace });
        return;
    }
    // Before the frame has mounted: a plain page load.
    if (typeof window !== "undefined") window.location.assign(absolute);
}

/**
 * Go to a page path (what screens written before react-router use).
 * @deprecated Use `useGo()` with the full address.
 */
export function navigateInSection(to: string, opts: { replace?: boolean } = {}): void {
    navigateTo(sectionHref(currentManageLocation().section, to), opts);
}

/**
 * Href of a page path (what screens written before react-router use).
 * @deprecated Write the full address in a react-router `<Link to="/admin/...">`.
 */
export function hrefInSection(to: string): string {
    return sectionHref(currentManageLocation().section, to);
}

/**
 * Match "/bookings/:id" against "/bookings/12" -> { id: "12" }; null if no match.
 * @deprecated Read params with react-router's `useParams()`.
 */
export function matchScreenPath(pattern: string, path: string): Record<string, string> | null {
    const a = pattern.split("/").filter(Boolean);
    const b = path.split("/").filter(Boolean);
    if (a.length !== b.length) return null;
    const params: Record<string, string> = {};
    for (let i = 0; i < a.length; i++) {
        if (a[i].startsWith(":")) params[a[i].slice(1)] = decodeURIComponent(b[i]);
        else if (a[i] !== b[i]) return null;
    }
    return params;
}

