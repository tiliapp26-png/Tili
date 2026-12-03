import { useEffect, useState } from "react";
import { ArrowRight, Bookmark, Heart, Trash2 } from "lucide-react";
import { Link } from "@/components/common/Link";
import { Button } from "@/components/ui/button";
import { TiliLogo } from "@/components/common/TiliLogo";
import {
  getSavedItems,
  removeSavedItem,
  subscribeToSavedItems,
  type SavedItem,
} from "@/lib/storage/savedItems";

export default function SavedItemsPage() {
  const [items, setItems] = useState<SavedItem[]>(getSavedItems);

  useEffect(() => subscribeToSavedItems(() => setItems(getSavedItems())), []);

  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex items-center justify-between gap-4">
          <TiliLogo />
          <Button asChild variant="outline" className="min-h-11 rounded-full">
            <Link to="/account"><ArrowRight className="ml-2 size-4" />חזרה לחשבון</Link>
          </Button>
        </header>

        <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8" dir="rtl">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Bookmark className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-serif text-2xl font-bold">המקומות והקופונים השמורים שלי</h1>
              <p className="mt-1 text-sm text-muted-foreground">{items.length} פריטים שמורים</p>
            </div>
          </div>

          {items.length === 0 ? (
            <div className="rounded-2xl bg-muted/50 px-5 py-10 text-center">
              <Heart className="mx-auto mb-3 size-8 text-muted-foreground" aria-hidden="true" />
              <h2 className="font-semibold">עוד לא שמרת פריטים</h2>
              <p className="mt-2 text-sm text-muted-foreground">פתחו פרטי מקום או קופון ולחצו על סמל הסימנייה.</p>
              <Button asChild className="mt-5 min-h-11 rounded-full">
                <Link to="/#ספריית-מקומות">לגילוי מקומות</Link>
              </Button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={`${item.type}-${item.id}`} className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-4">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{item.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.type === "place" ? "מקום" : "קופון"}</p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-11 shrink-0 text-muted-foreground hover:text-destructive"
                    aria-label={`הסרת ${item.name} מהשמורים`}
                    onClick={() => removeSavedItem(item.id)}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
