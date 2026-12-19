import { useEffect, useState } from "react";
import { LoginPanel } from "@/components/auth/LoginPanel";
import { LOGIN_CAROUSEL_IMAGES } from "@/lib/images/imageConfig";
import { useAuth } from "@/lib/auth/authContext";
import { useNavigate } from "react-router-dom";

/** Full-page sign-in (/login and protected routes). Split layout: photo story + sign-in panel. */
export default function LoginPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [i, setI] = useState(0);
  const slides = LOGIN_CAROUSEL_IMAGES;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((c) => (c + 1) % slides.length), 6000);
    return () => window.clearInterval(t);
  }, [slides.length]);

  useEffect(() => {
    if (user && window.location.pathname === "/login") navigate("/", { replace: true });
  }, [user, navigate]);

  const slide = slides[i];
  return (
    <main dir="rtl" className="grid min-h-[100dvh] bg-background lg:grid-cols-2">
      <section className="flex items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-[400px] rounded-[28px] border border-border/60 bg-card p-7 shadow-[0_20px_50px_rgba(45,74,47,0.12)] sm:p-9">
          <LoginPanel />
        </div>
      </section>
      <section aria-hidden="true" className="relative hidden overflow-hidden bg-primary lg:block">
        {slides.map((s, idx) => (
          <img key={s.src} src={s.src} alt="" loading={idx === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1d311f]/85 via-[#1d311f]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-[#FDFAF4]">
          <p className="mb-3 text-sm font-semibold text-[#EBC98A]">מסעדות, טיולים ואטרקציות בכל הארץ</p>
          <h2 className="max-w-md font-serif text-4xl font-bold leading-tight">{slide.headline}</h2>
          <p className="mt-3 max-w-md text-lg text-[#FDFAF4]/85">{slide.caption}</p>
        </div>
      </section>
    </main>
  );
}
