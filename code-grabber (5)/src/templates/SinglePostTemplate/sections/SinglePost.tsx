"use client";

import React from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Share2,
  Bookmark,
  ChevronRight,
  User,
} from "lucide-react";
import { Link } from "../../../components/common/Link";
import { Button } from "../../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";
import { Separator } from "../../../components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../../components/ui/breadcrumb";
import {
  PostsProvider,
  usePosts,
} from "../../../integrations/wordpress/WordPressPostsProvider";
import { WP_Query } from "../../../integrations/wordpress/wp_query";

declare const wvcClient: {
  getCurrentWPQueryParams: () => Record<string, unknown>;
};

function SinglePostContent() {
  const { posts, loading, error, refetch } = usePosts();

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-6">
        <div className="h-4 w-32 animate-pulse rounded bg-muted" />
        <div className="mt-4 h-10 w-3/4 animate-pulse rounded bg-muted" />
        <div className="mt-6 flex gap-4">
          <div className="h-5 w-24 animate-pulse rounded bg-muted" />
          <div className="h-5 w-24 animate-pulse rounded bg-muted" />
        </div>
        <div className="mt-8 aspect-[16/10] w-full animate-pulse rounded-lg bg-muted" />
        <div className="mt-8 space-y-4">
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
          <div className="h-4 w-4/6 animate-pulse rounded bg-muted" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-base text-destructive">
          לא ניתן היה לטעון את הפוסט המבוקש.
        </p>
        <Button
          onClick={() => refetch()}
          variant="outline"
          className="mt-4"
        >
          נסה שוב
        </Button>
      </div>
    );
  }

  const post = posts?.[0];

  if (!post) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-foreground">
          הפוסט לא נמצא
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          ייתכן שהתוכן הוסר או שהכתובת שונתה.
        </p>
        <div className="mt-6">
          <Button asChild variant="default">
            <Link to="/HomePage">חזרה למדריך הראשי</Link>
          </Button>
        </div>
      </div>
    );
  }

  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString("he-IL", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const authorName = post.author?.name || "צוות טילי";
  const authorAvatar =
    post.author?.avatar?.["96"] ||
    post.author?.avatar?.["48"] ||
    post.author?.avatar?.["24"] ||
    "";

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-16">
      {/* Breadcrumbs */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/HomePage">דף הבית</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="size-3.5 rotate-180" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>{post.title || "פרטי מסלול"}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Categories & Badges */}
      {post.categories && post.categories.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {post.categories.map((cat, i) => (
            <span
              key={cat.id || i}
              data-index={i}
              className="inline-flex items-center gap-1 rounded bg-muted px-2.5 py-1 text-xs font-medium text-foreground"
            >
              <MapPin className="size-3 text-primary" aria-hidden="true" />
              {cat.name}
            </span>
          ))}
        </div>
      )}

      {/* Prominent Title */}
      <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {post.title}
      </h1>

      {/* Post Metadata Strip */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6 text-sm text-muted-foreground">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Avatar className="size-8 border border-border">
              {authorAvatar ? (
                <AvatarImage src={authorAvatar} alt={authorName} />
              ) : null}
              <AvatarFallback className="bg-muted text-xs text-foreground">
                <User className="size-4" />
              </AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">{authorName}</span>
          </div>

          {formattedDate && (
            <div className="flex items-center gap-1.5">
              <Calendar className="size-4 text-muted-foreground" aria-hidden="true" />
              <time dateTime={post.date}>{formattedDate}</time>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
            <span>4 דקות קריאה</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs text-foreground"
            onClick={() => {
              if (typeof navigator !== "undefined" && navigator.share) {
                navigator.share({
                  title: post.title,
                  url: window.location.href,
                }).catch(() => {});
              }
            }}
          >
            <Share2 className="size-3.5" aria-hidden="true" />
            <span>שיתוף</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs text-foreground"
            aria-label="שמור מקום למועדפים"
          >
            <Bookmark className="size-3.5" aria-hidden="true" />
            <span>שמור</span>
          </Button>
        </div>
      </div>

      {/* Featured Image */}
      {post.featuredImage && (
        <div className="mt-8 overflow-hidden rounded-lg border border-border bg-card shadow-xs">
          <div className="relative aspect-[16/10] w-full">
            <img
              src={post.featuredImage}
              alt={post.title || "תמונת המקום או המסלול"}
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="mt-10">
        {post.content ? (
          <div
            className="prose prose-neutral max-w-none text-base leading-relaxed text-foreground [&_h2]:mt-8 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:mb-6 [&_p]:text-foreground [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pr-6 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pr-6 [&_li]:mb-2 [&_a]:text-primary [&_a]:underline hover:[&_a]:text-primary/80"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        ) : post.excerpt ? (
          <div
            className="prose prose-neutral max-w-none text-base leading-relaxed text-foreground"
            dangerouslySetInnerHTML={{ __html: post.excerpt }}
          />
        ) : (
          <p className="text-base leading-relaxed text-muted-foreground">
            תוכן הפוסט יתפרסם בקרוב. מומלץ לבקר שוב לקבלת עדכונים ומידע נגיש
            מפורט על המקום.
          </p>
        )}
      </div>

      {/* Author Box */}
      <Separator className="my-12" />

      <div className="flex flex-col gap-5 rounded-lg border border-border bg-card p-6 shadow-xs sm:flex-row sm:items-center">
        <Avatar className="size-16 shrink-0 border border-border">
          {authorAvatar ? (
            <AvatarImage src={authorAvatar} alt={authorName} />
          ) : null}
          <AvatarFallback className="bg-muted text-base font-medium text-foreground">
            {authorName.slice(0, 2)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-primary">נכתב על ידי</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-foreground">
            {authorName}
          </h3>
          <p className="mt-1 text-sm leading-normal text-muted-foreground">
            מדריכי ומבקרי התיירות של טילי בודקים ומתעדים מסלולים, מסעדות נגישות
            ומקומות בילוי מומלצים למשפחות ולזוגות ברחבי ישראל.
          </p>
        </div>

        <div className="shrink-0">
          <Button asChild variant="secondary" size="sm">
            <Link to="/HomePage">לכל ההמלצות</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export default function SinglePost() {
  const currentWPQueryParams =
    typeof wvcClient !== "undefined"
      ? wvcClient.getCurrentWPQueryParams()
      : { post_type: "post" };

  const wp_query = new WP_Query(currentWPQueryParams);

  return (
    <section
      id="single-post-template-section"
      data-nav="light"
      dir="rtl"
      className="relative min-h-[50vh] bg-background text-foreground"
    >
      <PostsProvider wp_query={wp_query}>
        <SinglePostContent />
      </PostsProvider>
    </section>
  );
}