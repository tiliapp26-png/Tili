import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** The one public address of the site. Every other host (vercel.app, www) redirects here. */
export const SITE_URL = "https://tiliapp.co.il";

/** Pages Google should list. Everything else (account, admin, payment, search results,
 *  unknown paths) gets noindex so it never shows up as a thin or duplicate result. */
const INDEXABLE = new Set(["/", "/terms", "/privacy", "/accessibility"]);

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

function setMeta(attr: "name" | "property", key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (content === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/** Keeps canonical, og:url and robots in step with the current route. */
export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
    const url = SITE_URL + (path === "/" ? "/" : path);
    setLink("canonical", url);
    setMeta("property", "og:url", url);
    // The admin page sets its own stricter robots tag; leave it alone there.
    if (path !== "/admin") setMeta("name", "robots", INDEXABLE.has(path) ? null : "noindex, follow");
  }, [pathname]);

  return null;
}
