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
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Star,
} from "lucide-react";
import { submitBusinessFormSupabase } from "@/lib/services/businessSubmissionSupabase";
import { useAuth } from "@/lib/auth/authContext";
import type { BusinessSubmission } from "@/lib/services/formSubmission";

interface BusinessSignupModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BusinessSignupModal({ open, onOpenChange }: BusinessSignupModalProps) {
  const { user } = useAuth();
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
  const [tier, setTier] = useState("standard");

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
    }
  }, [open]);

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
      };

      const result = await submitBusinessFormSupabase(submission, user?.id);

      if (result.success) {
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
        setTier("standard");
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
        className="sm:max-w-2xl bg-card text-card-foreground border-border max-h-[90vh] overflow-y-auto"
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
            <Button
              variant="secondary"
              onClick={() => onOpenChange(false)}
              className="rounded-full mt-4"
            >
              סגירה
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {generalError && (
              <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-sm text-destructive">
                <AlertCircle className="size-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{generalError}</span>
              </div>
            )}

            {/* Business Info Row */}
            <div className="space-y-3">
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
            </div>

            {/* Category & Location */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">קטגוריה ומיקום</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor={categoryId} className="text-xs font-medium">
                    קטגוריה <span className="text-destructive">*</span>
                  </Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="בחרו קטגוריה" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="restaurant">מסעדה / קפה</SelectItem>
                      <SelectItem value="attractions">אטרקציות / בילויים</SelectItem>
                      <SelectItem value="accommodation">צימר / הקצאה</SelectItem>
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
                  <Select value={city} onValueChange={setCity}>
                    <SelectTrigger className="text-sm">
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
            </div>

            {/* Kashrut & Tier */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">כשרות וחבילה</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor={kashruthId} className="text-xs font-medium">
                    רמת כשרות <span className="text-destructive">*</span>
                  </Label>
                  <Select value={kashrut} onValueChange={setKashrut}>
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="בחרו רמה" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kosher">כשר</SelectItem>
                      <SelectItem value="mehadrin">כשר למהדרין</SelectItem>
                      <SelectItem value="mehadrin-strict">כשר למהדרין אוד מהודרת</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldErrors.kashrut && (
                    <p className="text-xs text-destructive">{fieldErrors.kashrut}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-medium">חבילת רשימה</Label>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={tier === "standard" ? "default" : "outline"}
                      className="cursor-pointer text-xs py-1 px-2"
                      onClick={() => setTier("standard")}
                    >
                      סטנדרטי
                    </Badge>
                    <Badge
                      variant={tier === "premium" ? "default" : "outline"}
                      className="cursor-pointer text-xs py-1 px-2"
                      onClick={() => setTier("premium")}
                    >
                      <Star className="size-3 ml-1" aria-hidden="true" />
                      פרימיום
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Coupon Offer */}
            <div className="space-y-3">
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
            </div>

            <DialogFooter className="gap-2 sm:gap-3 flex-col-reverse sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="rounded-full"
              >
                ביטול
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin" />
                    שולח...
                  </span>
                ) : (
                  "שלחו את הבקשה"
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
