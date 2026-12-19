import { ArrowUpLeft } from "lucide-react";
import { applyPlacesFilter, type PlaceCategory } from "../placesFilter";
import { useReveal } from "./useReveal";

const EXPERIENCES: {
  n: string;
  category: PlaceCategory;
  title: string;
  line: string;
  img: string;
  alt: string;
  span: string;
}[] = [
  {
    n: "01",
    category: "nature",
    title: "טיולי טבע",
    line: "מעיינות, שבילי זיתים ודיונות — מסלולים שנבדקו לעגלות ולילדים",
    img: "/images/cards/stream-1280.webp",
    alt: "ילדים טובלים רגליים בבריכת מעיין צלולה בין סלעי גיר, ואבא עם כיפה יושב לצידם",
    span: "aspect-[4/5] md:col-span-7 md:row-span-2 md:aspect-auto",
  },
  {
    n: "02",
    category: "restaurants",
    title: "מסעדות",
    line: "בשרי, חלבי, דגים ובתי קפה, עם פרטי כשרות לכל מקום",
    img: "/images/cards/restaurant_a-1280.webp",
    alt: "מסעדה משפחתית חמימה עם שולחן ערוך במנות על האש וסלטים",
    span: "aspect-[4/5] md:col-span-5 md:aspect-[4/3]",
  },
  {
    n: "03",
    category: "family",
    title: "ילדים ומשפחות",
    line: "חוות ליטוף, פארקים ואטרקציות לכל הגילים",
    img: "/images/cards/farm-1280.webp",
    alt: "ילדים מאכילים עז בחוות ליטוף ליד גדר עץ וחבילות חציר",
    span: "aspect-[4/5] md:col-span-5 md:aspect-[4/3]",
  },
  {
    n: "04",
    category: "adults",
    title: "מבוגרים וזוגות",
    line: "יקבי בוטיק, ספא וערבים שקטים בנוף",
    img: "/images/cards/winery-1280.webp",
    alt: "מרתף יין מאבן עם חביות עץ ומרפסת המשקיפה על כרמים בשעת בין הערביים",
    span: "aspect-[4/5] md:col-span-12 md:aspect-[21/8]",
  },
];

export default function Experiences() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="חוויות" aria-labelledby="experiences-title" className="bg-[#FDFAF4] px-4 sm:px-6 py-14 md:py-28">
      <div ref={ref} className="mx-auto max-w-[1200px]">
        <div className="reveal mb-8 md:mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="mb-3 text-sm font-bold text-[#8A6420]">החוויות של טילי</p>
            <h2 id="experiences-title" className="font-serif font-black text-primary text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-balance">
              ארבע דרכים ליום מושלם עם המשפחה
            </h2>
          </div>
          <p className="md:col-span-5 text-base sm:text-lg leading-relaxed text-[#4a5a4c]">
            בחרו את סוג הבילוי ונראה לכם את המקומות המתאימים — עם כשרות, שמירת שבת ונגישות מפורטות לכל מקום.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-5 md:grid-cols-12 md:auto-rows-[minmax(260px,auto)]">
          {EXPERIENCES.map((x, i) => (
            <button
              key={x.n}
              type="button"
              onClick={() => applyPlacesFilter({ category: x.category })}
              style={{ transitionDelay: `${i * 80}ms` }}
              className={`reveal group relative overflow-hidden rounded-[22px] md:rounded-[28px] text-right shadow-[0_10px_30px_rgba(45,74,47,0.18)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-secondary ${x.span}`}
              aria-label={`${x.title} — ${x.line}. הצגת המקומות`}
            >
              <img
                src={x.img}
                alt={x.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <span className="absolute top-3 right-4 md:top-5 md:right-6 font-serif text-sm md:text-lg font-bold text-white/85">{x.n}</span>
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 md:gap-4 p-3.5 md:p-8">
                <span className="flex flex-col">
                  <span className="font-serif text-xl leading-tight md:text-4xl font-bold text-white">{x.title}</span>
                  <span className="mt-2 hidden max-w-md text-sm md:block md:text-base leading-relaxed text-white/90">{x.line}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="hidden md:grid size-12 shrink-0 place-items-center rounded-full bg-[#FDFAF4] text-primary transition-[background-color,color,transform] duration-300 group-hover:bg-secondary group-hover:text-[#1A1A1A] motion-safe:group-hover:-translate-y-1"
                >
                  <ArrowUpLeft className="size-5" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
