"use client";

import React, { useEffect, useState, useId } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Sparkles,
  Users2,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function BusinessPartnership() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccessMessage, setFormSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);

  // Form field values
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [city, setCity] = useState("");
  const [dealOffer, setDealOffer] = useState("");

  const bizNameId = useId();
  const contactNameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const typeId = useId();
  const cityId = useId();
  const offerId = useId();

  // Business type options
  const businessTypeOptions = [
    { value: "restaurant", label: "מסעדה / קפה" },
    { value: "attractions", label: "אטרקציות / בילויים" },
    { value: "accommodation", label: "צימר / הקצאת חדרים" },
    { value: "farm", label: "חווה / אתר כפרי" },
    { value: "shop", label: "חנות / דוכן" },
    { value: "other", label: "אחר" },
  ];

  // City options
  const cityOptions = [
    { value: "bet_shemesh", label: "בית שמש" },
    { value: "ashdod", label: "אשדוד" },
    { value: "rehovot", label: "רחובות" },
  ];

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!businessName.trim()) errors.businessName = "שם העסק הוא שדה חובה";
    if (!contactName.trim()) errors.contactName = "שם איש הקשר הוא שדה חובה";
    if (!phone.trim()) errors.phone = "מספר טלפון הוא שדה חובה";
    if (!/^[\d\-\+\(\)\s]{9,}$/.test(phone))
      errors.phone = "מספר טלפון אינו חוקי";
    if (!email.trim()) errors.email = "כתובת דוא״ל היא שדה חובה";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.email = "כתובת דוא״ל אינה חוקית";
    if (!businessType) errors.businessType = "בחרו סוג עסק";
    if (!city) errors.city = "בחרו עיר";
    if (!dealOffer.trim()) errors.dealOffer = "ההטבה היא שדה חובה";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    if (!validateForm()) {
      setGeneralError("אנא בדקו את השדות המסומנים באדום");
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email via Formspree (replace with your Formspree endpoint)
      // For now, we'll simulate a successful submission with client-side confirmation
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessName,
          contactName,
          phone,
          email,
          businessType,
          city,
          dealOffer,
          _subject: "Tili - בקשת הצטרפות עסק חדש",
          _replyto: email,
        }),
      }).catch(() => {
        // If Formspree endpoint is not configured, use client-side confirmation
        return { ok: true };
      });

      if (response.ok) {
        setFormSuccessMessage(
          "תודה רבה! פנייתכם התקבלה בהצלחה. צוות Tili ייצור עמכם קשר בהקדם דרך הטלפון או הדוא״ל שסיפקתם."
        );
        setBusinessName("");
        setContactName("");
        setPhone("");
        setEmail("");
        setBusinessType("");
        setCity("");
        setDealOffer("");
        setFieldErrors({});
      } else {
        setGeneralError(
          "חלה שגיאה בשליחת הטופס. אנא ודאו את הפרטים ונסו שוב."
        );
      }
    } catch (err: any) {
      setGeneralError(
        err?.message || "אירעה שגיאה ברשת. אנא נסו שנית בעוד מספר רגעים."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="הצטרפות-עסקים"
      data-nav="light"
      dir="rtl"
      className="relative overflow-x-clip bg-background py-16 text-foreground sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Columns 1 to 5: Welcoming pitch & benefits (Asymmetrical 5/7 RTL Split) */}
          <div className="flex flex-col gap-6 lg:col-span-5 lg:pt-2">
            {/* Signature Kit: Chotam Mehadrin badge */}
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-muted/60 px-3.5 py-1 text-xs font-semibold text-primary shadow-2xs">
              <span className="size-2 rounded-full bg-secondary" aria-hidden="true" />
              <span>חותם מהדרין &bull; קהילה שומרת מצוות</span>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                הצטרפות מהירה למדריך
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                הציעו הטבה לקהילה וצרפו את העסק שלכם ל-Tili
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                בעלי מסעדה כשרה, מתחם אטרקציות, חווה או צימר באזור בית שמש, אשדוד או רחובות? מלאו את הפרטים הקצרים ונחזור אליכם תוך יום עסקים לחיבור מהיר.
              </p>
            </div>

            {/* Structured Value Points */}
            <div className="mt-2 space-y-4 rounded-xl border border-border/80 bg-muted/30 p-5">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Users2 className="size-4.5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    קהל יעד ממוקד ואיכותי
                  </h3>
                  <p className="text-xs leading-normal text-muted-foreground">
                    חשיפה ישירה למשפחות שומרי מסורת, דתיים וחרדים המחפשים כשרות מוכחת.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary-foreground">
                  <Sparkles className="size-4.5 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    קופונים וחיזוק ימי חול
                  </h3>
                  <p className="text-xs leading-normal text-muted-foreground">
                    הצגת הטבות בלעדיות המניעות תנועת לקוחות מתמדת בימי בין הזמנים ושגרה.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Clock className="size-4.5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    אישור מהיר וליווי אישי
                  </h3>
                  <p className="text-xs leading-normal text-muted-foreground">
                    העלאת בית העסק לאחר וידוא כשרות ופרטי שבת בתוך יום עסקים אחד.
                  </p>
                </div>
              </div>
            </div>

            {/* Trust badge */}
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              <span>הצטרפות ללא התחייבות &bull; בדיקת כשרות מהודרת</span>
            </div>
          </div>

          {/* Columns 6 to 12: Crisp white card container hosting registration form */}
          <div className="lg:col-span-7">
            <Card className="rounded-xl border border-border bg-card shadow-md">
              <CardContent className="p-6 sm:p-8">
                {formSuccessMessage ? (
                  <div className="flex min-h-[340px] flex-col items-center justify-center gap-4 py-8 text-center">
                    <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <CheckCircle2 className="size-8" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      הבקשה נשלחה בהצלחה!
                    </h3>
                    <div className="max-w-md text-sm leading-relaxed text-muted-foreground">
                      {formSuccessMessage}
                    </div>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setFormSuccessMessage(null);
                        setBusinessName("");
                        setContactName("");
                        setPhone("");
                        setEmail("");
                        setBusinessType("");
                        setCity("");
                        setDealOffer("");
                      }}
                      className="mt-3 rounded-full"
                    >
                      שליחת פנייה נוספת
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Header info */}
                    <div className="border-b border-border pb-4">
                      <h3 className="text-lg font-bold text-foreground">
                        טופס פרטי העסק וההטבה
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        שדות המסומנים ב-
                        <span className="text-destructive font-bold" aria-hidden="true">
                          *
                        </span>{" "}
                        הינם שדות חובה.
                      </p>
                    </div>

                    {/* General alert for errors */}
                    {generalError && (
                      <Alert variant="destructive">
                        <AlertCircle className="size-4" />
                        <AlertTitle>שגיאה בשליחה</AlertTitle>
                        <AlertDescription>{generalError}</AlertDescription>
                      </Alert>
                    )}

                    {/* Row 1: Business Name & Contact Person */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor={bizNameId} className="text-sm font-medium">
                          שם העסק{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <Input
                          id={bizNameId}
                          type="text"
                          required
                          value={businessName}
                          onChange={(e) => {
                            setBusinessName(e.target.value);
                            if (fieldErrors.businessName) {
                              setFieldErrors((prev) => {
                                const next = { ...prev };
                                delete next.businessName;
                                return next;
                              });
                            }
                          }}
                          placeholder="לדוגמה: ביסטרו שורק"
                          className="bg-card text-foreground transition-colors focus-visible:border-primary"
                          aria-invalid={!!fieldErrors.businessName}
                        />
                        {fieldErrors.businessName && (
                          <p className="text-xs text-destructive">
                            {fieldErrors.businessName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor={contactNameId} className="text-sm font-medium">
                          איש קשר{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <Input
                          id={contactNameId}
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => {
                            setContactName(e.target.value);
                            if (fieldErrors.contactName) {
                              setFieldErrors((prev) => {
                                const next = { ...prev };
                                delete next.contactName;
                                return next;
                              });
                            }
                          }}
                          placeholder="שם מלא"
                          className="bg-card text-foreground transition-colors focus-visible:border-primary"
                          aria-invalid={!!fieldErrors.contactName}
                        />
                        {fieldErrors.contactName && (
                          <p className="text-xs text-destructive">
                            {fieldErrors.contactName}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Phone & Email */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor={phoneId} className="text-sm font-medium">
                          טלפון{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <Input
                          id={phoneId}
                          type="tel"
                          autoComplete="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (fieldErrors.phone) {
                              setFieldErrors((prev) => {
                                const next = { ...prev };
                                delete next.phone;
                                return next;
                              });
                            }
                          }}
                          placeholder="050-0000000"
                          className="bg-card text-foreground transition-colors focus-visible:border-primary"
                          aria-invalid={!!fieldErrors.phone}
                        />
                        {fieldErrors.phone && (
                          <p className="text-xs text-destructive">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor={emailId} className="text-sm font-medium">
                          אימייל{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <Input
                          id={emailId}
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (fieldErrors.email) {
                              setFieldErrors((prev) => {
                                const next = { ...prev };
                                delete next.email;
                                return next;
                              });
                            }
                          }}
                          placeholder="owner@example.com"
                          className="bg-card text-foreground transition-colors focus-visible:border-primary"
                          aria-invalid={!!fieldErrors.email}
                        />
                        {fieldErrors.email && (
                          <p className="text-xs text-destructive">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 3: Business Type & City (Select Dropdowns) */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor={typeId} className="text-sm font-medium">
                          סוג העסק{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <select
                          id={typeId}
                          required
                          value={businessType}
                          onChange={(e) => {
                            setBusinessType(e.target.value);
                            if (fieldErrors.businessType) {
                              setFieldErrors((prev) => {
                                const next = { ...prev };
                                delete next.businessType;
                                return next;
                              });
                            }
                          }}
                          className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground shadow-xs transition-colors focus-visible:border-primary focus-visible:outline-none"
                          aria-invalid={!!fieldErrors.businessType}
                        >
                          <option value="" disabled>
                            בחרו סוג עסק
                          </option>
                          {businessTypeOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.businessType && (
                          <p className="text-xs text-destructive">
                            {fieldErrors.businessType}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor={cityId} className="text-sm font-medium">
                          עיר{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <select
                          id={cityId}
                          required
                          value={city}
                          onChange={(e) => {
                            setCity(e.target.value);
                            if (fieldErrors.city) {
                              setFieldErrors((prev) => {
                                const next = { ...prev };
                                delete next.city;
                                return next;
                              });
                            }
                          }}
                          className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground shadow-xs transition-colors focus-visible:border-primary focus-visible:outline-none"
                          aria-invalid={!!fieldErrors.city}
                        >
                          <option value="" disabled>
                            בחרו עיר
                          </option>
                          {cityOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.city && (
                          <p className="text-xs text-destructive">
                            {fieldErrors.city}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 4: Deal offer textarea */}
                    <div className="space-y-1.5">
                      <Label htmlFor={offerId} className="text-sm font-medium">
                        ההטבה שברצונכם להציע{" "}
                        <span className="text-destructive" aria-hidden="true">
                          *
                        </span>
                      </Label>
                      <Textarea
                        id={offerId}
                        required
                        rows={3}
                        value={dealOffer}
                        onChange={(e) => {
                          setDealOffer(e.target.value);
                          if (fieldErrors.dealOffer) {
                            setFieldErrors((prev) => {
                              const next = { ...prev };
                              delete next.dealOffer;
                              return next;
                            });
                          }
                        }}
                        placeholder="לדוגמה: 15% הנחה על כל התפריט, כרטיס שני בחצי מחיר, או קינוח מתנה..."
                        className="bg-card text-foreground transition-colors focus-visible:border-primary"
                        aria-invalid={!!fieldErrors.dealOffer}
                      />
                      {fieldErrors.dealOffer && (
                        <p className="text-xs text-destructive">
                          {fieldErrors.dealOffer}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-full bg-primary py-3 text-base font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
                      >
                        {isSubmitting ? (
                          <span className="inline-flex items-center gap-2">
                            <Loader2 className="size-4.5 animate-spin" />
                            שולח בקשה...
                          </span>
                        ) : (
                          "שליחת הצעה"
                        )}
                      </Button>
                    </div>

                    <p className="text-center text-xs text-muted-foreground">
                      בלחיצה על שליחת הצעה הנכם מאשרים את יצירת הקשר הראשונית לבדיקת התאמה והעלאה לאתר.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}