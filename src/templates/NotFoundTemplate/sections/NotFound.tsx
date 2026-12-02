declare const WVC: { homeUrl: string } | undefined;
declare const wvcClient: { isShop?: () => boolean } | undefined;

import { Search, Home } from "lucide-react";
import { Link } from "@/components/common/Link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NotFound() {
  const searchAction = typeof WVC !== "undefined" && WVC.homeUrl ? WVC.homeUrl : "/";
  const isShopSite = typeof wvcClient !== "undefined" && typeof wvcClient.isShop === "function" && wvcClient.isShop();

  return (
    <section
      id="not-found-template-section"
      data-nav="light"
      dir="rtl"
      className="relative flex min-h-[75vh] items-center justify-center bg-background px-4 py-20 text-foreground overflow-x-clip sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
        {/* Visual 404 Indicator */}
        <span
          aria-hidden="true"
          className="font-serif text-7xl font-bold tracking-tight text-primary/20 sm:text-8xl lg:text-9xl select-none"
        >
          404
        </span>

        {/* Heading */}
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          הדף המבוקש לא נמצא
        </h1>

        {/* Short Helpful Message */}
        <p className="mt-4 text-base text-muted-foreground sm:text-lg max-w-md">
          נראה שהעמוד שהזנתם הועבר, שונה או שאינו קיים יותר. אתם מוזמנים לחפש מסלול, מסעדה כשרה או אטרקציה במנוע החיפוש שלנו, או לחזור לעמוד הראשי.
        </p>

        {/* Native WordPress Search Form */}
        <form
          method="get"
          action={searchAction}
          className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-center"
        >
          {isShopSite && (
            <input type="hidden" name="post_type" value="product" />
          )}
          <div className="relative flex-1">
            <label htmlFor="search-input" className="sr-only">
              חיפוש באתר
            </label>
            <Input
              id="search-input"
              type="search"
              name="s"
              placeholder="חיפוש אטרקציות, מסעדות, קופונים..."
              className="w-full bg-card pe-4 ps-10 text-foreground placeholder:text-muted-foreground rounded-full border-border focus-visible:border-primary"
              required
            />
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
          <Button
            type="submit"
            className="rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90 shadow-sm"
          >
            חיפוש
          </Button>
        </form>

        {/* Home Link */}
        <div className="mt-8 pt-4 border-t border-border/60 w-full max-w-xs flex justify-center">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-border bg-card px-6 text-foreground hover:bg-accent hover:text-accent-foreground"
          >
            <Link to="/">
              <Home aria-hidden="true" className="size-4 ms-2" />
              <span>חזרה לדף הבית</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}