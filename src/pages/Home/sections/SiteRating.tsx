"use client";

import React, { useEffect, useState, useRef } from "react";
import { Star, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "../../../components/ui/alert";

declare const wvcClient: any;
const getWvcClient = () =>
  typeof wvcClient !== "undefined" ? wvcClient : (window as any).wvcClient;

export default function SiteRating() {
  const [formDef, setFormDef] = useState<any>(null);
  const [ratingFieldId, setRatingFieldId] = useState<string>("f_rating");
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [honeypotVal, setHoneypotVal] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const fetchTimeRef = useRef<number>(Date.now());

  const loadFormDefinition = () => {
    const client = getWvcClient();
    if (!client?.pluginRequest) {
      setFetchError("חיבור הטפסים אינו זמין כעת.");
      return;
    }

    client
      .pluginRequest("wvc-forms/v1/forms/rate_the_site")
      .then((data: any) => {
        fetchTimeRef.current = Date.now();
        setFormDef(data);
        const rf = data.fields?.find(
          (f: any) => f.key === "rating" || f.type === "rating"
        );
        if (rf?.id) {
          setRatingFieldId(rf.id);
        }
      })
      .catch((err: any) => {
        if (err?.status === 404) {
          client
            .pluginRequest("wvc-forms/v1/forms")
            .then((listData: any) => {
              const matched =
                listData?.items?.find((item: any) => item.key === "rate_the_site") ||
                (listData?.items?.length === 1 ? listData.items[0] : null) ||
                listData?.items?.find(
                  (item: any) =>
                    item.name?.includes("דירוג") || item.name?.includes("Rate")
                );

              if (matched?.key) {
                return client.pluginRequest(
                  `wvc-forms/v1/forms/${matched.key}`
                );
              }
              throw new Error("Form not found");
            })
            .then((res: any) => {
              fetchTimeRef.current = Date.now();
              setFormDef(res);
              const rf = res.fields?.find(
                (f: any) => f.key === "rating" || f.type === "rating"
              );
              if (rf?.id) {
                setRatingFieldId(rf.id);
              }
            })
            .catch(() => {
              setFetchError("לא ניתן לטעון את טופס הדירוג כעת.");
            });
        } else {
          setFetchError("אירעה שגיאה בטעינת הטופס.");
        }
      });
  };

  useEffect(() => {
    loadFormDefinition();

    const handleRefresh = () => {
      loadFormDefinition();
    };

    window.addEventListener("WVC_PRODUCTS_REFRESH", handleRefresh);
    return () => {
      window.removeEventListener("WVC_PRODUCTS_REFRESH", handleRefresh);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRating === 0) {
      setFieldError("אנא בחרו דירוג בין 1 ל-5 כוכבים לפני השליחה.");
      return;
    }

    setFieldError(null);

    const minSecs = formDef?.spam?.min_seconds ?? 3;
    const elapsedSecs = (Date.now() - fetchTimeRef.current) / 1000;
    if (elapsedSecs < minSecs) {
      const waitMs = Math.ceil((minSecs - elapsedSecs) * 1000);
      await new Promise((r) => setTimeout(r, waitMs));
    }

    const client = getWvcClient();
    if (!client?.pluginRequest || !formDef) {
      setFieldError("שגיאת מערכת. אנא רעננו את העמוד ונסו שוב.");
      return;
    }

    setIsSubmitting(true);

    const hpPayload =
      formDef.spam?.honeypot?.field
        ? { [formDef.spam.honeypot.field]: honeypotVal }
        : undefined;

    try {
      const res = await client.pluginRequest(
        `wvc-forms/v1/forms/${formDef.key}/submit`,
        {
          method: "POST",
          data: {
            values: {
              [ratingFieldId]: String(selectedRating),
            },
            token: formDef.spam?.token,
            hp: hpPayload,
            meta: {
              source_url: window.location.href,
              referrer: document.referrer,
            },
          },
        }
      );

      if (res?.success) {
        if (res.confirmation?.type === "redirect" && res.confirmation.url) {
          window.location.assign(res.confirmation.url);
        } else if (res.confirmation?.message) {
          setSuccessMessage(res.confirmation.message);
        } else {
          setSuccessMessage("תודה רבה! הדירוג שלך התקבל בהצלחה.");
        }
      } else if (res?.code === "frms_validation_failed") {
        const errorDetail =
          res.errors?.[ratingFieldId]?.message ||
          res.message ||
          "אנא בחרו דירוג תקין.";
        setFieldError(errorDetail);
      } else if (res?.code === "frms_invalid_token") {
        setFieldError("פג תוקף הטופס. מרעננים ומנסים שוב...");
        loadFormDefinition();
      } else {
        setFieldError(res?.message || "חלה שגיאה בשליחת הדירוג. אנא נסו שוב.");
      }
    } catch (err: any) {
      if (err?.status === 429) {
        setFieldError("יותר מדי פניות בזמן קצר. אנא המתינו רגע ונסו שוב.");
      } else {
        setFieldError("חלה שגיאת תקשורת בשליחת הדירוג.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentDisplayRating = hoverRating || selectedRating;

  return (
    <section
      id="rate-the-site"
      data-nav="light"
      dir="rtl"
      className="bg-background text-foreground py-18 lg:py-24 border-t border-border overflow-x-clip"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Columns 1-5 RTL: Section narrative prompt */}
          <div className="lg:col-span-5 flex flex-col justify-center text-right space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold text-foreground tracking-tight leading-tight">
              דירוג האתר
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              עד כמה אתם מרוצים מהשימוש ב-Tili?
            </p>
          </div>

          {/* Columns 6-12 RTL: Interactive rating card */}
          <div className="lg:col-span-7">
            <Card className="bg-card text-card-foreground border-border shadow-md rounded-lg p-6 sm:p-8">
              <CardContent className="p-0">
                {fetchError ? (
                  <Alert variant="destructive">
                    <AlertCircle className="size-4" />
                    <AlertTitle>שגיאה בטעינת הטופס</AlertTitle>
                    <AlertDescription>{fetchError}</AlertDescription>
                  </Alert>
                ) : successMessage ? (
                  <div
                    role="status"
                    className="flex flex-col items-center justify-center text-center py-6 space-y-4"
                  >
                    <div className="size-14 rounded-full bg-accent flex items-center justify-center text-primary">
                      <CheckCircle2 className="size-8 stroke-[2.2]" />
                    </div>
                    <div
                      className="text-lg font-medium text-foreground prose-sm max-w-prose"
                      dangerouslySetInnerHTML={{ __html: successMessage }}
                    />
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot field for bot prevention */}
                    {formDef?.spam?.honeypot?.field && (
                      <input
                        type="text"
                        name={formDef.spam.honeypot.field}
                        value={honeypotVal}
                        onChange={(e) => setHoneypotVal(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        style={{
                          position: "absolute",
                          left: "-9999px",
                          width: "1px",
                          height: "1px",
                          opacity: 0,
                        }}
                        aria-hidden="true"
                      />
                    )}

                    <div>
                      <fieldset className="border-0 p-0 m-0">
                        <legend className="sr-only">
                          בחר דירוג מ-1 עד 5 כוכבים
                        </legend>

                        <div
                          className="flex items-center justify-center sm:justify-start gap-2 py-2"
                          role="group"
                          aria-label="בחר דירוג מ-1 עד 5 כוכבים"
                        >
                          {[1, 2, 3, 4, 5].map((starValue) => {
                            const isFilled = starValue <= currentDisplayRating;
                            return (
                              <Button
                                key={starValue}
                                type="button"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedRating(starValue);
                                  setFieldError(null);
                                }}
                                onMouseEnter={() => setHoverRating(starValue)}
                                onMouseLeave={() => setHoverRating(0)}
                                onFocus={() => setHoverRating(starValue)}
                                onBlur={() => setHoverRating(0)}
                                aria-label={`דרג ${starValue} מתוך 5 כוכבים`}
                                aria-pressed={selectedRating === starValue}
                                className="min-w-11 min-h-11 p-2 rounded-md transition-transform duration-150 motion-safe:hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-muted-foreground hover:text-amber-500"
                              >
                                <Star
                                  aria-hidden="true"
                                  className={`size-8 transition-colors duration-150 ${
                                    isFilled
                                      ? "text-amber-500 fill-amber-500"
                                      : "text-border fill-transparent"
                                  }`}
                                />
                              </Button>
                            );
                          })}
                        </div>
                      </fieldset>

                      {fieldError && (
                        <p
                          className="text-sm text-destructive mt-2 text-right"
                          role="alert"
                        >
                          {fieldError}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-border">
                      <p className="text-sm text-muted-foreground">
                        טרם התקבלו דירוגים. היו הראשונים!
                      </p>

                      <Button
                        type="submit"
                        disabled={isSubmitting || !formDef}
                        className="w-full sm:w-auto px-8"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2
                              className="size-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>שולח...</span>
                          </>
                        ) : (
                          formDef?.submit?.label || "שלח דירוג"
                        )}
                      </Button>
                    </div>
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