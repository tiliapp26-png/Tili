/**
 * Business Registration Popup Modal
 * Allows business owners to register their establishment on Tili
 * Features: Business name, owner details, city, category, kashrut level, coupon offer, tier selection
 * Connected to form submission service
 */

"use client";

import React, { useEffect, useState, useId } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Building2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Star,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import { submitBusinessFormSupabase } from "@/lib/services/businessSubmissionSupabase";
import { useAuth } from "@/lib/auth/authContext";
import { BUSINESS_PLANS } from "@/lib/billing/plans";
import { startCheckout } from "@/lib/services/api";
import type { BusinessSubmission } from "@/lib/services/formSubmission";

interface BusinessSignupModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SIGNUP_STEPS = [
  "פרטי העסק",
  "קטגוריה ומיקום",
  "כשרות וחבילה",
  "הטבה בלעדית",
  "סיכום ושליחה",
];

const CATEGORY_LABELS: Record<BusinessSubmission["businessType"], string> = {
  restaurant: "מסעדה / קפה",
  attractions: "אטרקציות / בילויים",
  accommodation: "צימר / אירוח",
  farm: "חווה / אתר כפרי",
  shop: "חנות / דוכן",
  other: "אחר",
};

const CITY_LABELS: Record<BusinessSubmission["city"], string> = {
  bet_shemesh: "בית שמש",
  ashdod: "אשדוד",
  rehovot: "רחובות",
};

const KASHRUT_LABELS: Record<string, string> = {
  kosher: "כשר",
  mehadrin: "כשר למהדרין",
  "mehadrin-strict": "כשר למהדרין מהודרת",
};

