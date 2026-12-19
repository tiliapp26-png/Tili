import { HandHeart, MapPinned, SlidersHorizontal, Trees, UtensilsCrossed, UsersRound } from "lucide-react";
import { useReveal } from "./useReveal";

const VALUES = [
  { icon: UsersRound, title: "לכל המשפחה", text: "מקומות שמתאימים לילדים, להורים ולסבא וסבתא, עם כל מה שצריך לדעת מראש" },
  { icon: Trees, title: "קרבה לטבע", text: "מסלולים, מעיינות וחופים בכל הארץ, ליום שלם או לשעתיים אחרי הצהריים" },
  { icon: SlidersHorizontal, title: "מה שמתאים לכם", text: "סננו לפי מה שחשוב לכם: כשרות, שמירת שבת, נגישות או מחיר" },
  { icon: UtensilsCrossed, title: "יודעים מה מחכה", text: "סוג המטבח, מחירים ופרטי כשרות לכל מסעדה, עוד לפני שיוצאים מהבית" },
  { icon: MapPinned, title: "דירוג מקומות", text: "ספרו לאחרים על המקומות האהובים עליכם והמליצו עליהם" },
  { icon: HandHeart, title: "עסקים מקומיים", text: "כל ביקור וכל קופון תומכים בעסקים קטנים ליד הבית" },
];

export default function Values() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section
      id="why-tili"
      aria-labelledby="values-title"
      className="relative overflow-hidden bg-primary px-4 sm:px-6 py-20 md:py-28 text-[#FDFAF4]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(closest-side, #C8963E, transparent)" }}
      />
      <div ref={ref} className="relative mx-auto max-w-[1200px]">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-bold text-[#EBC98A]">למה טילי?</p>
          <h2 id="values-title" className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.25] text-balance">
            בילוי טוב הוא בילוי שאפשר ליהנות ממנו
            <span className="text-[#EBC98A]"> בלב שלם</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#FDFAF4]/85">
            מדריך אחד לכל סוגי הבילוי, שמתאים את עצמו למה שחשוב לכם
          </p>
        </div>

        <ul className="mt-14 md:mt-20 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, text }, i) => (
            <li key={title} style={{ transitionDelay: `${i * 70}ms` }} className="reveal flex gap-4 border-t border-white/15 pt-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-[#C8963E]/25 to-[#C8963E]/10 text-[#EBC98A] ring-1 ring-[#EBC98A]/25">
                <Icon className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-xl font-bold">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#FDFAF4]/80">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
