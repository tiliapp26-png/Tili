/**
 * The dashboard's one toast area, on the site's theme tokens. The generated
 * dashboard entry renders it once; pages and plugin providers never render
 * their own, so a toast shows once whatever plugins sit behind a page.
 */
import { Toaster } from "sonner";

/** The dashboard's toast area: bottom right, theme tokens, one per dashboard. */
export function ManageToaster() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center gap-3 rounded-[var(--radius)] border border-border bg-card px-4 py-3 text-sm text-card-foreground shadow-lg",
          title: "font-medium",
          description: "text-muted-foreground",
          error: "border-destructive/50",
          success: "border-primary/50",
        },
      }}
    />
  );
}

