import { useEffect, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { ImageWithFallback, useImagePreloader } from "@/components/ui/ImageWithFallback";
import { TiliLogo } from "@/components/common/TiliLogo";
import { LOGIN_CAROUSEL_IMAGES } from "@/lib/images/imageConfig";
import { isSupabaseConfigured, supabase } from "@/lib/supabase/client";

type AuthMode = "signup" | "signin";

const SHOWCASE_IMAGES = LOGIN_CAROUSEL_IMAGES;

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>("signup");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(
    isSupabaseConfigured ? "" : "יש להגדיר את פרטי Supabase כדי להמשיך.",
  );
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useImagePreloader(SHOWCASE_IMAGES.map(({ src }) => src));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentImageIndex((current) => (current + 1) % SHOWCASE_IMAGES.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, []);

  const handleGoogleAuth = async () => {
    if (!isSupabaseConfigured || !supabase) {
      setErrorMessage("יש להגדיר את פרטי Supabase כדי להמשיך.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
          queryParams: { access_type: "offline", prompt: "consent" },
        },
      });

      if (error) {
        console.error("Google OAuth failed:", error);
        setErrorMessage("התחברות עם Google נכשלה. נסו שוב בעוד רגע.");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Google OAuth request failed:", error);
      setErrorMessage("שגיאת רשת. בדקו את החיבור ונסו שוב.");
      setIsLoading(false);
    }
  };

  const currentImage = SHOWCASE_IMAGES[currentImageIndex];

  return (
    <main dir="rtl" className="min-h-screen w-full overflow-hidden bg-background">
      <div className="flex min-h-screen flex-col lg:h-screen lg:flex-row">
        <section
          aria-label="תמונות ומידע על Tili"
          className="relative hidden min-h-0 w-1/2 overflow-hidden bg-gradient-to-br from-primary/90 to-primary/80 lg:flex"
        >
          <div className="absolute inset-0">
            {SHOWCASE_IMAGES.map((image, index) => (
              <div
                key={image.src}
                aria-hidden={index !== currentImageIndex}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentImageIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full"
                  objectFit="cover"
                  fallbackColor="primary"
                  priority
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  width={1920}
                  height={1200}
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/50 to-primary/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />
          </div>

          <div className="relative z-10 flex h-full w-full flex-col justify-end p-8 text-white sm:p-12">
            <h2
              key={`headline-${currentImageIndex}`}
              className="mb-3 animate-in fade-in slide-in-from-bottom-4 font-serif text-3xl font-bold leading-tight duration-500 sm:text-4xl"
            >
              {currentImage.headline}
            </h2>
            <p
              key={`caption-${currentImageIndex}`}
              className="mb-8 max-w-sm animate-in fade-in slide-in-from-bottom-3 text-base leading-relaxed text-white/90 delay-100 duration-500 sm:text-lg"
            >
              {currentImage.caption}
            </p>
            <div className="flex min-h-11 items-center gap-2">
              {SHOWCASE_IMAGES.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setCurrentImageIndex(index)}
                  aria-label={`הצגת תמונה ${index + 1}`}
                  aria-pressed={index === currentImageIndex}
                  className={`h-1 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                    index === currentImageIndex
                      ? "w-8 bg-white"
                      : "w-2 bg-white/50 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/80 to-transparent" />
          </div>
        </section>

        <section className="flex min-h-[calc(100dvh-12rem)] w-full flex-1 items-center justify-center bg-background px-4 py-8 lg:min-h-0 lg:w-1/2">
          <div className="w-full max-w-sm">
            <header className="mb-8 text-center">
              <div className="mb-4 flex justify-center">
                <TiliLogo
                  iconClassName="size-16"
                  textClassName="font-serif text-4xl font-bold text-foreground"
                />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                בילוי כשר ואיכותי בבית שמש, אשדוד ורחובות
              </p>
            </header>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/50" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-background px-3 text-sm text-muted-foreground">
                  {mode === "signup" ? "מצטרפים ל-Tili" : "טוב שחזרתם"}
                </span>
              </div>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-2 rounded-xl bg-muted/50 p-1" aria-label="בחירת פעולה">
                <button
                  type="button"
                  aria-pressed={mode === "signup"}
                  onClick={() => setMode("signup")}
                  className={`min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors ${
                    mode === "signup"
                      ? "bg-card text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  הרשמה
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "signin"}
                  onClick={() => setMode("signin")}
                  className={`min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors ${
                    mode === "signin"
                      ? "bg-card text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  התחברות
                </button>
              </div>

              {errorMessage ? (
                <div className="flex animate-in fade-in scale-95 gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive" role="alert">
                  <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="mb-1 font-semibold">ההתחברות אינה זמינה</p>
                    <p className="text-destructive/80">{errorMessage}</p>
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in rounded-xl border border-primary/15 bg-primary/5 p-4 text-sm leading-relaxed text-foreground duration-500">
                  {mode === "signup"
                    ? "הירשמו עם Google כדי לשמור מקומות, לגלות קופונים ולתכנן את הבילוי הבא."
                    : "התחברו עם חשבון Google שלכם כדי להמשיך בדיוק מהמקום שבו עצרתם."}
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={isLoading || !isSupabaseConfigured}
                aria-label={mode === "signup" ? "הרשמה עם Google" : "התחברות עם Google"}
                className="group relative w-full disabled:cursor-not-allowed"
              >
                <span className="absolute -inset-1 rounded-xl bg-gradient-to-r from-primary/20 to-primary/5 opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 hover:shadow-md disabled:opacity-60">
                  {isLoading ? (
                    <>
                      <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                      <span>מתחברים...</span>
                    </>
                  ) : (
                    <>
                      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>
                      <span>{mode === "signup" ? "הרשמה עם Google" : "התחברות עם Google"}</span>
                    </>
                  )}
                </span>
              </button>

              <div className="space-y-3 rounded-xl bg-muted/50 p-4">
                <p className="text-xs font-semibold tracking-wider text-foreground/80">
                  מה תקבלו עם חשבון Tili:
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 font-bold text-primary">✓</span>
                    <span>חיפוש ממוקד לערים שלכם וכשרויות שונות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 font-bold text-primary">✓</span>
                    <span>שמירת מקומות וקופונים מועדפים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 font-bold text-primary">✓</span>
                    <span>פרטים על נגישות ותכנון בילוי משפחתי</span>
                  </li>
                </ul>
              </div>
            </div>

            <footer className="mt-7 border-t border-border/50 pt-5">
              <p className="mb-2 text-center text-xs leading-relaxed text-muted-foreground">
                בהמשך הפעולה אתם מאשרים את תנאי השימוש ומדיניות הפרטיות שלנו.
              </p>
              <p className="text-center text-xs text-muted-foreground/60">
                Tili • בנוי עם Supabase ו-Google OAuth
              </p>
            </footer>
          </div>
        </section>

        <section className="relative h-48 overflow-hidden bg-gradient-to-br from-primary to-primary/80 lg:hidden" aria-label="תמונת אווירה">
          <ImageWithFallback
            src={currentImage.src}
            alt={currentImage.alt}
            className="h-full w-full"
            objectFit="cover"
            fallbackColor="primary"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-primary/20" />
          <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
            <h2 className="mb-1 font-serif text-lg font-bold">{currentImage.headline}</h2>
            <p className="line-clamp-2 text-xs text-white/90">{currentImage.caption}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
