"use client";

import React, { useEffect, useState, useRef } from "react";
import { MessageSquareText, Bug, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Textarea } from "../../../components/ui/textarea";
import { Label } from "../../../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "../../../components/ui/toggle-group";
import { useRevealOnScroll } from "../../../hooks/useRevealOnScroll";

declare const wvcClient: any;
const getWvcClient = () =>
  typeof wvcClient !== "undefined" ? wvcClient : (window as any).wvcClient;

interface FormDefinition {
  id: number;
  key: string;
  name: string;
  availability?: {
    accepting: boolean;
    message?: string;
  };
  fields: Array<{
    id: string;
    key: string;
    type: string;
    label: string;
    placeholder?: string;
    required?: boolean;
    default?: string;
    options?: Array<{ value: string; label: string }>;
  }>;
  spam: {
    token: string;
    min_seconds?: number;
    honeypot?: {
      field: string;
    } | null;
  };
  submit?: {
    label?: string;
    processing_label?: string;
  };
}

export default function SiteFeedback() {
  const { ref: sectionRef, isVisible } = useRevealOnScroll<HTMLElement>({ threshold: 0.15, once: true });

  const [formDef, setFormDef] = useState<FormDefinition | null>(null);
  const [loadStatus, setLoadStatus] = useState<"loading" | "ready" | "error" | "closed">("loading");
  const [fetchTimestamp, setFetchTimestamp] = useState<number>(0);

  // Form field state
  const [feedbackType, setFeedbackType] = useState<string>("review");
  const [messageText, setMessageText] = useState<string>("");
  const [emailText, setEmailText] = useState<string>("");
  const [honeypotVal, setHoneypotVal] = useState<string>("");

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, { code: string; message: string }>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [confirmationHtml, setConfirmationHtml] = useState<string>("");

  // Fetch form definition on mount
  useEffect(() => {
    let isMounted = true;
    const client = getWvcClient();

    const fetchDefinition = async () => {
      try {
        let def: FormDefinition | null = null;
        try {
          def = await client?.pluginRequest("wvc-forms/v1/forms/site_feedback");
        } catch (err: any) {
          if (err?.status === 404) {
            // Recovery matching
            const listRes = await client?.pluginRequest("wvc-forms/v1/forms");
            const items = listRes?.items || [];
            const matched =
              items.find((f: any) => f.key === "site_feedback") ||
              (items.length === 1 ? items[0] : null) ||
              items.find((f: any) => f.name?.includes("משוב") || f.name?.toLowerCase().includes("feedback"));
            if (matched?.key) {
              def = await client?.pluginRequest(`wvc-forms/v1/forms/${matched.key}`);
            }
          } else {
            throw err;
          }
        }

        if (!isMounted) return;

        if (def) {
          if (def.availability && def.availability.accepting === false) {
            setLoadStatus("closed");
          } else {
            setFormDef(def);
            setFetchTimestamp(Date.now());
            // set defaults if present
            const typeField = def.fields?.find((f) => f.key === "feedback_type");
            if (typeField?.default) {
              setFeedbackType(typeField.default);
            }
            setLoadStatus("ready");
          }
        } else {
          setLoadStatus("error");
        }
      } catch {
        if (isMounted) {
          setLoadStatus("error");
        }
      }
    };

    fetchDefinition();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDef || isSubmitting) return;

    setFieldErrors({});
    setGeneralError(null);

    // Enforce spam minimum seconds client-side check
    const minSec = formDef.spam?.min_seconds ?? 3;
    const elapsedSec = (Date.now() - fetchTimestamp) / 1000;
    if (elapsedSec < minSec) {
      await new Promise((resolve) => setTimeout(resolve, Math.ceil((minSec - elapsedSec) * 1000)));
    }

    const typeField = formDef.fields?.find((f) => f.key === "feedback_type");
    const msgField = formDef.fields?.find((f) => f.key === "message");
    const emailField = formDef.fields?.find((f) => f.key === "email");

    const payloadValues: Record<string, string> = {};
    if (typeField) payloadValues[typeField.id] = feedbackType;
    if (msgField) payloadValues[msgField.id] = messageText;
    if (emailField && emailText.trim()) payloadValues[emailField.id] = emailText.trim();

    setIsSubmitting(true);

    try {
      const client = getWvcClient();
      const hpData = formDef.spam?.honeypot
        ? { [formDef.spam.honeypot.field]: honeypotVal }
        : undefined;

      const res = await client?.pluginRequest(`wvc-forms/v1/forms/${formDef.key}/submit`, {
        method: "POST",
        data: {
          values: payloadValues,
          token: formDef.spam.token,
          hp: hpData,
          meta: {
            source_url: typeof window !== "undefined" ? window.location.href : "",
            referrer: typeof document !== "undefined" ? document.referrer : "",
          },
        },
      });

      if (res?.success) {
        setIsSubmitted(true);
        if (res.confirmation?.message) {
          setConfirmationHtml(res.confirmation.message);
        } else {
          setConfirmationHtml("תודה על המשוב! ההודעה נשלחה בהצלחה.");
        }
      } else if (res?.code === "frms_validation_failed") {
        setFieldErrors(res.errors ?? {});
      } else if (res?.message) {
        setGeneralError(res.message);
      } else {
        setGeneralError("אירעה שגיאה בעת שליחת המשוב. אנא נסו שוב.");
      }
    } catch (err: any) {
      setGeneralError(err?.message || "חלה תקלה ברשת. אנא נסו שוב מאוחר יותר.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Resolve field IDs for display validation
  const typeFieldId = formDef?.fields?.find((f) => f.key === "feedback_type")?.id || "f_feedback_type";
  const msgFieldId = formDef?.fields?.find((f) => f.key === "message")?.id || "f_message";
  const emailFieldId = formDef?.fields?.find((f) => f.key === "email")?.id || "f_email";

  return (
    <section
      ref={sectionRef}
      id="site-feedback"
      data-nav="light"
      dir="rtl"
      className="relative bg-muted py-16 md:py-24 text-foreground overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid grid-cols-12 gap-y-6 lg:gap-x-6">
          <div className="col-span-12 lg:col-start-3 lg:col-span-8">
            <div
              className="transition-all duration-400 ease-out"
              style={{
                transform: isVisible ? "translateY(0)" : "translateY(8px)",
                opacity: isVisible ? 1 : 0.85,
              }}
            >
              <Card className="border border-border bg-card text-card-foreground shadow-sm rounded-lg p-6 sm:p-10">
                <CardHeader className="p-0 text-center space-y-2 mb-8">
                  <CardTitle className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    משוב על האתר
                  </CardTitle>
                  <CardDescription className="text-base text-muted-foreground max-w-prose mx-auto">
                    ספרו לנו מה דעתכם על Tili, או דווחו על בעיה.
                  </CardDescription>
                </CardHeader>

                <Separator className="mb-8" />

                <CardContent className="p-0">
                  {isSubmitted ? (
                    <div
                      role="status"
                      className="flex flex-col items-center text-center py-8 px-4 rounded-md bg-accent/40 border border-border"
                    >
                      <div className="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                        <CheckCircle2 className="size-6 stroke-[2]" aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        תודה על המשוב! ההודעה התקבלה בהצלחה
                      </h3>
                      {confirmationHtml ? (
                        <div
                          className="text-muted-foreground text-sm leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: confirmationHtml }}
                        />
                      ) : (
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          תודה על המשוב! ההודעה נשלחה בהצלחה ותסייע לנו לפתח את המדריך.
                        </p>
                      )}
                      <Button
                        variant="outline"
                        className="mt-6"
                        onClick={() => {
                          setIsSubmitted(false);
                          setMessageText("");
                          setEmailText("");
                          setFieldErrors({});
                          setGeneralError(null);
                        }}
                      >
                        שליחת משוב נוסף
                      </Button>
                    </div>
                  ) : loadStatus === "loading" ? (
                    <div className="flex flex-col items-center justify-center py-12 gap-3 text-muted-foreground">
                      <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
                      <p className="text-sm">טוען את טופס המשוב...</p>
                    </div>
                  ) : loadStatus === "closed" ? (
                    <div className="text-center py-10 text-muted-foreground">
                      <p className="text-base font-medium">טופס המשוב אינו מקבל פניות כעת.</p>
                    </div>
                  ) : loadStatus === "error" ? (
                    <div className="text-center py-10 space-y-3">
                      <AlertCircle className="size-8 text-destructive mx-auto" aria-hidden="true" />
                      <p className="text-sm text-muted-foreground">לא ניתן היה לטעון את הטופס כעת. אנא נסו מאוחר יותר.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                      {/* Honeypot field for bot suppression */}
                      {formDef?.spam?.honeypot && (
                        <div
                          style={{
                            position: "absolute",
                            left: "-9999px",
                            opacity: 0,
                            pointerEvents: "none",
                          }}
                          aria-hidden="true"
                        >
                          <label htmlFor="frms_hp_input">נא להשאיר שדה זה ריק</label>
                          <input
                            id="frms_hp_input"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            name={formDef.spam.honeypot.field}
                            value={honeypotVal}
                            onChange={(e) => setHoneypotVal(e.target.value)}
                          />
                        </div>
                      )}

                      {/* Feedback Type Toggle */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-foreground">סוג הפנייה</Label>
                        <ToggleGroup
                          type="single"
                          value={feedbackType}
                          onValueChange={(val) => {
                            if (val) setFeedbackType(val);
                          }}
                          className="w-full grid grid-cols-2 gap-2"
                        >
                          <ToggleGroupItem
                            value="review"
                            className="flex items-center justify-center gap-2 rounded-md border border-border py-2.5 text-sm transition-colors data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=off]:bg-card data-[state=off]:text-foreground hover:bg-accent"
                          >
                            <MessageSquareText className="size-4" aria-hidden="true" />
                            <span>ביקורת על האתר</span>
                          </ToggleGroupItem>

                          <ToggleGroupItem
                            value="issue"
                            className="flex items-center justify-center gap-2 rounded-md border border-border py-2.5 text-sm transition-colors data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=off]:bg-card data-[state=off]:text-foreground hover:bg-accent"
                          >
                            <Bug className="size-4" aria-hidden="true" />
                            <span>דיווח על תקלה</span>
                          </ToggleGroupItem>
                        </ToggleGroup>
                        {fieldErrors[typeFieldId] && (
                          <p className="text-destructive text-sm" role="alert">
                            {fieldErrors[typeFieldId].message}
                          </p>
                        )}
                      </div>

                      {/* Message Field */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="feedback_message" className="text-sm font-medium text-foreground">
                            הודעה או תיאור המשוב
                            <span className="text-destructive mr-1" aria-hidden="true">
                              *
                            </span>
                          </Label>
                        </div>
                        <Textarea
                          id="feedback_message"
                          name="message"
                          rows={4}
                          required
                          value={messageText}
                          onChange={(e) => setMessageText(e.target.value)}
                          placeholder="שתפו אותנו בחוויה שלכם, רעיון לשיפור או פרטי התקלה..."
                          aria-invalid={Boolean(fieldErrors[msgFieldId])}
                          aria-describedby={fieldErrors[msgFieldId] ? "feedback_message_error" : undefined}
                          className="bg-card text-foreground border-border placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-ring resize-y"
                        />
                        {fieldErrors[msgFieldId] && (
                          <p id="feedback_message_error" className="text-destructive text-sm" role="alert">
                            {fieldErrors[msgFieldId].message}
                          </p>
                        )}
                      </div>

                      {/* Email Field (Optional) */}
                      <div className="space-y-2">
                        <Label htmlFor="feedback_email" className="text-sm font-medium text-foreground">
                          כתובת אימייל (לא חובה)
                        </Label>
                        <Input
                          id="feedback_email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={emailText}
                          onChange={(e) => setEmailText(e.target.value)}
                          placeholder="name@example.com"
                          aria-invalid={Boolean(fieldErrors[emailFieldId])}
                          aria-describedby={fieldErrors[emailFieldId] ? "feedback_email_error" : undefined}
                          className="bg-card text-foreground border-border placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-ring"
                        />
                        <p className="text-xs text-muted-foreground">
                          מלאו כתובת רק אם תרצו שנוכל לחזור אליכם עם מענה או עדכון לגבי הפנייה.
                        </p>
                        {fieldErrors[emailFieldId] && (
                          <p id="feedback_email_error" className="text-destructive text-sm" role="alert">
                            {fieldErrors[emailFieldId].message}
                          </p>
                        )}
                      </div>

                      {/* Form General Error */}
                      {generalError && (
                        <div
                          className="p-3 rounded-md bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-center gap-2"
                          role="alert"
                        >
                          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                          <span>{generalError}</span>
                        </div>
                      )}

                      {/* Submit Button */}
                      <div className="pt-2">
                        <Button
                          type="submit"
                          disabled={isSubmitting || !messageText.trim()}
                          className="w-full sm:w-auto px-8 py-2.5 bg-primary text-primary-foreground font-medium rounded-md hover:brightness-105 transition-all shadow-xs disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="size-4 animate-spin mr-2" aria-hidden="true" />
                              <span>שולח משוב...</span>
                            </>
                          ) : (
                            <span>{formDef?.submit?.label || "שליחת משוב"}</span>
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
      </div>
    </section>
  );
}