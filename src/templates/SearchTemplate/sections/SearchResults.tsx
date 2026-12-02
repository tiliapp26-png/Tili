"use client";

import React from "react";
import { Search, MapPin, ArrowRight, ArrowLeft, Frown } from "lucide-react";
import { Link } from "../../../components/common/Link";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { PostsProvider, usePosts } from "../../../integrations/wordpress/WordPressPostsProvider";
import { WP_Query } from "../../../integrations/wordpress/wp_query";

declare const wvcClient: {
  getCurrentWPQueryParams: () => Record<string, any>;
};

function SearchConsumer() {
  const { posts, loading, error, refetch, hasNext, hasPrev, nextPage, prevPage, currentPage, totalPages, total, query } = usePosts();
  
  const searchTerm = (typeof query?.s === "string" && query.s.trim().length > 0)
    ? query.s
    : "";

  return (
    <div className="w-full">
      {/* Header with Search Query */}
      <div className="mb-10 pb-6 border-b border-border flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
            <Search className="size-4" aria-hidden="true" />
            <span>תוצאות חיפוש</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            {searchTerm ? (
              <>
                תוצאות עבור: <span className="text-primary font-extrabold">"{searchTerm}"</span>
              </>
            ) : (
              "כל התוצאות"
            )}
          </h1>
        </div>
        {!loading && total > 0 && (
          <p className="text-sm text-muted-foreground tabular-nums">
            נמצאו {total} תוצאות
          </p>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="overflow-hidden border border-border shadow-xs animate-pulse">
              <div className="aspect-[16/10] bg-muted" />
              <CardContent className="p-5 flex flex-col gap-3">
                <div className="h-6 bg-muted rounded-md w-3/4" />
                <div className="h-4 bg-muted rounded-md w-full" />
                <div className="h-4 bg-muted rounded-md w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="rounded-lg border border-border bg-card p-8 text-center max-w-lg mx-auto">
          <p className="text-foreground font-medium mb-3">אירעה שגיאה בטעינת התוצאות</p>
          <Button variant="outline" onClick={() => refetch()}>
            נסה שוב
          </Button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && posts.length === 0 && (
        <div className="rounded-xl border border-border bg-card py-16 px-6 text-center max-w-md mx-auto my-8">
          <div className="size-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 text-muted-foreground">
            <Frown className="size-6" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">לא נמצאו תוצאות</h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            לא מצאנו מקומות או מסלולים התואמים לחיפוש שלך. כדאי לנסות מונח חיפוש אחר או לחזור לדף הבית.
          </p>
          <Button asChild variant="default">
            <Link to="/">חזרה לדף הבית</Link>
          </Button>
        </div>
      )}

      {/* Results Grid */}
      {!loading && !error && posts.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {posts.map((post, i) => {
              const postUrl = post.link || "#";
              return (
                <Card
                  key={post.id}
                  data-index={i}
                  className="group overflow-hidden border border-border bg-card hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    {post.featuredImage && (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                        <img
                          src={post.featuredImage}
                          alt={post.title || "תמונת תוצאה"}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <CardContent className="p-5">
                      {post.categories && post.categories.length > 0 && (
                        <div className="flex items-center gap-1.5 text-xs text-primary font-medium mb-2.5">
                          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                          <span>{post.categories[0].name}</span>
                        </div>
                      )}
                      <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                        <Link to={postUrl} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">
                          {post.title}
                        </Link>
                      </h2>
                      {post.excerpt && (
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                          {post.excerpt.replace(/<[^>]+>/g, "")}
                        </p>
                      )}
                    </CardContent>
                  </div>
                  <div className="p-5 pt-0 border-t border-border/50 mt-4 flex items-center justify-between">
                    <Button asChild variant="link" className="p-0 h-auto font-medium text-sm">
                      <Link to={postUrl}>
                        לפרטים נוספים
                        <ArrowLeft className="size-4 mr-1 rtl:rotate-0" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              role="navigation"
              aria-label="ניווט בין עמודים"
              className="mt-12 pt-6 border-t border-border flex items-center justify-between gap-4"
            >
              <Button
                variant="outline"
                size="sm"
                onClick={() => prevPage()}
                disabled={!hasPrev}
                aria-label="לעמוד הקודם"
              >
                <ArrowRight className="size-4 ml-1" aria-hidden="true" />
                הקודם
              </Button>

              <span className="text-sm text-muted-foreground tabular-nums">
                עמוד {currentPage || 1} מתוך {totalPages}
              </span>

              <Button
                variant="outline"
                size="sm"
                onClick={() => nextPage()}
                disabled={!hasNext}
                aria-label="לעמוד הבא"
              >
                הבא
                <ArrowLeft className="size-4 mr-1" aria-hidden="true" />
              </Button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchResults() {
  const current_wp_query_params = typeof window !== "undefined" && typeof wvcClient !== "undefined"
    ? wvcClient.getCurrentWPQueryParams()
    : {};
  const wp_query = new WP_Query(current_wp_query_params);

  return (
    <section
      id="search-template-section"
      data-nav="light"
      dir="rtl"
      className="bg-background text-foreground py-12 md:py-16 px-4 md:px-6 lg:px-8 min-h-[70vh] flex flex-col justify-start"
    >
      <div className="mx-auto w-full max-w-[1240px]">
        <PostsProvider wp_query={wp_query}>
          <SearchConsumer />
        </PostsProvider>
      </div>
    </section>
  );
}