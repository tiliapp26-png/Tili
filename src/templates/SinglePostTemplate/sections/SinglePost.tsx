"use client";

import React from "react";
import {
  Calendar,
  Clock,
  User,
  Share2,
  Bookmark,
  ChevronLeft,
  ArrowRight,
  MapPin,
  CheckCircle2,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/components/common/Link";
import { PostsProvider, usePosts } from "@/integrations/wordpress/WordPressPostsProvider";
import { WP_Query } from "@/integrations/wordpress/wp_query";
import type { Post } from "@/integrations/wordpress/types";

declare const wvcClient: {
  getCurrentWPQueryParams: () => Record<string, any>;
};

function SinglePostContent() {
  const { posts, loading, error, refetch } = usePosts();

  if (loading) {
    return (
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-12 md:py-16 animate-pulse">
        <div className="h-6 w-48 bg-muted rounded-md mb-6" />
        <div className="h-12 w-3/4 bg-muted rounded-md mb-4" />
        <div className="h-6 w-1/2 bg-muted rounded-md mb-8" />
        <div className="aspect-[16/9] w-full bg-muted rounded-xl mb-10" />
        <div className="space-y-4 max-w-prose">
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-5/6" />
          <div className="h-4 bg-muted rounded w-4/6" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-16 text-center">
        <p className="text-destructive font-medium mb-4">חלה שגיאה בטעינת הכתבה</p>
        <Button variant="outline" onClick={() => refetch()}>
          נסה שוב
        </Button>
      </div>
    );
  }

  const post: Post | undefined = posts[0];

  if (!post) {
    return (
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-20 text-center">
        <h2 className="text-2xl font-serif font-bold text-foreground mb-3">הכתבה לא נמצאה</h2>
        <p className="text-muted-foreground mb-6">ייתכן שהקישור שגוי או שהכתבה הוסרה מן האתר.</p>
        <Button asChild>
          <Link to="/HomePage">חזרה לעמוד הראשי</Link>
        </Button>
      </div>
    );
  }

  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString("he-IL", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "עודכן לאחרונה";

  const authorName = post.author?.name || "מערכת Tili";
  const authorAvatar =
    post.author?.avatar?.["96"] ||
    post.author?.avatar?.["48"] ||
    post.author?.avatar?.["24"] ||
    "";

  return (
    <article className="mx-auto max-w-[960px] px-4 sm:px-6 py-10 md:py-16">
      {/* Breadcrumb Navigation */}
      <div className="mb-6">
        <Breadcrumb dir="rtl">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/HomePage">ראשי</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <ChevronLeft className="size-3.5 rotate-180" />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/HomePage">מדריכים ובילויים</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <ChevronLeft className="size-3.5 rotate-180" />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="truncate max-w-[200px] sm:max-w-xs">
                {post.title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* Prominent Title */}
      <header className="mb-8">
        {post.categories && post.categories.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {post.categories.map((cat, i) => (
              <span
                key={cat.id || i}
                data-index={i}
                className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
              >
                {cat.name}
              </span>
            ))}
          </div>
        )}

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.2] text-balance mb-5">
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6 font-normal">
            {post.excerpt.replace(/<[^>]*>?/gm, "")}
          </p>
        )}

        {/* Metadata bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-3.5 text-sm text-muted-foreground">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-2">
              <Avatar className="size-8 border border-border">
                {authorAvatar && <AvatarImage src={authorAvatar} alt={authorName} />}
                <AvatarFallback className="bg-muted text-xs">
                  {authorName.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <span className="font-medium text-foreground">{authorName}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Calendar className="size-4 text-primary" aria-hidden="true" />
              <span>{formattedDate}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock className="size-4 text-primary" aria-hidden="true" />
              <span>4 דקות קריאה</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground shadow-2xs">
              <span className="size-1.5 rounded-full bg-secondary" />
              מידע מאומת
            </span>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {post.featuredImage && (
        <div className="mb-10 overflow-hidden rounded-xl border border-border shadow-sm bg-muted/40">
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full aspect-[16/9] object-cover"
            loading="eager"
            decoding="async"
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          {post.content ? (
            <div
              className="prose prose-neutral max-w-none text-foreground leading-relaxed space-y-5 text-base sm:text-lg [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-foreground [&_h3]:mt-6 [&_h3]:mb-3 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pr-6 [&_ol]:list-decimal [&_ol]:pr-6 [&_li]:mb-1 [&_strong]:text-foreground [&_a]:text-primary [&_a]:underline-offset-4 [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          ) : (
            <div className="space-y-4 text-foreground leading-relaxed text-base sm:text-lg">
              <p>
                התוכן המלא של הכתבה יופיע כאן ברגע שיוזן במערכת. מומלץ לוודא את זמני הפעילות,
                רמת הכשרות, וההתאמה לעגלות ילדים טרם ההגעה למתחם.
              </p>
            </div>
          )}

          <Separator className="my-10" />

          {/* Author Information */}
          <Card className="border border-border bg-card shadow-2xs">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Avatar className="size-16 border-2 border-border">
                  {authorAvatar && <AvatarImage src={authorAvatar} alt={authorName} />}
                  <AvatarFallback className="bg-primary/10 text-primary text-lg font-bold">
                    {authorName.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                      נכתב ונבדק ע&quot;י
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-foreground">{authorName}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    צוות המומחים של Tili בודק עבורכם מקומות בילוי, אטרקציות וקולינריה כשרה ברחבי
                    בית שמש, אשדוד ורחובות עם דגש על איכות, משפחתיות ושמירת ערכי ההלכה.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar / Context Information */}
        <aside className="lg:col-span-4 space-y-6">
          <Card className="border border-border bg-muted/40">
            <CardContent className="p-5">
              <h3 className="font-serif text-base font-bold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                מדדי התאמה וערכים
              </h3>
              <ul className="space-y-3 text-sm text-foreground">
                <li className="flex items-center justify-between pb-2 border-b border-border/60">
                  <span className="text-muted-foreground">שמירת שבת</span>
                  <span className="font-medium text-primary">סגור בשבת וחג</span>
                </li>
                <li className="flex items-center justify-between pb-2 border-b border-border/60">
                  <span className="text-muted-foreground">אזורי שירות</span>
                  <span className="font-medium">בית שמש, אשדוד, רחובות</span>
                </li>
                <li className="flex items-center justify-between pb-2 border-b border-border/60">
                  <span className="text-muted-foreground">נגישות</span>
                  <span className="font-medium">התאמה מלאה לעגלות</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-muted-foreground">הטבות וקופונים</span>
                  <span className="font-medium text-secondary">זמינים במדריך</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border border-border bg-card">
            <CardContent className="p-5 text-center">
              <h3 className="font-serif text-base font-bold text-foreground mb-2">
                בעלי עסק באזור?
              </h3>
              <p className="text-xs text-muted-foreground mb-4">
                הצטרפו למדריך Tili והגיעו לאלפי משפחות שומרות מסורת ומהדרין.
              </p>
              <Button asChild variant="secondary" className="w-full text-xs font-semibold">
                <Link to="/HomePage">לפרסום עסק במדריך</Link>
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Related Posts Recommendation */}
      <section className="mt-16 pt-10 border-t border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground">כתבות והמלצות נוספות</h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              בילויים, טבע ומסעדות מומלצות למשפחה הדתית
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/HomePage">
              כל המדריכים
              <ArrowRight className="size-3.5 mr-1 rotate-180" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          <Card className="border border-border overflow-hidden bg-card transition-shadow hover:shadow-md">
            <div className="aspect-[16/10] bg-muted relative">
              <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
                <MapPin className="size-4 ml-1 text-primary" />
                רחובות והסביבה
              </div>
            </div>
            <CardContent className="p-4">
              <span className="text-xs text-secondary font-medium block mb-1">
                אטרקציות וטבע
              </span>
              <h3 className="font-serif text-base font-bold text-foreground mb-2 line-clamp-2">
                פינות חמד ופארקים מוצלים למשפחות בבין הזמנים
              </h3>
              <Link
                to="/HomePage"
                className="text-xs font-semibold text-primary inline-flex items-center hover:underline"
              >
                קרא עוד
                <ChevronLeft className="size-3 mr-0.5 rotate-180" />
              </Link>
            </CardContent>
          </Card>

          <Card className="border border-border overflow-hidden bg-card transition-shadow hover:shadow-md">
            <div className="aspect-[16/10] bg-muted relative">
              <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
                <MapPin className="size-4 ml-1 text-primary" />
                בית שמש
              </div>
            </div>
            <CardContent className="p-4">
              <span className="text-xs text-secondary font-medium block mb-1">
                קולינריה למהדרין
              </span>
              <h3 className="font-serif text-base font-bold text-foreground mb-2 line-clamp-2">
                מסעדות בשריות בכשרות מהודרת לאירועים ולערב זוגי
              </h3>
              <Link
                to="/HomePage"
                className="text-xs font-semibold text-primary inline-flex items-center hover:underline"
              >
                קרא עוד
                <ChevronLeft className="size-3 mr-0.5 rotate-180" />
              </Link>
            </CardContent>
          </Card>

          <Card className="border border-border overflow-hidden bg-card transition-shadow hover:shadow-md">
            <div className="aspect-[16/10] bg-muted relative">
              <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
                <MapPin className="size-4 ml-1 text-primary" />
                אשדוד
              </div>
            </div>
            <CardContent className="p-4">
              <span className="text-xs text-secondary font-medium block mb-1">
                משפחה וילדים
              </span>
              <h3 className="font-serif text-base font-bold text-foreground mb-2 line-clamp-2">
                טיילת החוף ומתחמי משחקים עם נגישות מלאה לעגלות
              </h3>
              <Link
                to="/HomePage"
                className="text-xs font-semibold text-primary inline-flex items-center hover:underline"
              >
                קרא עוד
                <ChevronLeft className="size-3 mr-0.5 rotate-180" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </article>
  );
}

export default function SinglePost() {
  const currentWPQueryParams =
    typeof wvcClient !== "undefined" && wvcClient.getCurrentWPQueryParams
      ? wvcClient.getCurrentWPQueryParams()
      : {};
  const wp_query = new WP_Query(currentWPQueryParams);

  return (
    <section
      id="single-post-template-section"
      data-nav="light"
      dir="rtl"
      className="relative bg-background text-foreground min-h-[60vh] overflow-x-clip"
    >
      <PostsProvider wp_query={wp_query}>
        <SinglePostContent />
      </PostsProvider>
    </section>
  );
}