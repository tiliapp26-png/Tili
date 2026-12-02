"use client";

import React, { useEffect, useState, useId, useCallback } from "react";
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

declare const wvcClient: any;
const getWvcClient = () =>
  typeof wvcClient !== "undefined" ? wvcClient : (window as any).wvcClient;

interface FormFieldDefinition {
  id: string;
  key: string;
  type: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  validation?: {
    messages?: {
      required?: string;
      invalid?: string;
    };
  };
}

interface FormDefinition {
  id: number;
  key: string;
  name: string;
  description?: string;
  availability?: {
    accepting: boolean;
    message?: string;
  };
  fields: FormFieldDefinition[];
  submit?: {
    label: string;
    processing_label?: string;
  };
  spam?: {
    token: string;
    honeypot?: {
      field: string;
    } | null;
    min_seconds?: number;
  };
}

export default function BusinessPartnership() {
  const [formDef, setFormDef] = useState<FormDefinition | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccessMessage, setFormSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, { message: string }>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [fetchTimestamp, setFetchTimestamp] = useState<number>(Date.now());

  // Local form answers mapped by field id
  const [values, setValues] = useState<Record<string, string>>({});
  const [honeypotVal, setHoneypotVal] = useState<string>("");

  const bizNameId = useId();
  const contactNameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const typeId = useId();
  const cityId = useId();
  const offerId = useId();

  const fetchForm = useCallback(() => {
    setLoading(true);
    setLoadError(null);
    const client = getWvcClient();

    if (!client?.pluginRequest) {
      setLoadError("מערכת הטפסים אינה זמינה כרגע");
      setLoading(false);
      return;
    }

    client
      .pluginRequest("wvc-forms/v1/forms/business_partnership")
      .then((res: FormDefinition) => {
        setFormDef(res);
        setFetchTimestamp(Date.now());
        // Initialize default empty values for known fields
        const initialVals: Record<string, string> = {};
        res.fields?.forEach((f) => {
          initialVals[f.id] = "";
        });
        setValues(initialVals);
        setLoading(false);
      })
      .catch((err: any) => {
        if (err?.status === 404) {
          // Attempt recovery from form list matching name or key
          client
            .pluginRequest("wvc-forms/v1/forms")
            .then((listRes: { items?: Array<{ key: string; name: string }> }) => {
              const matched =
                listRes?.items?.find(
                  (item) =>
                    item.key === "business_partnership" ||
                    item.name?.includes("הצטרפות") ||
                    item.name?.includes("עסקים")
                ) || (listRes?.items?.length === 1 ? listRes.items[0] : null);

              if (matched?.key) {
                return client.pluginRequest(`wvc-forms/v1/forms/${matched.key}`);
              }
              throw new Error("Form not found");
            })
            .then((recoveredDef: FormDefinition) => {
              setFormDef(recoveredDef);
              setFetchTimestamp(Date.now());
              const initialVals: Record<string, string> = {};
              recoveredDef.fields?.forEach((f) => {
                initialVals[f.id] = "";
              });
              setValues(initialVals);
              setLoading(false);
            })
            .catch(() => {
              setLoadError("טופס הצטרפות עסקים אינו זמין לעת עתה.");
              setLoading(false);
            });
        } else {
          setLoadError("אירעה שגיאה בטעינת הטופס. אנא נסו שוב מאוחר יותר.");
          setLoading(false);
        }
      });
  }, []);

  useEffect(() => {
    fetchForm();

    const handleRefresh = () => fetchForm();
    window.addEventListener("WVC_PRODUCTS_REFRESH", handleRefresh);
    return () => window.removeEventListener("WVC_PRODUCTS_REFRESH", handleRefresh);
  }, [fetchForm]);

  const getFieldByTargetKey = (key: string) => {
    if (!formDef?.fields) return null;
    return formDef.fields.find((f) => f.key === key) || null;
  };

  const businessNameField = getFieldByTargetKey("business_name");
  const contactNameField = getFieldByTargetKey("contact_name");
  const phoneField = getFieldByTargetKey("phone");
  const emailField = getFieldByTargetKey("email");
  const businessTypeField = getFieldByTargetKey("business_type");
  const cityField = getFieldByTargetKey("city");
  const dealOfferField = getFieldByTargetKey("deal_offer");

  const handleInputChange = (fieldId: string, val: string) => {
    setValues((prev) => ({ ...prev, [fieldId]: val }));
    if (fieldErrors[fieldId]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[fieldId];
        return next;
      });
    }
    if (generalError) setGeneralError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDef) return;

    // Minimum seconds spam protection check
    const minSeconds = formDef.spam?.min_seconds ?? 3;
    const elapsedSeconds = (Date.now() - fetchTimestamp) / 1000;
    if (elapsedSeconds < minSeconds) {
      await new Promise((resolve) =>
        setTimeout(resolve, Math.ceil((minSeconds - elapsedSeconds) * 1000) + 100)
      );
    }

    setIsSubmitting(true);
    setGeneralError(null);
    setFieldErrors({});

    const client = getWvcClient();
    if (!client?.pluginRequest) {
      setGeneralError("השירות אינו זמין כרגע, אנא נסו שוב.");
      setIsSubmitting(false);
      return;
    }

    const payload: any = {
      values,
      token: formDef.spam?.token,
      meta: {
        source_url: typeof window !== "undefined" ? window.location.href : "",
        referrer: typeof document !== "undefined" ? document.referrer : "",
      },
    };

    if (formDef.spam?.honeypot?.field) {
      payload.hp = {
        [formDef.spam.honeypot.field]: honeypotVal,
      };
    }

    try {
      const res = await client.pluginRequest(
        `wvc-forms/v1/forms/${formDef.key}/submit`,
        {
          method: "POST",
          data: payload,
        }
      );

      if (res?.success) {
        if (res.confirmation?.type === "redirect" && res.confirmation?.url) {
          window.location.assign(res.confirmation.url);
          return;
        }
        setFormSuccessMessage(
          res.confirmation?.message ||
            "תודה רבה! פנייתכם התקבלה בהצלחה. צוות Tili ייצור עמכם קשר בהקדם."
        );
      } else if (res?.code === "frms_validation_failed") {
        setFieldErrors(res.errors || {});
        setGeneralError(res.message || "אנא בדקו את השדות המסומנים באדום.");
      } else if (res?.code === "frms_invalid_token") {
        fetchForm();
        setGeneralError("פג תוקף האבטחה של הטופס. הטופס חודש, אנא שלחו שנית.");
      } else {
        setGeneralError(
          res?.message || "חלה שגיאה בשליחת הטופס. אנא ודאו את תקינות הפרטים ונסו שוב."
        );
      }
    } catch (err: any) {
      if (err?.status === 429) {
        setGeneralError("נשלחו פניות רבות מדי בזמן קצר. אנא המתינו דקה ונסו שוב.");
      } else {
        setGeneralError(
          err?.message || "אירעה שגיאת תקשורת עם השרת. אנא נסו שנית בעוד מספר רגעים."
        );
      }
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
                {loading ? (
                  <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 text-center">
                    <Loader2 className="size-8 animate-spin text-primary" />
                    <p className="text-sm text-muted-foreground">טוען את טופס ההצטרפות...</p>
                  </div>
                ) : loadError ? (
                  <div className="flex min-h-[280px] flex-col items-center justify-center gap-4 text-center">
                    <AlertCircle className="size-10 text-destructive" />
                    <div className="space-y-1">
                      <p className="text-base font-semibold text-foreground">הטופס אינו זמין</p>
                      <p className="text-sm text-muted-foreground">{loadError}</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={fetchForm}
                      className="rounded-full"
                    >
                      נסה שוב
                    </Button>
                  </div>
                ) : formSuccessMessage ? (
                  <div className="flex min-h-[340px] flex-col items-center justify-center gap-4 py-8 text-center">
                    <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <CheckCircle2 className="size-8" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      הבקשה נשלחה בהצלחה!
                    </h3>
                    <div
                      className="max-w-md text-sm leading-relaxed text-muted-foreground"
                      dangerouslySetInnerHTML={{ __html: formSuccessMessage }}
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setFormSuccessMessage(null);
                        setValues({});
                        fetchForm();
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

                    {/* Honeypot trap field (hidden visually from real users) */}
                    {formDef?.spam?.honeypot?.field && (
                      <div
                        style={{ position: "absolute", left: "-9999px" }}
                        aria-hidden="true"
                      >
                        <label htmlFor="frms_decoy">Security Verification Field</label>
                        <input
                          id="frms_decoy"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypotVal}
                          onChange={(e) => setHoneypotVal(e.target.value)}
                        />
                      </div>
                    )}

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
                      {businessNameField && (
                        <div className="space-y-1.5">
                          <Label htmlFor={bizNameId} className="text-sm font-medium">
                            שם העסק{" "}
                            {businessNameField.required && (
                              <span className="text-destructive" aria-hidden="true">
                                *
                              </span>
                            )}
                          </Label>
                          <Input
                            id={bizNameId}
                            type="text"
                            required={businessNameField.required}
                            value={values[businessNameField.id] || ""}
                            onChange={(e) =>
                              handleInputChange(businessNameField.id, e.target.value)
                            }
                            placeholder="לדוגמה: ביסטרו שורק"
                            className="bg-card text-foreground transition-colors focus-visible:border-primary"
                            aria-invalid={!!fieldErrors[businessNameField.id]}
                          />
                          {fieldErrors[businessNameField.id] && (
                            <p className="text-xs text-destructive">
                              {fieldErrors[businessNameField.id].message}
                            </p>
                          )}
                        </div>
                      )}

                      {contactNameField && (
                        <div className="space-y-1.5">
                          <Label htmlFor={contactNameId} className="text-sm font-medium">
                            איש קשר{" "}
                            {contactNameField.required && (
                              <span className="text-destructive" aria-hidden="true">
                                *
                              </span>
                            )}
                          </Label>
                          <Input
                            id={contactNameId}
                            type="text"
                            required={contactNameField.required}
                            value={values[contactNameField.id] || ""}
                            onChange={(e) =>
                              handleInputChange(contactNameField.id, e.target.value)
                            }
                            placeholder="שם מלא"
                            className="bg-card text-foreground transition-colors focus-visible:border-primary"
                            aria-invalid={!!fieldErrors[contactNameField.id]}
                          />
                          {fieldErrors[contactNameField.id] && (
                            <p className="text-xs text-destructive">
                              {fieldErrors[contactNameField.id].message}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Row 2: Phone & Email */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {phoneField && (
                        <div className="space-y-1.5">
                          <Label htmlFor={phoneId} className="text-sm font-medium">
                            טלפון{" "}
                            {phoneField.required && (
                              <span className="text-destructive" aria-hidden="true">
                                *
                              </span>
                            )}
                          </Label>
                          <Input
                            id={phoneId}
                            type="tel"
                            autoComplete="tel"
                            required={phoneField.required}
                            value={values[phoneField.id] || ""}
                            onChange={(e) =>
                              handleInputChange(phoneField.id, e.target.value)
                            }
                            placeholder="050-0000000"
                            className="bg-card text-foreground transition-colors focus-visible:border-primary"
                            aria-invalid={!!fieldErrors[phoneField.id]}
                          />
                          {fieldErrors[phoneField.id] && (
                            <p className="text-xs text-destructive">
                              {fieldErrors[phoneField.id].message}
                            </p>
                          )}
                        </div>
                      )}

                      {emailField && (
                        <div className="space-y-1.5">
                          <Label htmlFor={emailId} className="text-sm font-medium">
                            אימייל{" "}
                            {emailField.required && (
                              <span className="text-destructive" aria-hidden="true">
                                *
                              </span>
                            )}
                          </Label>
                          <Input
                            id={emailId}
                            type="email"
                            autoComplete="email"
                            required={emailField.required}
                            value={values[emailField.id] || ""}
                            onChange={(e) =>
                              handleInputChange(emailField.id, e.target.value)
                            }
                            placeholder="owner@example.com"
                            className="bg-card text-foreground transition-colors focus-visible:border-primary"
                            aria-invalid={!!fieldErrors[emailField.id]}
                          />
                          {fieldErrors[emailField.id] && (
                            <p className="text-xs text-destructive">
                              {fieldErrors[emailField.id].message}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Row 3: Business Type & City (Select Dropdowns) */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {businessTypeField && (
                        <div className="space-y-1.5">
                          <Label htmlFor={typeId} className="text-sm font-medium">
                            סוג העסק{" "}
                            {businessTypeField.required && (
                              <span className="text-destructive" aria-hidden="true">
                                *
                              </span>
                            )}
                          </Label>
                          <select
                            id={typeId}
                            required={businessTypeField.required}
                            value={values[businessTypeField.id] || ""}
                            onChange={(e) =>
                              handleInputChange(businessTypeField.id, e.target.value)
                            }
                            className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground shadow-xs transition-colors focus-visible:border-primary focus-visible:outline-none"
                            aria-invalid={!!fieldErrors[businessTypeField.id]}
                          >
                            <option value="" disabled>
                              בחרו סוג עסק
                            </option>
                            {businessTypeField.options?.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          {fieldErrors[businessTypeField.id] && (
                            <p className="text-xs text-destructive">
                              {fieldErrors[businessTypeField.id].message}
                            </p>
                          )}
                        </div>
                      )}

                      {cityField && (
                        <div className="space-y-1.5">
                          <Label htmlFor={cityId} className="text-sm font-medium">
                            עיר{" "}
                            {cityField.required && (
                              <span className="text-destructive" aria-hidden="true">
                                *
                              </span>
                            )}
                          </Label>
                          <select
                            id={cityId}
                            required={cityField.required}
                            value={values[cityField.id] || ""}
                            onChange={(e) =>
                              handleInputChange(cityField.id, e.target.value)
                            }
                            className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground shadow-xs transition-colors focus-visible:border-primary focus-visible:outline-none"
                            aria-invalid={!!fieldErrors[cityField.id]}
                          >
                            <option value="" disabled>
                              בחרו עיר
                            </option>
                            {cityField.options?.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          {fieldErrors[cityField.id] && (
                            <p className="text-xs text-destructive">
                              {fieldErrors[cityField.id].message}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Row 4: Deal offer textarea */}
                    {dealOfferField && (
                      <div className="space-y-1.5">
                        <Label htmlFor={offerId} className="text-sm font-medium">
                          ההטבה שברצונכם להציע{" "}
                          {dealOfferField.required && (
                            <span className="text-destructive" aria-hidden="true">
                              *
                            </span>
                          )}
                        </Label>
                        <Textarea
                          id={offerId}
                          required={dealOfferField.required}
                          rows={3}
                          value={values[dealOfferField.id] || ""}
                          onChange={(e) =>
                            handleInputChange(dealOfferField.id, e.target.value)
                          }
                          placeholder="לדוגמה: 15% הנחה על כל התפריט, כרטיס שני בחצי מחיר, או קינוח מתנה..."
                          className="bg-card text-foreground transition-colors focus-visible:border-primary"
                          aria-invalid={!!fieldErrors[dealOfferField.id]}
                        />
                        {fieldErrors[dealOfferField.id] && (
                          <p className="text-xs text-destructive">
                            {fieldErrors[dealOfferField.id].message}
                          </p>
                        )}
                      </div>
                    )}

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