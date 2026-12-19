import { useEffect, useState, type ReactNode } from "react";
import { CheckCircle2, Smartphone, Zap, Feather, Download } from "lucide-react";
import Header from "@/reusable_sections/Header";
import Footer from "@/reusable_sections/Footer";
import { detectPlatform, isStandalone, useInstallPrompt, type Platform } from "@/lib/pwa/installPrompt";
import {
  AndroidConfirmInstall,
  AndroidMenu,
  AndroidOpenChrome,
  AndroidTapMenu,
  HomeScreenDone,
  IosConfirmAdd,
  IosOpenSafari,
  IosShareSheet,
  IosTapShare,
} from "@/components/install/PhoneMocks";

type Step = { title: string; text: ReactNode; art: ReactNode };

const IOS_STEPS: Step[] = [
  {
    title: "פותחים את Tili בספארי",
    text: <>נכנסים לכתובת <b dir="ltr">tiliapp.co.il</b> בדפדפן <b>Safari</b>, המצפן הכחול. בדפדפנים אחרים באייפון האפשרות לפעמים חסרה.</>,
    art: <IosOpenSafari />,
  },
  {
    title: "לוחצים על כפתור השיתוף",
    text: <>זה הריבוע עם החץ שמצביע למעלה, בסרגל שבתחתית המסך. בגרסאות החדשות של האייפון לוחצים קודם על <b>•••</b> ואז על <b>שיתוף</b>.</>,
    art: <IosTapShare />,
  },
  {
    title: "בוחרים ״הוספה למסך הבית״",
    text: <>נפתחת רשימה. גוללים מעט למטה עד השורה <b>הוספה למסך הבית</b>, עם הסמל של הריבוע והפלוס.</>,
    art: <IosShareSheet />,
  },
  {
    title: "לוחצים ״הוספה״",
    text: <>בחלון שנפתח רואים את הסמל של Tili. לוחצים על <b>הוספה</b> בפינה העליונה, וזהו.</>,
    art: <IosConfirmAdd />,
  },
  {
    title: "Tili על מסך הבית",
    text: <>הסמל מופיע בין האפליקציות שלכם. לחיצה עליו פותחת את Tili במסך מלא, בדיוק כמו אפליקציה.</>,
    art: <HomeScreenDone kind="ios" />,
  },
];

const ANDROID_STEPS: Step[] = [
  {
    title: "פותחים את Tili בכרום",
    text: <>נכנסים לכתובת <b dir="ltr">tiliapp.co.il</b> בדפדפן <b>Chrome</b>, העיגול הצבעוני. גם בדפדפן של סמסונג זה עובד כמעט אותו דבר.</>,
    art: <AndroidOpenChrome />,
  },
  {
    title: "לוחצים על שלוש הנקודות",
    text: <>הכפתור <b>⋮</b> נמצא בפינה העליונה, ליד שורת הכתובת. הוא פותח את התפריט של הדפדפן.</>,
    art: <AndroidTapMenu />,
  },
  {
    title: "בוחרים ״הוספה למסך הבית״",
    text: <>בתפריט לוחצים על <b>הוספה למסך הבית</b>. בחלק מהטלפונים השורה נקראת <b>התקנת האפליקציה</b>.</>,
    art: <AndroidMenu />,
  },
  {
    title: "לוחצים ״התקנה״",
    text: <>בחלון הקטן שנפתח לוחצים על <b>התקנה</b> (או <b>הוספה</b>). אם הטלפון שואל איפה לשים את הסמל, אפשר לבחור ״הוספה אוטומטית״.</>,
    art: <AndroidConfirmInstall />,
  },
  {
    title: "Tili על מסך הבית",
    text: <>הסמל מופיע במסך הבית וברשימת האפליקציות. לחיצה עליו פותחת את Tili במסך מלא, בלי שורת כתובת.</>,
    art: <HomeScreenDone kind="android" />,
  },
];

const PERKS = [
  { icon: Zap, text: "נפתח בלחיצה אחת" },
  { icon: Download, text: "בלי חנות אפליקציות ובלי תשלום" },
  { icon: Feather, text: "לא תופס מקום בטלפון" },
];

