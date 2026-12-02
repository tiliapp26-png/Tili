/**
 * Login Page - Google OAuth
 * Clean, modern RTL (Hebrew) login interface for Tili
 * Uses Supabase for authentication
 */

import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";
import { AlertCircle, Loader2 } from "lucide-react";

type AuthError = "missing_config" | "auth_failed" | "network_error" | null;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<AuthError>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Check for Supabase configuration on mount
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setError("missing_config");
    }
  }, []);

  /**
   * Handle Google OAuth sign-in
   */
  const handleGoogleSignIn = async () => {
    if (!isSupabaseConfigured || !supabase) {
      setError("missing_config");
      return;
    }

    setIsLoading(true);
    setError(null);
    setErrorMessage("");

    try {
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      });

      if (authError) {
        console.error("OAuth error:", authError);
        setError("auth_failed");
        setErrorMessage(
          authError.message || "התחברות עם Google נכשלה. נסו שוב."
        );
      }
      // If successful, user will be redirected by Supabase
    } catch (err: any) {
      console.error("Sign in error:", err);
      setError("network_error");
      setErrorMessage(
        err?.message || "שגיאת רשת. בדקו את החיבור שלכם ונסו שוב."
      );
    } finally {
      // Keep loading state if redirect is happening
      // Only clear if error occurred
      if (error) {
        setIsLoading(false);
      }
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full bg-gradient-to-b from-background via-background to-muted/30 flex items-center justify-center px-4 py-8"
    >
      {/* Background decorative element */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      {/* Login Card Container */}
      <div className="relative w-full max-w-md z-10">
        {/* Card */}
        <div className="bg-card text-card-foreground rounded-2xl shadow-lg border border-border/80 overflow-hidden">
          {/* Header Section */}
          <div className="px-6 sm:px-8 pt-8 pb-6 text-center border-b border-border/50 bg-gradient-to-b from-muted/50 to-transparent">
            {/* Logo / Branding */}
            <div className="mb-4 flex justify-center">
              <div className="inline-flex items-center justify-center size-12 rounded-xl bg-primary/10 text-primary">
                <span className="text-2xl font-bold font-serif">ט</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold font-serif text-foreground mb-2">
              Tili
            </h1>

            {/* Subtitle */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              בילוי כשר ואיכותי בבית שמש, אשדוד ורחובות
            </p>
          </div>

          {/* Body Section */}
          <div className="px-6 sm:px-8 py-8 space-y-6">
            {/* Error State: Missing Configuration */}
            {error === "missing_config" && (
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex gap-3">
                <AlertCircle className="size-5 text-destructive shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 text-sm">
                  <p className="font-semibold text-destructive mb-1">
                    הגדרה חסרה
                  </p>
                  <p className="text-destructive/80 text-xs leading-relaxed">
                    אנא הגדירו את משתנים הסביבה VITE_SUPABASE_URL ו-VITE_SUPABASE_ANON_KEY כדי להמשיך.
                  </p>
                  <p className="text-destructive/60 text-xs mt-2">
                    לפרטים נוספים, ראו את SUPABASE_SETUP.md בתיקייה הראשית.
                  </p>
                </div>
              </div>
            )}

            {/* Error State: Authentication Failed */}
            {error === "auth_failed" && (
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex gap-3">
                <AlertCircle className="size-5 text-destructive shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <p className="font-semibold text-destructive text-sm mb-1">
                    התחברות נכשלה
                  </p>
                  <p className="text-destructive/80 text-xs">
                    {errorMessage}
                  </p>
                </div>
              </div>
            )}

            {/* Error State: Network Error */}
            {error === "network_error" && (
              <div className="bg-yellow-50/10 border border-yellow-600/30 rounded-xl p-4 flex gap-3">
                <AlertCircle className="size-5 text-yellow-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <p className="font-semibold text-yellow-600 text-sm mb-1">
                    שגיאת רשת
                  </p>
                  <p className="text-yellow-600/80 text-xs">
                    {errorMessage}
                  </p>
                </div>
              </div>
            )}

            {/* Information Message */}
            {!error && (
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-sm text-foreground">
                <p className="leading-relaxed">
                  הירשמו או התחברו עם חשבון Google שלכם כדי להתחיל בחיפוש מקומות כשרים ומיוחדים.
                </p>
              </div>
            )}

            {/* Google Sign-In Button */}
            <button
              onClick={handleGoogleSignIn}
              disabled={isLoading || error === "missing_config"}
              aria-label="סימן פנימה עם Google"
              className="w-full relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

              <div className="relative bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-primary-foreground disabled:text-primary-foreground/60 font-medium py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 disabled:cursor-not-allowed">
                {isLoading && (
                  <Loader2
                    className="size-5 animate-spin"
                    aria-hidden="true"
                  />
                )}
                {!isLoading && (
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    {/* Google Logo */}
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                )}

                <span className="text-base">
                  {isLoading ? "מתחיל התחברות..." : "המשך עם Google"}
                </span>
              </div>
            </button>
          </div>

          {/* Footer Section */}
          <div className="px-6 sm:px-8 py-6 border-t border-border/50 bg-muted/30">
            {/* Footer Text */}
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              בהקלדת "המשך", אתם מאשרים את{" "}
              <a
                href="#terms"
                className="text-primary hover:underline transition-colors"
              >
                תנאי השימוש
              </a>{" "}
              ו{" "}
              <a
                href="#privacy"
                className="text-primary hover:underline transition-colors"
              >
                מדיניות הפרטיות
              </a>{" "}
              שלנו.
            </p>

            {/* Version / Environment Indicator */}
            <p className="text-xs text-muted-foreground/60 text-center mt-3 pt-3 border-t border-border/30">
              Tili v3.0 • Production-Ready
            </p>
          </div>
        </div>

        {/* Mobile Responsiveness Note */}
        <p className="text-xs text-muted-foreground text-center mt-6">
          התחברות בטוחה עם Google • בנוי עם Supabase
        </p>
      </div>
    </div>
  );
}