export function BusinessSignupModal({ open, onOpenChange }: BusinessSignupModalProps) {
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);

  // Form fields
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [kashrut, setKashrut] = useState("");
  const [couponOffer, setCouponOffer] = useState("");
  const [tier, setTier] = useState<"business_basic" | "business_featured">("business_basic");
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [payBusy, setPayBusy] = useState(false);
  const [payError, setPayError] = useState("");
  const [payer, setPayer] = useState({ name: "", phone: "", email: "" });

  const bizNameId = useId();
  const ownerNameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const cityId = useId();
  const categoryId = useId();
  const kashruthId = useId();
  const couponId = useId();

  // Reset form on close
  useEffect(() => {
    if (!open) {
      setSuccessMessage(null);
      setFieldErrors({});
      setGeneralError(null);
      setStep(0);
    }
  }, [open]);

  const validateStep = (): boolean => {
    const errors: Record<string, string> = {};

    if (step === 0) {
      if (!businessName.trim()) errors.businessName = "שם העסק הוא שדה חובה";
      if (!ownerName.trim()) errors.ownerName = "שם בעל העסק הוא שדה חובה";
      if (!phone.trim()) errors.phone = "מספר טלפון הוא שדה חובה";
      else if (!/^[\d\-+()\s]{9,}$/.test(phone)) errors.phone = "מספר טלפון אינו חוקי";
      if (!email.trim()) errors.email = "כתובת דוא״ל היא שדה חובה";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "כתובת דוא״ל אינה חוקית";
    } else if (step === 1) {
      if (!category) errors.category = "בחרו קטגוריה";
      if (!city) errors.city = "בחרו עיר";
    } else if (step === 2 && !kashrut) {
      errors.kashrut = "בחרו רמת כשרות";
    } else if (step === 3 && !couponOffer.trim()) {
      errors.couponOffer = "ההטבה היא שדה חובה";
    }

    setFieldErrors((previous) => ({ ...previous, ...errors }));
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    setGeneralError(null);
    if (validateStep()) setStep((current) => Math.min(current + 1, SIGNUP_STEPS.length - 1));
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!businessName.trim()) errors.businessName = "שם העסק הוא שדה חובה";
    if (!ownerName.trim()) errors.ownerName = "שם בעל העסק הוא שדה חובה";
    if (!phone.trim()) errors.phone = "מספר טלפון הוא שדה חובה";
    if (!/^[\d\-\+\(\)\s]{9,}$/.test(phone)) errors.phone = "מספר טלפון אינו חוקי";
    if (!email.trim()) errors.email = "כתובת דוא״ל היא שדה חובה";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "כתובת דוא״ל אינה חוקית";
    if (!city) errors.city = "בחרו עיר";
    if (!category) errors.category = "בחרו קטגוריה";
    if (!kashrut) errors.kashrut = "בחרו רמת כשרות";
    if (!couponOffer.trim()) errors.couponOffer = "ההטבה היא שדה חובה";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    if (step < SIGNUP_STEPS.length - 1) {
      handleNextStep();
      return;
    }

    if (!validateForm()) {
      setGeneralError("אנא בדקו את השדות המסומנים באדום");
      return;
    }

    setIsSubmitting(true);

    try {
      const submission: BusinessSubmission = {
        businessName,
        contactName: ownerName,
        phone,
        email,
        businessType: (category as BusinessSubmission["businessType"]) || "other",
        city: (city as BusinessSubmission["city"]) || "bet_shemesh",
        dealOffer: couponOffer,
        kashrut,
        tier,
      };

      const result = await submitBusinessFormSupabase(submission, user?.id);

      if (result.success) {
        setPayer({ name: ownerName, phone, email });
        setSubmissionId(result.id ?? null);
        setSuccessMessage(result.message);
        // Reset fields
        setBusinessName("");
        setOwnerName("");
        setPhone("");
        setEmail("");
        setCity("");
        setCategory("");
        setKashrut("");
        setCouponOffer("");

      } else {
        setGeneralError(result.message);
      }
    } catch (err: any) {
      setGeneralError(err?.message || "אירעה שגיאה ברשת");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[90dvh] max-w-[calc(100vw-1.5rem)] overflow-y-auto border-border bg-background text-foreground sm:max-w-4xl"
        dir="rtl"
      >
        <DialogHeader className="text-right">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="size-6 text-primary" aria-hidden="true" />
            <DialogTitle className="text-xl font-bold font-serif">
              הרשמת עסק חדש ל-Tili
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-muted-foreground">
            מלאו את פרטי העסק וההטבה שברצונכם להציע. נשלח אליכם אישור תוך יום עסקים.
          </DialogDescription>
        </DialogHeader>

        {successMessage ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-8" />
            </div>
            <h3 className="text-lg font-bold text-foreground">ההרשמה בוצעה בהצלחה!</h3>
            <p className="text-sm text-muted-foreground max-w-sm">{successMessage}</p>
            <div className="mt-2 w-full max-w-sm rounded-2xl border border-border bg-card p-4 text-right">
              <p className="text-sm font-semibold">רוצים לעלות לאוויר מהר יותר?</p>
              <p className="mt-1 text-xs text-muted-foreground">אפשר לשלם כבר עכשיו על חבילת {BUSINESS_PLANS.find((p) => p.key === tier)?.name}. אם העסק לא יאושר, יבוצע החזר מלא.</p>
              {payError && <p role="alert" className="mt-2 text-xs text-destructive">{payError}</p>}
              <Button type="button" disabled={payBusy} className="mt-3 w-full rounded-full bg-[#C8963E] font-bold text-[#1A1A1A] hover:bg-[#C8963E]/90"
                onClick={async () => {
                  setPayBusy(true); setPayError("");
                  const res = await startCheckout({ product: tier, fullName: payer.name, phone: payer.phone.replace(/\D/g, ""), email: payer.email, businessSubmissionId: submissionId ?? undefined });
                  if (res.ok) { window.location.assign(res.data.url); return; }
                  setPayBusy(false); setPayError(res.error);
                }}>
                {payBusy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
                תשלום ₪{BUSINESS_PLANS.find((p) => p.key === tier)?.price} בדף מאובטח
              </Button>
            </div>
            <Button
              variant="secondary"
              onClick={() => onOpenChange(false)}
              className="rounded-full mt-4"
            >
              סגירה
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {generalError && (
              <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-sm text-destructive">
                <AlertCircle className="size-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{generalError}</span>
              </div>
            )}

            <div className="mb-5 flex items-center justify-between gap-2 md:hidden" aria-label="התקדמות בטופס">
              {SIGNUP_STEPS.map((label, index) => (
                <span
                  key={label}
                  aria-label={`שלב ${index + 1}: ${label}`}
                  aria-current={index === step ? "step" : undefined}
                  className={`h-1.5 flex-1 rounded-full ${index <= step ? "bg-primary" : "bg-muted"}`}
                />
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-[210px_minmax(0,1fr)]">
              <aside className="hidden rounded-2xl bg-muted/60 p-4 md:block">
                <p className="mb-4 text-sm font-bold text-foreground">הצטרפות ל־Tili</p>
                <ol className="space-y-2">
                  {SIGNUP_STEPS.map((label, index) => (
                    <li key={label}>
                      <button
                        type="button"
                        disabled={index > step || isSubmitting}
                        onClick={() => {
                          if (index < step) setStep(index);
                        }}
                        aria-current={index === step ? "step" : undefined}
                        className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-right text-sm transition-colors ${
                          index === step
                            ? "bg-primary text-primary-foreground"
                            : index < step
                              ? "text-primary hover:bg-background"
                              : "cursor-default text-muted-foreground"
                        }`}
                      >
                        <span className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                          index === step
                            ? "border-primary-foreground/50"
                            : index < step
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border"
                        }`}>
                          {index < step ? <Check className="size-4" aria-hidden="true" /> : index + 1}
                        </span>
                        {label}
                      </button>
                    </li>
                  ))}
                </ol>
              </aside>

              <div className="min-w-0 space-y-5">
            {step === 0 && <section className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">פרטי העסק</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor={bizNameId} className="text-xs font-medium">
                    שם העסק <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id={bizNameId}
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => {
                      setBusinessName(e.target.value);
                      if (fieldErrors.businessName) setFieldErrors((p) => ({ ...p, businessName: "" }));
                    }}
                    placeholder="לדוגמה: ביסטרו שורק"
                    className="text-sm"
                    aria-invalid={!!fieldErrors.businessName}
                  />
                  {fieldErrors.businessName && (
                    <p className="text-xs text-destructive">{fieldErrors.businessName}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor={ownerNameId} className="text-xs font-medium">
                    שם בעל העסק <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id={ownerNameId}
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => {
                      setOwnerName(e.target.value);
                      if (fieldErrors.ownerName) setFieldErrors((p) => ({ ...p, ownerName: "" }));
                    }}
                    placeholder="שם מלא"
                    className="text-sm"
                    aria-invalid={!!fieldErrors.ownerName}
                  />
                  {fieldErrors.ownerName && (
                    <p className="text-xs text-destructive">{fieldErrors.ownerName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor={phoneId} className="text-xs font-medium">
                    טלפון <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id={phoneId}
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: "" }));
                    }}
                    placeholder="050-0000000"
                    className="text-sm"
                    aria-invalid={!!fieldErrors.phone}
                  />
                  {fieldErrors.phone && (
                    <p className="text-xs text-destructive">{fieldErrors.phone}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor={emailId} className="text-xs font-medium">
                    אימייל <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id={emailId}
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: "" }));
                    }}
                    placeholder="owner@example.com"
                    className="text-sm"
                    aria-invalid={!!fieldErrors.email}
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-destructive">{fieldErrors.email}</p>
                  )}
                </div>
              </div>
            </section>}

            {/* Category & Location */}
            {step === 1 && <section className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">קטגוריה ומיקום</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor={categoryId} className="text-xs font-medium">
                    קטגוריה <span className="text-destructive">*</span>
                  </Label>
                  <Select value={category} onValueChange={(value) => {
                    setCategory(value);
                    if (fieldErrors.category) setFieldErrors((previous) => ({ ...previous, category: "" }));
                  }}>
                    <SelectTrigger id={categoryId} className="text-sm">
                      <SelectValue placeholder="בחרו קטגוריה" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="restaurant">מסעדה / קפה</SelectItem>
                      <SelectItem value="attractions">אטרקציות / בילויים</SelectItem>
                      <SelectItem value="accommodation">צימר / אירוח</SelectItem>
                      <SelectItem value="farm">חווה / אתר כפרי</SelectItem>
                      <SelectItem value="shop">חנות / דוכן</SelectItem>
                      <SelectItem value="other">אחר</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldErrors.category && (
                    <p className="text-xs text-destructive">{fieldErrors.category}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor={cityId} className="text-xs font-medium">
                    עיר <span className="text-destructive">*</span>
                  </Label>
                  <Select value={city} onValueChange={(value) => {
                    setCity(value);
                    if (fieldErrors.city) setFieldErrors((previous) => ({ ...previous, city: "" }));
                  }}>
                    <SelectTrigger id={cityId} className="text-sm">
                      <SelectValue placeholder="בחרו עיר" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bet_shemesh">בית שמש</SelectItem>
                      <SelectItem value="ashdod">אשדוד</SelectItem>
                      <SelectItem value="rehovot">רחובות</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldErrors.city && (
                    <p className="text-xs text-destructive">{fieldErrors.city}</p>
                  )}
                </div>
              </div>
            </section>}

            {/* Kashrut & Tier */}
            {step === 2 && <section className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">כשרות וחבילה</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor={kashruthId} className="text-xs font-medium">
                    רמת כשרות <span className="text-destructive">*</span>
                  </Label>
                  <Select value={kashrut} onValueChange={(value) => {
                    setKashrut(value);
                    if (fieldErrors.kashrut) setFieldErrors((previous) => ({ ...previous, kashrut: "" }));
                  }}>
                    <SelectTrigger id={kashruthId} className="text-sm">
                      <SelectValue placeholder="בחרו רמה" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kosher">כשר</SelectItem>
                      <SelectItem value="mehadrin">כשר למהדרין</SelectItem>
                      <SelectItem value="mehadrin-strict">מהדרין מהודר (בד"ץ)</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldErrors.kashrut && (
                    <p className="text-xs text-destructive">{fieldErrors.kashrut}</p>
                  )}
                </div>

                <fieldset className="space-y-2">
                  <legend className="mb-1.5 text-xs font-medium">חבילת פרסום</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {BUSINESS_PLANS.map((plan) => (
                      <button key={plan.key} type="button" aria-pressed={tier === plan.key} onClick={() => setTier(plan.key)}
                        className={`rounded-2xl border-2 p-4 text-right transition ${tier === plan.key ? "border-[#C8963E] bg-[#C8963E]/8" : "border-border bg-card hover:border-[#C8963E]/50"}`}>
                        <span className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 font-semibold">{plan.key === "business_featured" && <Star className="size-4 text-[#8A6420]" aria-hidden="true" />}{plan.name}</span>
                          <span className="font-serif text-lg font-bold">₪{plan.price}<span className="text-xs font-normal text-muted-foreground"> / חודש</span></span>
                        </span>
                        <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                          {plan.features.map((f) => <li key={f} className="flex items-center gap-1.5"><Check className="size-3.5 text-primary" aria-hidden="true" />{f}</li>)}
                        </ul>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">התשלום רק אחרי שהעסק אושר, או מיד בסיום אם תרצו.</p>
                </fieldset>
              </div>
            </section>}

            {/* Coupon Offer */}
            {step === 3 && <section className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">הטבה בלעדית</h3>
              <div className="space-y-1.5">
                <Label htmlFor={couponId} className="text-xs font-medium">
                  תיאור ההטבה <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id={couponId}
                  required
                  rows={3}
                  value={couponOffer}
                  onChange={(e) => {
                    setCouponOffer(e.target.value);
                    if (fieldErrors.couponOffer) setFieldErrors((p) => ({ ...p, couponOffer: "" }));
                  }}
                  placeholder="לדוגמה: 15% הנחה על כל התפריט, או כרטיס שני ב-50%"
                  className="text-sm"
                  aria-invalid={!!fieldErrors.couponOffer}
                />
                {fieldErrors.couponOffer && (
                  <p className="text-xs text-destructive">{fieldErrors.couponOffer}</p>
                )}
              </div>
            </section>}

            {step === 4 && (
              <section className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-5">
                <h3 className="text-lg font-bold font-serif">בדקו את הפרטים לפני השליחה</h3>
                <dl className="grid gap-3 text-sm sm:grid-cols-2">
                  <div><dt className="text-muted-foreground">שם העסק</dt><dd className="font-semibold">{businessName}</dd></div>
                  <div><dt className="text-muted-foreground">בעל העסק</dt><dd className="font-semibold">{ownerName}</dd></div>
                  <div><dt className="text-muted-foreground">טלפון</dt><dd className="font-semibold" dir="ltr">{phone}</dd></div>
                  <div><dt className="text-muted-foreground">דוא״ל</dt><dd className="font-semibold">{email}</dd></div>
                  <div><dt className="text-muted-foreground">קטגוריה</dt><dd className="font-semibold">{CATEGORY_LABELS[category as BusinessSubmission["businessType"]] ?? category}</dd></div>
                  <div><dt className="text-muted-foreground">עיר</dt><dd className="font-semibold">{CITY_LABELS[city as BusinessSubmission["city"]] ?? city}</dd></div>
                  <div><dt className="text-muted-foreground">כשרות</dt><dd className="font-semibold">{KASHRUT_LABELS[kashrut] ?? kashrut}</dd></div>
                  <div><dt className="text-muted-foreground">חבילה</dt><dd className="font-semibold">{BUSINESS_PLANS.find((p) => p.key === tier)?.name}</dd></div>
                  <div className="sm:col-span-2"><dt className="text-muted-foreground">ההטבה</dt><dd className="whitespace-pre-wrap font-semibold">{couponOffer}</dd></div>
                </dl>
              </section>
            )}

            <DialogFooter className="flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => step === 0 ? onOpenChange(false) : setStep((current) => current - 1)}
                disabled={isSubmitting}
                className="min-h-11 rounded-full"
              >
                {step === 0 ? "ביטול" : <><ChevronRight className="ml-1 size-4" />חזרה</>}
              </Button>
              {step < SIGNUP_STEPS.length - 1 ? (
                <Button type="button" onClick={handleNextStep} className="min-h-11 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  להמשך <ChevronLeft className="mr-1 size-4" />
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting} className="min-h-11 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  {isSubmitting ? <span className="flex items-center gap-2"><Loader2 className="size-4 animate-spin" />שולח...</span> : "שלחו את הבקשה"}
                </Button>
              )}
            </DialogFooter>
              </div>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
