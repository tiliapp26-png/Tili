/**
 * Login Page - Split-Screen Google OAuth
 * Modern two-column layout (desktop) / stacked (mobile) with RTL Hebrew
 * Uses real Tili images and design system
 */

import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";
import { AlertCircle, Loader2 } from "lucide-react";
import { ImageWithFallback, useImagePreloader } from "@/components/ui/ImageWithFallback";
import { LOGIN_CAROUSEL_IMAGES } from "@/lib/images/imageConfig";

type AuthError = "missing_config" | "auth_failed" | "network_error" | null;

// Visual showcase images (high-resolution, modest, culturally-respectful)
const SHOWCASE_IMAGES = LOGIN_CAROUSEL_IMAGES;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<AuthError>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Preload carousel images with high priority (above-fold)
  useImagePreloader(SHOWCASE_IMAGES.map((img) => img.src));

  // Check for Supabase configuration on mount
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setError("missing_config");
    }
  }, []);

  // Rotate showcase images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % SHOWCASE_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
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

  const currentImage = SHOWCASE_IMAGES[currentImageIndex];

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full bg-background overflow-hidden"
    >
      {/* Split Layout Container */}
      <div className="flex flex-col lg:flex-row h-screen">
        
        {/* ===== LEFT SIDE: VISUAL SHOWCASE (Desktop) ===== */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary/90 to-primary/80">
          
          {/* Showcase Image with Fade Transition */}
          <div className="absolute inset-0">
            {SHOWCASE_IMAGES.map((img, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  idx === currentImageIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <ImageWithFallback
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full"
                  objectFit="cover"
                  fallbackColor="primary"
                  // Performance: High priority for carousel on login (above-fold)
                  priority={true}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  width={1920}
                  height={1200}
                />
              </div>
            ))}
            
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/50 to-primary/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />
          </div>

          {/* Content Overlay */}
          <div className="relative z-10 flex flex-col justify-end p-8 sm:p-12 h-full text-white">
            
            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl font-bold font-serif leading-tight mb-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {currentImage.headline}
            </h2>

            {/* Caption */}
            <p className="text-base sm:text-lg text-white/90 mb-8 leading-relaxed max-w-sm animate-in fade-in slide-in-from-bottom-3 duration-600 delay-100">
              {currentImage.caption}
            </p>

            {/* Image Indicators */}
            <div className="flex items-center gap-2">
              {SHOWCASE_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  aria-label={`תמונה ${idx + 1}`}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === currentImageIndex
                      ? "w-8 bg-white"
                      : "w-2 bg-white/50 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            {/* Bottom Accent */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/80 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* ===== RIGHT SIDE: AUTHENTICATION (Always Visible) ===== */}
        <div className="flex-1 w-full lg:w-1/2 flex items-center justify-center px-4 py-8 bg-background">
          
          <div className="w-full max-w-sm">
            
            {/* Logo & Branding */}
            <div className="mb-10 text-center">
              <div className="mb-4 flex justify-center">
                <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-white shadow-lg">
                  <span className="text-3xl font-bold font-serif">ט</span>
                </div>
              </div>

              <h1 className="text-4xl font-bold font-serif text-foreground mb-2">
                Tili
              </h1>

              <p className="text-sm text-muted-foreground leading-relaxed">
                בילוי כשר ואיכותי בבית שמש, אשדוד ורחובות
              </p>
            </div>

            {/* Content Divider */}
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/50" />
              </div>
            </div>

            {/* Authentication Section */}
            <div className="space-y-6">
              
              {/* Error State: Missing Configuration */}
              {error === "missing_config" && (
                <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex gap-3 animate-in fade-in scale-95 duration-300">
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
                <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex gap-3 animate-in fade-in scale-95 duration-300">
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
                <div className="bg-yellow-50/10 border border-yellow-600/30 rounded-xl p-4 flex gap-3 animate-in fade-in scale-95 duration-300">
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
                <div className="bg-primary/8 border border-primary/15 rounded-xl p-4 text-sm text-foreground animate-in fade-in duration-500">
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
                className="w-full group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />

                <div className="relative bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-primary-foreground disabled:text-primary-foreground/60 font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 disabled:cursor-not-allowed shadow-sm hover:shadow-md">
                  {isLoading ? (
                    <>
                      <Loader2
                        className="size-5 animate-spin"
                        aria-hidden="true"
                      />
                      <span className="text-base">מתחיל התחברות...</span>
                    </>
                  ) : (
                    <>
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
                      <span className="text-base">המשך עם Google</span>
                    </>
                  )}
                </div>
              </button>

              {/* Account Benefits Info */}
              <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                <p className="text-xs font-semibold text-foreground/80 uppercase tracking-wider">
                  מה תקבלו עם חשבון Tili:
                </p>
                <ul className="text-xs text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">✓</span>
                    <span>חיפוש ממוקד לערים שלכם וכשרות שונות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">✓</span>
                    <span>שמירת מקומות וקופונים מועדפים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">✓</span>
                    <span>גישה לפרטים אודות נגישות ודרישות שבת</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-8 border-t border-border/50">
              <p className="text-xs text-muted-foreground text-center leading-relaxed mb-3">
                בהקלדת "המשך", אתם מאשרים את{" "}
                <a
                  href="#terms"
                  className="text-primary hover:underline transition-colors font-medium"
                >
                  תנאי השימוש
                </a>{" "}
                ו{" "}
                <a
                  href="#privacy"
                  className="text-primary hover:underline transition-colors font-medium"
                >
                  מדיניות הפרטיות
                </a>{" "}
                שלנו.
              </p>

              <p className="text-xs text-muted-foreground/60 text-center">
                Tili v3.0 • בנוי עם Supabase ו-Google OAuth
              </p>
            </div>

          </div>
        </div>

        {/* Mobile Image Showcase (Mobile Only) */}
        <div className="lg:hidden relative h-48 bg-gradient-to-br from-primary to-primary/80 overflow-hidden">
          <ImageWithFallback
            src={currentImage.src}
            alt={currentImage.alt}
            className="h-full w-full"
            objectFit="cover"
            fallbackColor="primary"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-primary/20" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-4">
            <h2 className="text-lg font-bold font-serif text-white mb-1">
              {currentImage.headline}
            </h2>
            <p className="text-xs text-white/90 line-clamp-2">
              {currentImage.caption}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
