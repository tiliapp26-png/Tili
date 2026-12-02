import React from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, FileQuestion, Search } from "lucide-react";
import { Link } from "@/components/common/Link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PostsProvider, usePosts } from "@/integrations/wordpress/WordPressPostsProvider";
import { WP_Query } from "@/integrations/wordpress/wp_query";

declare global {
  interface Window {
    wvcClient?: {
      getCurrentWPQueryParams: () => Record<string, any>;
    };
  }
}

function SearchResultsContent() {
  const { posts, loading, error, refetch, hasNext, hasPrev, nextPage, prevPage, query } = usePosts();
  const searchTerm = typeof query?.s === "string" ? query.s : "";

  return (
    <div className="w-full">
      <div className="mb-10 text-right">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-primary">
          <Search className="size-3.5" aria-hidden="true" />
          <span>חיפוש באתר</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {searchTerm ? (
            <>
              תוצאות חיפוש עבור: <span className="text-primary font-bold">"{searchTerm}"</span>
            </>
          ) : (
            "תוצאות חיפוש"
          )}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          מדריך הבילויים, האטרקציות, המסעדות והקופונים הכשרים
        </p>
      </div>

      {loading && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              data-index={i}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-card p-4 shadow-xs"
            >
              <div className="aspect-[16/10] w-full animate-pulse rounded-lg bg-muted" />
              <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-muted" />
              <div className="mt-2.5 h-4 w-full animate-pulse rounded bg-muted/60" />
              <div className="mt-1.5 h-4 w-2/3 animate-pulse rounded bg-muted/60" />
            </div>
          ))}
        </div>
      )}

      {error && !loading && (
        <div className="rounded-xl border border-border bg-card p-8 text-center shadow-xs">
          <p className="text-base font-medium text-foreground">חלה שגיאה בטעינת תוצאות החיפוש.</p>
          <p className="mt-1 text-sm text-muted-foreground">אנא נסו לרענן את העמוד או לחפש שנית.</p>
          <Button variant="outline" className="mt-4" onClick={() => refetch()}>
            טען מחדש
          </Button>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-16 text-center shadow-xs">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <FileQuestion className="size-7" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-foreground">לא נמצאו תוצאות מתאימות</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            {searchTerm
              ? `לא מצאנו פריטים או מדריכים התואמים את הביטוי "${searchTerm}". כדאי לבדוק את איות המילים או לנסות לחפש במונחים כלליים יותר.`
              : "לא צוין ביטוי חיפוש או שלא נמצאו פריטים תואמים. נסו להזין מילת מפתח אחרת."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="default">
              <Link to="/">חזרה לדף הבית</Link>
            </Button>
          </div>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Card
                key={post.id}
                data-index={i}
                className="group flex flex-col overflow-hidden border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                {post.featuredImage && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <img
                      src={post.featuredImage}
                      alt={post.title || "תמונת תוצאת חיפוש"}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <CardContent className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                      {post.link ? (
                        <Link to={post.link} className="hover:underline">
                          {post.title}
                        </Link>
                      ) : (
                        post.title
                      )}
                    </h3>
                    {post.excerpt && (
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt.replace(/<[^>]+>/g, "")}
                      </p>
                    )}
                  </div>
                  {post.link && (
                    <div className="mt-5 border-t border-border pt-4">
                      <Button asChild variant="link" className="h-auto p-0 text-primary font-medium">
                        <Link to={post.link} className="inline-flex items-center gap-1.5 text-sm">
                          <span>לצפייה בפרטים</span>
                          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {(hasNext || hasPrev) && (
            <div className="mt-12 flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => prevPage()}
                disabled={!hasPrev}
                className="gap-1.5"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
                <span>הקודם</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => nextPage()}
                disabled={!hasNext}
                className="gap-1.5"
              >
                <span>הבא</span>
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchResults() {
  const current_wp_query_params =
    typeof window !== "undefined" && window.wvcClient
      ? window.wvcClient.getCurrentWPQueryParams()
      : {};

  const wp_query = new WP_Query(current_wp_query_params);

  return (
    <section
      id="search-template-section"
      data-nav="light"
      dir="rtl"
      className="relative overflow-x-clip bg-background py-16 text-foreground sm:py-20"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <PostsProvider wp_query={wp_query}>
          <SearchResultsContent />
        </PostsProvider>
      </div>
    </section>
  );
}