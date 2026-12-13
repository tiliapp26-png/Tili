import { useReveal } from "./useReveal";

const G = "/images/generated/";
const PHOTOS: { file: string; place: string; city: string; alt: string; span: string; sizes: string }[] = [
  {
    file: "01-hero-olive-grove",
    place: "שביל הזיתים",
    city: "הרי יהודה",
    alt: "משפחה דתית צועדת יד ביד בשביל עפר בין עצי זית וגדרות אבן",
    span: "col-span-2 row-span-2",
    sizes: "(min-width: 768px) 600px, 100vw",
  },
  {
    file: "07-bakery-cafe",
    place: "בית קפה חלבי",
    city: "רחובות",
    alt: "סלי לחמים ומאפים טריים על דלפק עץ בבית קפה מואר",
    span: "col-span-1 row-span-2",
    sizes: "(min-width: 768px) 300px, 50vw",
  },
  {
    file: "05-ashdod-dunes",
    place: "דיונות החוף",
    city: "אשדוד",
    alt: "דיונות חול רכות הנושקות לים בשקיעה, ומשפחה עם שמיכת פיקניק על הרכס",
    span: "col-span-1 row-span-2",
    sizes: "(min-width: 768px) 300px, 50vw",
  },
  {
    file: "04-kids-farm",
    place: "חוות ליטוף",
    city: "רחובות",
    alt: "ילדים מאכילים עז בחוות ליטוף בשעת אור הזהב",
    span: "col-span-1 row-span-1",
    sizes: "(min-width: 768px) 300px, 50vw",
  },
  {
    file: "08-accessible-orchard-path",
    place: "שביל נגיש בפרדס",
    city: "רחובות",
    alt: "שביל סלול בין פרדסי הדרים, אמא עם עגלת תינוק וילד קטן",
    span: "col-span-2 row-span-1",
    sizes: "(min-width: 768px) 600px, 100vw",
  },
  {
    file: "06-winery",
    place: "יקב בוטיק",
    city: "בית שמש",
    alt: "מרפסת יקב מאבן עם כוסות יין מול כרמים בשעת בין הערביים",
    span: "col-span-1 row-span-1",
    sizes: "(min-width: 768px) 300px, 50vw",
  },
  {
    file: "03-nature-spring",
    place: "מעיין בהרים",
    city: "בית שמש",
    alt: "ילדים טובלים רגליים בבריכת מעיין בין סלעי גיר",
    span: "col-span-2 row-span-1",
    sizes: "(min-width: 768px) 600px, 100vw",
  },
  {
    file: "02-restaurant",
    place: "מסעדה משפחתית",
    city: "בית שמש",
    alt: "מסעדה חמימה עם שולחן ערוך במנות על האש וסלטים",
    span: "col-span-2 row-span-1",
    sizes: "(min-width: 768px) 600px, 100vw",
  },
];

export default function Gallery() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="רגעים" aria-labelledby="gallery-title" className="bg-[#FDFAF4] px-4 sm:px-6 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-[1200px]">
        <div className="reveal mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="mb-3 text-sm font-bold text-[#8A6420]">רגעים מהשטח</p>
            <h2 id="gallery-title" className="font-serif font-black text-primary text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
              ככה נראה סוף שבוע טוב
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-[#4a5a4c]">
            מקומות אמיתיים שמשפחות בקהילה אוהבות — בשלוש הערים, בכל עונה.
          </p>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense auto-rows-[150px] sm:auto-rows-[190px] md:auto-rows-[220px] gap-3 md:gap-4">
          {PHOTOS.map((ph, i) => (
            <li
              key={ph.file}
              style={{ transitionDelay: `${i * 60}ms` }}
              className={`reveal group relative overflow-hidden rounded-3xl bg-[#e9e2d3] ${ph.span}`}
            >
              <figure className="h-full w-full">
                <img
                  src={`${G}${ph.file}-768.webp`}
                  srcSet={`${G}${ph.file}-768.webp 768w, ${G}${ph.file}.webp 1344w`}
                  sizes={ph.sizes}
                  alt={ph.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.05]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-white">
                  <span className="block text-sm md:text-base font-bold">{ph.place}</span>
                  <span className="block text-xs text-white/85">{ph.city}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
