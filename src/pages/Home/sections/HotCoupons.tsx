"use client";

import React, { useEffect, useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  MapPin,
  Sparkles,
  Tag,
  Ticket,
  Bookmark,
  Lock,
  Loader2,
} from "lucide-react";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { A11y, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/a11y";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ImageWithFallback, useImagePreloader, useSmartImagePreload } from "@/components/ui/ImageWithFallback";
import { COUPONS_IMAGES } from "@/lib/images/imageConfig";
import { getSavedItems, subscribeToSavedItems, toggleSaved } from "@/lib/storage/savedItems";
import { useAuth } from "@/lib/auth/authContext";
import { revealCoupon } from "@/lib/services/api";
import { FreeBadge, ProBadge } from "@/components/auth/AuthMenuButton";
import { useFreeCoupons } from "@/lib/billing/freeCoupons";

interface CouponItem {
  id: string;
  name: string;
  city: string;
  deal: string;
  validity: string;
  image: {
    src: string;
    srcset: string;
    sizes: string;
    alt: string;
  };
}

const couponsData: CouponItem[] = [
  {
    id: "coupon-1",
    name: "פארק משחקים לדוגמה",
    city: "בית שמש",
    deal: "1+1 בכניסה",
    validity: "בתוקף עד 31.12",
    image: {
      src: COUPONS_IMAGES.coupon_playpark.src,
      srcset: COUPONS_IMAGES.coupon_playpark.src,
      sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
      alt: COUPONS_IMAGES.coupon_playpark.alt,
    },
  },
  {
    id: "coupon-2",
    name: "מסעדה לדוגמה א׳",
    city: "בית שמש",
    deal: "20% הנחה למשפחה",
    validity: "תקף בימים א׳-ה׳",
    image: {
      src: COUPONS_IMAGES.coupon_restaurant_a.src,
      srcset: COUPONS_IMAGES.coupon_restaurant_a.src,
      sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
      alt: COUPONS_IMAGES.coupon_restaurant_a.alt,
    },
  },
  {
    id: "coupon-3",
    name: "חוות חיות לדוגמה",
    city: "רחובות",
    deal: "כרטיס ילד שני חינם",
    validity: "בתוקף עד סוף החודש",
    image: {
      src: COUPONS_IMAGES.coupon_animal_farm.src,
      srcset: COUPONS_IMAGES.coupon_animal_farm.src,
      sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
      alt: COUPONS_IMAGES.coupon_animal_farm.alt,
    },
  },
  {
    id: "coupon-4",
    name: "מרכז ספא לדוגמה",
    city: "אשדוד",
    deal: '50 ש"ח הנחה לטיפול',
    validity: "בהזמנה מראש בלבד",
    image: {
      src: COUPONS_IMAGES.coupon_spa_center.src,
      srcset: COUPONS_IMAGES.coupon_spa_center.src,
      sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
      alt: COUPONS_IMAGES.coupon_spa_center.alt,
    },
  },
  {
    id: "coupon-5",
    name: "מסעדה לדוגמה ב׳",
    city: "אשדוד",
    deal: "15% הנחה למשפחות",
    validity: "חל בימים ראשונים עד חמישי",
    image: {
      src: COUPONS_IMAGES.coupon_restaurant_b.src,
      srcset: COUPONS_IMAGES.coupon_restaurant_b.src,
      sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
      alt: COUPONS_IMAGES.coupon_restaurant_b.alt,
    },
  },
  {
    id: "coupon-6",
    name: "יקב בוטיק לדוגמה",
    city: "בית שמש",
    deal: "בקבוק יין שי",
    validity: "בתיאום מראש בלבד",
    image: {
      src: COUPONS_IMAGES.coupon_winery_tasting.src,
      srcset: COUPONS_IMAGES.coupon_winery_tasting.src,
      sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
      alt: COUPONS_IMAGES.coupon_winery_tasting.alt,
    },
  },
  {
    id: "coupon-7",
    name: "חבילה משפחתית בלעדית",
    city: "בבחירתכם",
    deal: "הנחה מיוחדת לחברי VIP",
    validity: "בתוקף כל השנה",
    image: {
      src: COUPONS_IMAGES.coupon_family_deal.src,
      srcset: COUPONS_IMAGES.coupon_family_deal.src,
      sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
      alt: COUPONS_IMAGES.coupon_family_deal.alt,
    },
  },
];

function CarouselControls() {
  const swiper = useSwiper();

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="icon"
        className="size-11 rounded-full border-border bg-card text-foreground hover:bg-muted"
        aria-label="לקופון הקודם"
        onClick={() => swiper.slidePrev()}
      >
        <ChevronRight className="size-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="size-11 rounded-full border-border bg-card text-foreground hover:bg-muted"
        aria-label="לקופון הבא"
        onClick={() => swiper.slideNext()}
      >
        <ChevronLeft className="size-4" />
      </Button>
    </div>
  );
}

