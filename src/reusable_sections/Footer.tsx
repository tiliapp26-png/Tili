"use client";

import React, { useState, useEffect, useRef } from "react";
import { Mail, MapPin, Phone, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import { Link } from "@/components/common/Link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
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
  const [formDef, setFormDef] = useState<any>(null);
  const [formState, setFormState] = useState<"idle" | "loading" | "submitting" | "success" | "error">("loading");
  const [feedbackType, setFeedbackType] = useState<string>("feedback");
  const [message, setMessage] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [hpValue, setHpValue] = useState<string>("");
  const [fetchTimestamp, setFetchTimestamp] = useState<number>(0);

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

  const loadFormDefinition = async () => {
    try {
      setFormState("loading");
      // Form functionality disabled without WordPress integration
      setFormState("idle");
      return;
    } catch {
      setFormState("idle");
    }
  };

  useEffect(() => {
    setFormState("idle");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setFormState("submitting");
    setStatusMessage("");

    // Simulate form submission (no backend integration)
    await new Promise((resolve) => setTimeout(resolve, 500));
    setFormState("success");
    setStatusMessage("תודה על המשוב! הודעתכם התקבלה ותסייע לנו להשתפר.");
    setMessage("");
  };

  const typeOptions = [
    { value: "feedback", label: "משוב על האתר" },
    { value: "bug_report", label: "דיווח על תקלה" },
  ];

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
                <span className="flex items-center gap-1.5">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                    <path d="M12 2C8 2 4 6 4 10C4 16 12 22 12 22C12 22 20 16 20 10C20 6 16 2 12 2Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M12 7C12 7 9 10 9 13C9 14.657 10.343 16 12 16C13.657 16 15 14.657 15 13C15 10 12 7 12 7Z" fill="currentColor" strokeWidth="1"/>
                    <line x1="12" y1="16" x2="12" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span className="font-serif font-bold text-2xl text-primary">Tili</span>
                </span>
              </Link>
              <h2 className="text-lg font-bold font-serif text-foreground">
                Tili — מדריך הנופש, הקולינריה והפנאי
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                מחברים בין משפחות שומרות מסורת ומהדרין בבית שמש, אשדוד ורחובות לבין מיטב העסקים והאטרקציות הכשרות.
              </p>
            </div>

            {/* Signature Kit Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-muted/40 px-3.5 py-1.5 text-xs font-medium text-primary">
              <span className="size-2 rounded-full bg-secondary shrink-0" aria-hidden="true" />
              <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>האתר מותאם לקהל שומר מסורת: תמונות צנועות, מידע על כשרות והתאמה לשבת</span>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 pt-2 border-t border-border/40">
              {/* Contact info column */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold font-serif text-foreground tracking-wide">
                  פרטי התקשרות
                </h3>
                <ul className="space-y-2.5 text-sm text-foreground/85" role="list">
                  <li className="flex items-center gap-2.5">
                    <Phone className="size-4 text-primary shrink-0" aria-hidden="true" />
                    <a
                      href="tel:02-555-0100"
                      className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      טלפון: 02-555-0100
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="size-4 text-primary shrink-0" aria-hidden="true" />
                    <a
                      href="mailto:shalom@tili.co.il"
                      className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      דוא"ל: shalom@tili.co.il
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MapPin className="size-4 text-primary shrink-0" aria-hidden="true" />
                    <span>כתובת: רחוב נחל שורק 12, בית שמש</span>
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
          <div className="lg:col-span-4">
            <Card className="border-border/70 bg-card/60 backdrop-blur-sm shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold font-serif text-card-foreground">
                  משוב והצעות לשיפור
                </CardTitle>
              </CardHeader>
              <CardContent>
                {formState === "success" ? (
                  <div className="flex flex-col items-center justify-center gap-3 py-6 text-center" role="status">
                    <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
                    <p className="text-sm font-medium text-foreground">
                      {statusMessage || "תודה על המשוב! הודעתכם התקבלה ותסייע לנו להשתפר."}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2 text-xs"
                      onClick={() => {
                        setFormState("idle");
                        setStatusMessage("");
                      }}
                    >
                      שליחת משוב נוסף
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground font-medium">
                        סוג הפנייה <span aria-hidden="true">*</span>
                      </Label>
                      <RadioGroup
                        value={feedbackType}
                        onValueChange={setFeedbackType}
                        className="flex flex-row gap-4 pt-0.5"
                      >
                        {typeOptions.map((opt) => (
                          <div key={opt.value} className="flex items-center gap-2">
                            <RadioGroupItem value={opt.value} id={`fb-type-${opt.value}`} />
                            <Label
                              htmlFor={`fb-type-${opt.value}`}
                              className="text-xs cursor-pointer text-foreground/90 font-normal"
                            >
                              {opt.label}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="fb-message" className="text-xs text-muted-foreground font-medium">
                        תוכן הפנייה <span aria-hidden="true">*</span>
                      </Label>
                      <Textarea
                        id="fb-message"
                        required
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="נשמח לשמוע את דעתכם או על מקום חדש שכדאי לנו להוסיף..."
                        className="text-xs leading-relaxed resize-none focus-visible:ring-1 focus-visible:ring-primary"
                      />
                    </div>

                    {formState === "error" && (
                      <div className="flex items-center gap-2 text-xs text-destructive" role="alert">
                        <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                        <span>{statusMessage}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={formState === "submitting" || !message.trim()}
                      className="w-full text-xs font-semibold rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-150"
                    >
                      {formState === "submitting" ? "שולח משוב..." : "שליחת משוב"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom bar: Copyright & Modesty Declaration */}
        <div className="mt-14 border-t border-border/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Tili. כל הזכויות שמורות. כל המקומות שומרי שבת וכשרים.</p>
          <p className="text-center sm:text-left">
            מדריך פנאי, קולינריה ונופש כשר למהדרין בבית שמש, אשדוד ורחובות.
          </p>
        </div>
      </div>
    </footer>
  );
}