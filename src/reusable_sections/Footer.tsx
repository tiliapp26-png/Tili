"use client";

import { useState, useEffect, useRef } from "react";
import { Mail, MapPin, ShieldCheck, AlertCircle } from "lucide-react";
import { Link } from "@/components/common/Link";
import { TiliLogo } from "@/components/common/TiliLogo";
import { InstallAppButton } from "@/components/install/InstallAppButton";
import { ContactForm, openContact } from "@/components/modals/ContactDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MenuProvider, useMenu } from "@/integrations/wordpress/WordPressMenuProvider";

interface MenuItem {
  id: string;
  label: string;
  href?: string;
  children?: MenuItem[];
}

function RecursiveNavItems({ items, depth = 0 }: { items: MenuItem[]; depth?: number }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className={depth === 0 ? "space-y-2.5" : "mr-3 mt-1.5 space-y-1.5 border-r border-border/40 pr-2.5"}>
      {items.map((item, idx) => (
        <li key={item.id || idx}>
          <Link
            to={item.href || "#"}
            className="text-sm text-foreground/80 transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            {item.label}
          </Link>
          {item.children && item.children.length > 0 && (
            <RecursiveNavItems items={item.children} depth={depth + 1} />
          )}
        </li>
      ))}
    </ul>
  );
}

function FooterNavigation() {
  const { menuItems, loading } = useMenu();

  if (loading) {
    return (
      <div className="space-y-2">
        <div className="h-4 w-24 animate-pulse rounded bg-muted" />
        <div className="h-4 w-20 animate-pulse rounded bg-muted" />
        <div className="h-4 w-28 animate-pulse rounded bg-muted" />
      </div>
    );
  }

  if (menuItems && menuItems.length > 0) {
    return <RecursiveNavItems items={menuItems} />;
  }

  const fallbackLinks = [
    { label: "דף הבית", href: "/" },
    { label: "ספריית המקומות", href: "#ספריית-מקומות" },
    { label: "קופונים חמים", href: "#קופונים-חמים" },
    { label: "הצטרפות עסקים", href: "#הצטרפות-עסקים" },
    { label: "שאלות ותשובות", href: "#שאלות-נפוצות-וטיפים" },
  ];

  return (
    <ul className="space-y-2.5" role="list">
      {fallbackLinks.map((link, idx) => (
        <li key={idx}>
          <Link
            to={link.href}
            className="text-sm text-foreground/80 transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      id="פוטר"
      data-nav="dark"
      className="dark bg-background text-foreground border-t border-border/60 transition-all duration-300"
      dir="rtl"
    >
      <div
        ref={containerRef}
        className={`mx-auto max-w-[960px] px-4 py-16 sm:px-6 transition-all duration-350 ease-out ${
          isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Columns 1 to 8: Brand, Description, Contact info, Quick Links */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <Link to="/" className="inline-block" aria-label="Tili - דף הבית">
                <TiliLogo onDark heightClassName="h-12" />
              </Link>
              <h2 className="text-lg font-bold font-serif text-foreground">
                Tili — מדריך הנופש, הקולינריה והפנאי
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                מחברים בין משפחות מכל הארץ לבין המסעדות, הטיולים והאטרקציות ששווה להכיר, עם קופונים שחוסכים.
              </p>
            </div>

            {/* Signature Kit Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-muted/40 px-3.5 py-1.5 text-xs font-medium text-primary">
              <span className="size-2 rounded-full bg-secondary shrink-0" aria-hidden="true" />
              <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>בכל מקום: פרטי כשרות, שבת ונגישות, כדי שכל אחד ימצא מה שמתאים לו</span>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 pt-2 border-t border-border/40">
              {/* Contact info column */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold font-serif text-foreground tracking-wide">
                  פרטי התקשרות
                </h3>
                <ul className="space-y-2.5 text-sm text-foreground/85" role="list">
                  <li>
                    <button type="button" onClick={() => openContact("contact")}
                      className="inline-flex items-center gap-2.5 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                      <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />צור קשר
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => openContact("place_suggestion")}
                      className="inline-flex items-center gap-2.5 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                      <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />הצעת מקום חדש
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => openContact("bug_report")}
                      className="inline-flex items-center gap-2.5 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                      <AlertCircle className="size-4 shrink-0 text-primary" aria-hidden="true" />דיווח על תקלה
                    </button>
                  </li>
                </ul>
              </div>

              {/* Navigation links column via MenuProvider */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold font-serif text-foreground tracking-wide">
                  ניווט מהיר
                </h3>
                <MenuProvider menu_id="16">
                  <FooterNavigation />
                </MenuProvider>
              </div>
            </div>
          </div>

          {/* Columns 9 to 12: Feedback Card */}
          <div className="lg:col-span-4 space-y-4">
            <InstallAppButton variant="footer" />
            <Card className="border-border/70 bg-card/60 backdrop-blur-sm shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold font-serif text-card-foreground">
                  משוב והצעות לשיפור
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ContactForm initialTopic="feedback" compact />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom bar: Copyright & Modesty Declaration */}
        <div className="mt-14 border-t border-border/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Tili. כל הזכויות שמורות.</p>
          <nav aria-label="מסמכים משפטיים" className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link to="/terms" className="hover:text-primary">תנאי שימוש</Link>
            <Link to="/privacy" className="hover:text-primary">מדיניות פרטיות</Link>
            <Link to="/accessibility" className="hover:text-primary">הצהרת נגישות</Link>
          </nav>
          <p className="text-center sm:text-left">
            מדריך פנאי, קולינריה ונופש בכל הארץ.
          </p>
        </div>
      </div>
    </footer>
  );
}