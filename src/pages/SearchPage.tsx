import { useEffect } from "react";
import Header from "@/reusable_sections/Header";
import Footer from "@/reusable_sections/Footer";
import PlacesDirectory from "./Home/sections/PlacesDirectory";

/** /search: where the hero's "התחילו כאן" button leads. The places directory with all its
 *  filters (city, near me, kind of outing, food, accessibility) is the search itself. */
export default function SearchPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = "חיפוש מקומות ובילויים · Tili";
    return () => { document.title = prev; };
  }, []);

  return (
    <div>
      <a href="#תוכן" className="skip-link">דלגו לתוכן</a>
      <Header />
      <main id="תוכן" tabIndex={-1} className="outline-none">
        <PlacesDirectory />
      </main>
      <Footer />
    </div>
  );
}
