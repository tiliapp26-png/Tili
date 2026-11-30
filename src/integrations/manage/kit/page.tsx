/**
 * The page frame every dashboard page draws: one title, one primary action
 * top-right, a one-line description, an optional back link. The sidebar and the
 * signed-in person are the dashboard frame's, not the page's.
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export interface PageProps {
  title: ReactNode;
  description?: ReactNode;
  /** The page's ONE primary action. */
  action?: ReactNode;
  /** A link back to a list page: `{ label, to: "/admin/bookings" }`. Pass it only when that page may be opened. */
  back?: { label: string; to: string };
  children: ReactNode;
  /** A line under the description (a status, a switch between related pages). */
  aside?: ReactNode;
}

/** A dashboard page: heading, one primary action top-right, description, then its content. */
export function Page({ title, description, action, back, children, aside }: PageProps) {
  return (
    <div className="space-y-4">
      {back ? (
        <Link to={back.to} className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          ← {back.label}
        </Link>
      ) : null}
      {/* One line: the title is cut with "…" and the actions never drop to a second line (UX rule PH4). */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-xl font-semibold tracking-tight @min-[600px]:text-2xl" title={typeof title === "string" ? title : undefined}>
            {title}
          </h1>
          {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
          {aside ? <div className="mt-2">{aside}</div> : null}
        </div>
        {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
      </div>
      {children}
    </div>
  );
}