export default function HotCoupons() {
  const [selectedCoupon, setSelectedCoupon] = useState<CouponItem | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const [codeError, setCodeError] = useState("");
  const { user, isPro, isDemoMode, openLogin, openUpgrade } = useAuth();
  const isFree = useFreeCoupons();
  const [savedCouponIds, setSavedCouponIds] = useState<string[]>(() =>
    getSavedItems().filter((saved) => saved.type === "coupon").map((saved) => saved.id)
  );

  useEffect(() => subscribeToSavedItems(() => {
    setSavedCouponIds(getSavedItems().filter((saved) => saved.type === "coupon").map((saved) => saved.id));
  }), []);

  // Performance: Only preload first 2 coupons (visible in carousel)
  // Load rest with low priority (idle time)
  const visibleCoupons = couponsData.slice(0, 2);
  const restCoupons = couponsData.slice(2);

  useImagePreloader(visibleCoupons.map((coupon) => coupon.image.src));
  useSmartImagePreload(restCoupons.map((coupon) => coupon.image.src), {
    priority: "low",
    delay: 2000,
  });

  const bannerItem: CouponItem = {
    id: "coupon-featured-deal",
    name: "דיל השבוע למשפחה — בית שמש",
    city: "בית שמש",
    deal: "40% הנחה",
    validity: "תוקף ההטבה: עד סוף החודש הנוכחי",
    image: {
      src: "/images/topics/coupon-featured-banner.svg",
      srcset: "/images/topics/coupon-featured-banner.svg",
      sizes: "(max-width: 640px) 400px, (max-width: 1024px) 600px, 800px",
      alt: "איור משפחתי מקורי של טיול בטבע",
    },
  };

  // Signed out → sign-in; a Pro-only coupon without Pro → upgrade dialog; otherwise reveal the code from the server.
  const handleOpenDialog = async (item: CouponItem) => {
    if (!user) return openLogin("coupon");
    if (!isPro && !isFree(item.id)) return openUpgrade("locked_coupon");
    setSelectedCoupon(item);
    setCopiedCode(false);
    setCode(null);
    setCodeError("");
    if (isDemoMode) { setCode("DEMO-1234"); return; }
    const res = await revealCoupon(item.id);
    if (res.code) setCode(res.code);
    else if (res.error === "pro_required") { setSelectedCoupon(null); openUpgrade("locked_coupon"); }
    else setCodeError("לא הצלחנו לטעון את הקוד. נסו שוב בעוד רגע.");
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2400);
    } catch {
      setCopiedCode(false); // clipboard blocked: the code stays visible and selectable
    }
  };

  return (
    <section
      id="קופונים-חמים"
      data-nav="light"
      dir="rtl"
      className="relative overflow-x-clip border-t border-border bg-background py-16 text-foreground md:py-24"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="size-3.5 text-secondary" />
              <span>חיסכון לכל המשפחה</span>
            </div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              קופונים חמים שאסור לפספס
            </h2>
            <p className="mt-2 max-w-2xl text-base text-muted-foreground sm:text-lg">
              הטבות בלעדיות שנבדקו ואושרו עבור גולשי Tili — פשוט מציגים בבית העסק ונהנים מהנחה במקום.
            </p>
          </div>
        </div>

        {/* Featured Weekly Deal Banner */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-secondary/30 bg-card shadow-md">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="relative min-h-[180px] sm:min-h-[220px] lg:col-span-5 overflow-hidden bg-muted">
              <ImageWithFallback
                src={bannerItem.image.src}
                alt={bannerItem.image.alt}
                className="h-full w-full"
                objectFit="contain"
                fallbackColor="primary"
                sizes={bannerItem.image.sizes}
                fetchPriority="auto"
                loading="lazy"
                decoding="async"
                width={1000}
                height={400}
              />
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground shadow-sm">
                  <Tag className="size-3.5" />
                  <span>דיל השבוע למשפחה</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-7 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <MapPin className="size-3.5 text-primary" />
                  <span>{bannerItem.city}</span>
                  <span className="text-border">•</span>
                  <span>בד&quot;ץ מהדרין</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-foreground sm:text-3xl">
                  חבילת בילוי משפחתית מלאה בבית שמש ב-40% הנחה
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  כניסה משולבת לפארק האתגרים, ארוחת צהריים משפחתית בכשרות בד&quot;ץ מהדרין ופעילות יצירה לילדים — הכל בשובר אחד מרוכז.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-4">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="size-4 text-primary" />
                  <span>תוקף ההטבה: עד סוף החודש הנוכחי</span>
                </div>
                <Button
                  onClick={() => void handleOpenDialog(bannerItem)}
                  className="rounded-full bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 shadow-sm"
                >
                  {isPro || isFree(bannerItem.id) ? <Ticket className="size-4" /> : <Lock className="size-4" aria-hidden="true" />}
                  <span>{isPro || isFree(bannerItem.id) ? "למימוש ההטבה המרכזית" : "פתיחת דיל השבוע עם Pro"}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Section Intro with custom Swiper nav buttons */}
        <div className="mt-12 flex items-center justify-between animation-fade-in">
          <div className="flex items-center gap-2">
            <Ticket className="size-5 text-primary" />
            <span className="font-serif text-xl font-bold text-foreground">
              עוד קופונים שווים באזורכם
            </span>
          </div>
        </div>

        {/* Edge-peeking Horizontal Swiper Rail */}
        <div className="mt-6 -mx-4 px-4 sm:-mx-6 sm:px-6">
          <Swiper
            modules={[Navigation, A11y]}
            slidesPerView={1.15}
            spaceBetween={18}
            grabCursor
            breakpoints={{
              540: {
                slidesPerView: 2.1,
                spaceBetween: 18,
              },
              768: {
                slidesPerView: 2.6,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3.1,
                spaceBetween: 22,
              },
            }}
            a11y={{
              prevSlideMessage: "הקופון הקודם",
              nextSlideMessage: "הקופון הבא",
            }}
            className="pb-4"
          >
            {couponsData.map((item, i) => (
              <SwiperSlide key={item.id} data-index={i} className="h-auto animation-fade-in-staggered">
                <Card className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/60 bg-card p-0 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-lg animation-hover-lift">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                    <ImageWithFallback
                      src={item.image.src}
                      alt={item.image.alt}
                      className="h-full w-full"
                      objectFit="contain"
                      fallbackColor="primary"
                      sizes={item.image.sizes}
                      loading="lazy"
                      fetchPriority="low"
                      decoding="async"
                      width={400}
                      height={300}
                      aspectRatio="4/3"
                    />
                    <div className="absolute left-3 top-3 z-10">{isFree(item.id) ? <FreeBadge /> : <ProBadge />}</div>
                    {/* Gold Ribbon discount tag pinned to top right */}
                    <div className="absolute top-3 right-3 z-10">
                      <Badge
                        variant="secondary"
                        className="rounded-full bg-secondary font-bold text-secondary-foreground shadow-xs animation-glow-hover"
                      >
                        {item.deal}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="size-3.5 text-primary" />
                        <span>{item.city}</span>
                      </div>
                      <h4 className="mt-1.5 font-serif text-lg font-bold text-foreground">
                        {item.name}
                      </h4>
                    </div>

                    <div className="mt-4 border-t border-border/60 pt-3">
                      <div className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="size-3.5 text-primary" />
                        <span>{item.validity}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => void handleOpenDialog(item)}
                          variant="default"
                          className="min-h-11 flex-1 rounded-full bg-primary font-medium text-primary-foreground hover:bg-primary/90 animation-hover-lift"
                        >
                          {isPro || isFree(item.id) ? <Ticket className="size-4" /> : <Lock className="size-4" aria-hidden="true" />}
                          <span>{isPro || isFree(item.id) ? "קבלת קופון" : "פתיחה עם Pro"}</span>
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="size-11 shrink-0 rounded-full"
                          aria-label={savedCouponIds.includes(item.id) ? `הסר את ${item.name} מהשמורים` : `שמור את ${item.name}`}
                          aria-pressed={savedCouponIds.includes(item.id)}
                          onClick={() => toggleSaved(item.id, "coupon", item.name, { image: item.image.src, city: item.city, subtitle: item.deal })}
                        >
                          <Bookmark className={`size-4 ${savedCouponIds.includes(item.id) ? "fill-current text-primary" : ""}`} aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}

            {/* Custom Bottom Slider Controls */}
            <div className="mt-6 flex justify-center">
              <CarouselControls />
            </div>
          </Swiper>
        </div>
      </div>

      {/* Accessible Voucher Dialog */}
      <Dialog
        open={Boolean(selectedCoupon)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedCoupon(null);
            setCopiedCode(false);
          }
        }}
      >
        <DialogContent
          className="max-w-md border-border bg-card p-6 text-card-foreground text-right"
          dir="rtl"
        >
          {selectedCoupon && (
            <>
              <DialogHeader className="text-right sm:text-right">
                <div className="mb-1 inline-flex w-fit items-center gap-1 rounded-full bg-secondary/20 px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                  <Tag className="size-3 text-secondary" />
                  <span>קופון בלעדי למשתמשי Tili</span>
                </div>
                <DialogTitle className="font-serif text-2xl font-bold text-foreground">
                  {selectedCoupon.deal}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  עבור {selectedCoupon.name} • {selectedCoupon.city}
                </DialogDescription>
              </DialogHeader>

              <div className="my-3 space-y-4">
                {/* Code Box */}
                <div className="rounded-lg border-2 border-dashed border-secondary/60 bg-muted/50 p-4 text-center">
                  <span className="text-xs font-medium text-muted-foreground">
                    הציגו את הקוד הבא בקופה / בעת ההזמנה:
                  </span>
                  <div className="mt-2 flex items-center justify-center gap-3">
                    {code ? (
                      <span dir="ltr" className="select-all font-mono text-2xl font-bold tracking-widest text-primary">{code}</span>
                    ) : codeError ? (
                      <span role="alert" className="text-sm text-destructive">{codeError}</span>
                    ) : (
                      <Loader2 className="size-6 animate-spin text-primary" aria-label="טוען קוד" />
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!code}
                      onClick={() => code && handleCopyCode(code)}
                      className="rounded-md border-border bg-card hover:bg-muted"
                      aria-label="העתקת קוד קופון"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="size-4 text-primary" />
                          <span className="text-xs">הועתק</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-4" />
                          <span className="text-xs">העתק</span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Validity terms */}
                <div className="rounded-md bg-background p-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5 font-medium text-foreground">
                    <Calendar className="size-3.5 text-primary" />
                    <span>{selectedCoupon.validity}</span>
                  </div>
                  <p className="mt-1">
                    אין כפל מבצעים והנחות. ההטבה באחריות בית העסק בלבד ובכפוף לזמינות המלאי.
                  </p>
                </div>
              </div>

              <div className="mt-2 flex justify-end">
                <Button
                  onClick={() => setSelectedCoupon(null)}
                  className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  הבנתי, תודה!
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}