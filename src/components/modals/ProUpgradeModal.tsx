/**
 * Pro Upgrade Modal
 * Displays membership comparison (Free vs Pro) with payment/checkout integration
 * Supports configurable payment links via environment variables
 */

"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/authContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Check,
  Lock,
  ArrowRight,
  Zap,
} from "lucide-react";

interface ProUpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggeredBy?: "locked_coupon" | "menu" | "explicit";
}

const PRO_BENEFITS = [
  { text: "גישה לקופונים בלעדיים למנויים Pro", included: { free: false, pro: true } },
  { text: "חיפוש מתקדם לפי קטגוריה וקשיוריות", included: { free: true, pro: true } },
  { text: "שמירת מקומות וקופונים אהובים", included: { free: true, pro: true } },
  { text: "התראות על קופונים חדשים בעיר שלך", included: { free: false, pro: true } },
  { text: "דיוק סיור מותאם לצרכים שלך", included: { free: false, pro: true } },
  { text: "ביטול קנייה בכל עת ללא פנייה לתמיכה", included: { free: false, pro: true } },
];

export function ProUpgradeModal({
  open,
  onOpenChange,
  triggeredBy = "menu",
}: ProUpgradeModalProps) {
  const { upgradeToProDemo, isDemoMode } = useAuth();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUpgradeClick = async () => {
    setIsProcessing(true);

    try {
      // Check for configured payment providers
      const paymentLink = (import.meta.env.VITE_PAYMENT_LINK_URL as string) ||
                         (import.meta.env.VITE_STRIPE_CHECKOUT_URL as string) ||
                         (import.meta.env.VITE_LEMON_SQUEEZY_URL as string) ||
                         (import.meta.env.VITE_PAYPLUS_LINK as string);

      if (isDemoMode || !paymentLink) {
        // Demo mode: instant upgrade
        upgradeToProDemo();
        onOpenChange(false);
        return;
      }

      // Redirect to payment provider
      window.location.href = paymentLink;
    } finally {
      setIsProcessing(false);
    }
  };

  const monthlyPrice = "₪19";
  const annualPrice = "₪159";
  const annualSavings = "שמור 20%";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-2xl bg-card text-card-foreground border-border"
        dir="rtl"
      >
        <DialogHeader className="text-right">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="size-6 text-secondary" aria-hidden="true" />
            <DialogTitle className="text-xl font-bold font-serif">
              שדרגו ל-Tili Pro
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-muted-foreground">
            {triggeredBy === "locked_coupon"
              ? "הקופון הזה זמין רק לחברי Pro. עדכנו כדי לגלות קופונים בלעדיים וחיסכון חודשי."
              : "גלו את המלא של Tili Pro עם קופונים בלעדיים, התראות חכמות ועוד."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-6">
          {/* Pricing Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Free Plan */}
            <div className="border border-border rounded-xl p-6 bg-muted/30 relative">
              <div className="mb-4">
                <h3 className="font-serif font-bold text-lg text-foreground">
                  מסלול חינמי
                </h3>
                <p className="text-xs text-muted-foreground">לנצח, ללא תשלום</p>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground">כולל:</p>
                  <ul className="mt-2 space-y-1.5">
                    {PRO_BENEFITS.filter((b) => b.included.free).map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs">
                        <Check className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{benefit.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Pro Plan */}
            <div className="border border-secondary rounded-xl p-6 bg-secondary/5 relative ring-1 ring-secondary/20">
              <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground text-xs font-bold">
                <Zap className="size-3 ml-1" aria-hidden="true" />
                מומלץ
              </Badge>

              <div className="mb-4">
                <h3 className="font-serif font-bold text-lg text-foreground">
                  Tili Pro
                </h3>

                {/* Pricing Toggle */}
                <div className="mt-2 flex items-center gap-2 bg-background rounded-full p-0.5 w-fit border border-border">
                  <button
                    type="button"
                    onClick={() => setBillingCycle("monthly")}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      billingCycle === "monthly"
                        ? "bg-secondary text-secondary-foreground"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    חודשי
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle("annual")}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      billingCycle === "annual"
                        ? "bg-secondary text-secondary-foreground"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    שנתי
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-primary">
                    {billingCycle === "monthly" ? monthlyPrice : annualPrice}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    / {billingCycle === "monthly" ? "חודש" : "שנה"}
                  </span>
                </div>
                {billingCycle === "annual" && (
                  <Badge variant="outline" className="mt-2 text-xs text-secondary border-secondary/30">
                    {annualSavings}
                  </Badge>
                )}
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground">כולל את כל החינמי, בתוספת:</p>
                  <ul className="mt-2 space-y-1.5">
                    {PRO_BENEFITS.filter((b) => b.included.pro && !b.included.free).map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs">
                        <Check className="size-4 text-secondary mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{benefit.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* All Benefits Grid */}
          <div className="bg-muted/30 border border-border rounded-xl p-5">
            <h4 className="text-sm font-semibold text-foreground mb-3">
              השוואה מלאה
            </h4>
            <div className="space-y-2">
              {PRO_BENEFITS.map((benefit, i) => (
                <div key={i} className="flex items-center justify-between gap-4 text-sm py-1.5 px-2 hover:bg-muted/50 rounded-md transition-colors">
                  <span className="text-muted-foreground">{benefit.text}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-foreground">
                      {benefit.included.free ? (
                        <Check className="size-4 text-primary" aria-hidden="true" />
                      ) : (
                        <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
                      )}
                    </span>
                    <span className="text-xs font-medium text-secondary">
                      {benefit.included.pro ? (
                        <Check className="size-4 text-secondary" aria-hidden="true" />
                      ) : (
                        <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trust & Guarantee */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-sm text-foreground">
            <p className="text-xs text-muted-foreground mb-2">
              <strong>ביטחון מלא:</strong> ניתן לבטל בכל עת ללא עלויות נוספות. לא נדרש מספר כרטיס אשראי.
            </p>
          </div>
        </div>

        <DialogFooter className="flex-col-reverse sm:flex-row gap-2 sm:gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="rounded-full"
          >
            חזרה
          </Button>
          <Button
            type="button"
            onClick={handleUpgradeClick}
            disabled={isProcessing}
            className="rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2"
          >
            {isProcessing ? (
              "טוען..."
            ) : (
              <>
                <span>שדרגו ל-Pro</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