export default function InstallPage() {
  const [tab, setTab] = useState<"ios" | "android">("ios");
  const [platform, setPlatform] = useState<Platform>("desktop");
  const [installed, setInstalled] = useState(false);
  const { canPrompt, prompt } = useInstallPrompt();

  useEffect(() => {
    window.scrollTo(0, 0);
    const p = detectPlatform();
    setPlatform(p);
    setTab(p === "android" ? "android" : "ios");
    setInstalled(isStandalone());
    const prev = document.title;
    document.title = "הוספת Tili למסך הבית · Tili";
    return () => { document.title = prev; };
  }, []);

  const steps = tab === "ios" ? IOS_STEPS : ANDROID_STEPS;

  return (
    <div>
      <a href="#תוכן" className="skip-link">דלגו לתוכן</a>
      <Header />
      <main id="תוכן" tabIndex={-1} className="outline-none">
        {/* Intro */}
        <section className="relative overflow-hidden bg-[#2D4A2F] text-[#FDFAF4]">
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 start-1/2 size-[520px] -translate-x-1/2 rounded-full bg-[#C8963E]/20 blur-3xl" />
          <div className="relative mx-auto flex max-w-[960px] flex-col items-center px-5 pb-16 pt-28 text-center md:pt-32">
            <span className="install-hero-icon">
              <img src="/brand/icon-512.png" alt="הסמל של Tili" width={112} height={112} className="size-24 md:size-28" />
            </span>
            <h1 className="mt-7 text-[2.25rem] font-extrabold leading-[1.15] tracking-[-0.02em] md:text-6xl">
              Tili על מסך הבית
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#FDFAF4]/85">
              מוסיפים את Tili למסך הבית של הטלפון, ופותחים אותו בלחיצה כמו כל אפליקציה. לוקח פחות מדקה.
            </p>
            <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
              {PERKS.map(({ icon: Icon, text }) => (
                <li key={text} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm ring-1 ring-white/15">
                  <Icon className="size-4 text-[#EBC98A]" aria-hidden="true" />{text}
                </li>
              ))}
            </ul>

            {installed ? (
              <p className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#FDFAF4] px-5 py-3 font-semibold text-[#2D4A2F]">
                <CheckCircle2 className="size-5" aria-hidden="true" />Tili כבר על מסך הבית שלכם
              </p>
            ) : canPrompt ? (
              <button
                type="button"
                onClick={async () => { if (await prompt()) setInstalled(true); }}
                className="tili-btn tili-btn-gold mt-9 inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-base"
              >
                <Download className="size-5" aria-hidden="true" />הוספה למסך הבית בלחיצה אחת
              </button>
            ) : null}

            {platform === "desktop" && !installed && (
              <p className="mt-8 inline-flex max-w-md items-start gap-2 rounded-2xl bg-white/10 px-4 py-3 text-start text-sm leading-relaxed ring-1 ring-white/15">
                <Smartphone className="mt-0.5 size-4 shrink-0 text-[#EBC98A]" aria-hidden="true" />
                <span>אתם במחשב. פתחו את <b dir="ltr">tiliapp.co.il</b> בטלפון ועקבו אחרי השלבים כאן למטה.</span>
              </p>
            )}
          </div>
        </section>

        {/* Steps */}
        <section aria-labelledby="install-steps" className="bg-[#FDFAF4]">
          <div className="mx-auto max-w-[960px] px-5 py-14 md:py-20">
            <h2 id="install-steps" className="text-center text-3xl font-extrabold tracking-[-0.01em] text-[#2D4A2F] md:text-4xl">
              איזה טלפון יש לכם?
            </h2>

            <div role="tablist" aria-label="סוג הטלפון" className="install-switch mx-auto mt-7">
              {([["ios", "אייפון"], ["android", "אנדרואיד"]] as const).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  id={`tab-${k}`}
                  aria-selected={tab === k}
                  aria-controls="install-panel"
                  onClick={() => setTab(k)}
                  className={tab === k ? "is-on" : ""}
                >
                  {label}
                </button>
              ))}
            </div>
            {platform !== "desktop" && (
              <p className="mt-3 text-center text-sm text-[#6B8E7F]">
                {platform === (tab === "ios" ? "ios" : "android") ? "בחרנו לפי הטלפון שלכם" : "שימו לב: זה לא הטלפון שאתם משתמשים בו עכשיו"}
              </p>
            )}

            <ol id="install-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-12 space-y-14 md:space-y-20">
              {steps.map((s, i) => (
                <li key={`${tab}-${i}`} className="install-step">
                  <div className="install-step-text">
                    <span className="install-step-num" aria-hidden="true">{i + 1}</span>
                    <h3 className="mt-4 text-2xl font-bold text-[#1A1A1A] md:text-[1.75rem]">
                      <span className="sr-only">שלב {i + 1}: </span>{s.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-[17px] leading-[1.7] text-[#1A1A1A]/80">{s.text}</p>
                  </div>
                  <div className="install-step-art">{s.art}</div>
                </li>
              ))}
            </ol>

            <div className="mt-16 rounded-3xl bg-white p-6 text-center shadow-[0_10px_30px_rgba(45,74,47,0.12)] md:p-8">
              <h2 className="text-xl font-bold text-[#2D4A2F]">לא מצאתם את הכפתור?</h2>
              <p className="mx-auto mt-2 max-w-lg leading-relaxed text-[#1A1A1A]/75">
                {tab === "ios"
                  ? "ודאו שהאתר פתוח בספארי ולא בתוך אפליקציה אחרת (למשל קישור מוואטסאפ או מפייסבוק). בתוך אפליקציה כזו לוחצים על ״פתיחה בספארי״ ומתחילים מהשלב הראשון."
                  : "ודאו שהאתר פתוח בכרום ולא בתוך אפליקציה אחרת (למשל קישור מוואטסאפ או מפייסבוק). בתוך אפליקציה כזו לוחצים על שלוש הנקודות ובוחרים ״פתיחה בכרום״."}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
