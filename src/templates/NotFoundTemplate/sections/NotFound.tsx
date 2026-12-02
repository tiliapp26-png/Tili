import React from "react";
import { Search } from "lucide-react";
import { Link } from "../../../components/common/Link";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";

declare const WVC: { homeUrl: string } | undefined;
declare const wvcClient: { isShop?: () => boolean } | undefined;

export default function NotFound() {
  const homeUrl = typeof WVC !== "undefined" && WVC.homeUrl ? WVC.homeUrl : "/";
  const isShopSite =
    typeof wvcClient !== "undefined" &&
    typeof wvcClient.isShop === "function" &&
    wvcClient.isShop();

  return (
    <section
      id="not-found-template-section"
      data-nav="light"
      className="relative flex min-h-[70vh] items-center justify-center bg-background px-4 py-20 text-foreground md:py-28"
      dir="rtl"
    >
      <div className="mx-auto w-full max-w-2xl text-center">
        <span className="mb-3 inline-block font-sans text-sm font-semibold tracking-wide text-primary">
          שגיאה 404
        </span>

        <h1 className="mb-4 font-sans text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          העמוד שחיפשת לא נמצא
        </h1>

        <p className="mx-auto mb-10 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          נראה שהמסלול או המקום שניסית להגיע אליו אינו קיים או שעבר למיקום חדש.
          אפשר לחפש יעד חדש באתר או לחזור לדף הבית.
        </p>

        <div className="mx-auto mb-10 max-w-md rounded-lg border border-border bg-card p-6 shadow-xs sm:p-8">
          <form
            method="get"
            action={homeUrl}
            className="flex flex-col gap-3 sm:flex-row"
            role="search"
          >
            {isShopSite && (
              <input type="hidden" name="post_type" value="product" />
            )}

            <div className="relative flex-1">
              <label htmlFor="search-input-404" className="sr-only">
                חיפוש באתר
              </label>
              <Input
                id="search-input-404"
                type="search"
                name="s"
                placeholder="חיפוש מסלול, מסעדה או אטרקציה..."
                className="h-11 w-full bg-background pr-4 pl-4 text-foreground placeholder:text-muted-foreground"
                required
              />
            </div>

            <Button
              type="submit"
              className="inline-flex h-11 items-center justify-center gap-2 px-6"
            >
              <Search className="size-4" aria-hidden="true" />
              <span>חיפוש</span>
            </Button>
          </form>
        </div>

        <div>
          <Button asChild variant="outline" className="h-11 px-6">
            <Link to="/">חזרה לדף הבית</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}