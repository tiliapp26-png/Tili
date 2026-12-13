import { HandHeart, MapPinned, Sunrise, Trees, UtensilsCrossed, UsersRound } from "lucide-react";
import { useReveal } from "./useReveal";

const VALUES = [
  { icon: UsersRound, title: "קהילה חמה", text: "הכירו משפחות כמוכם, שחיות לפי ערכים יהודיים מסורתיים" },
  { icon: Trees, title: "קרבה לטבע", text: "גלו מקומות טבע מדהימים שמתאימים לאורח חיים שומר מסורת" },
  { icon: Sunrise, title: "חיים מכוונים", text: "זמן משפחה ברוח ההלכה, המסורת והטבע — בחירה מודעת בכל יום" },
  { icon: UtensilsCrossed, title: "כשרות ללא פשרות", text: "מסעדות ומקומות כשרים מובחרים, עם פרטי הכשרות של כל מקום" },
  { icon: MapPinned, title: "דירוג מקומות", text: "ספרו לקהילה על המקומות האהובים עליכם והמליצו להם" },
  { icon: HandHeart, title: "דרך של חסד", text: "מעשים טובים וצדקה — חיבור שעושה הבדל בחיים של אחרים" },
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
            קהילה של משפחות שחיות לפי ערכים יהודיים מסורתיים, עם מודעות חברתית
          </p>
        </div>

        <ul className="mt-14 md:mt-20 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, text }, i) => (
            <li key={title} style={{ transitionDelay: `${i * 70}ms` }} className="reveal flex gap-4 border-t border-white/15 pt-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#EBC98A] ring-1 ring-white/15">
                <Icon className="size-6" aria-hidden="true" />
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
