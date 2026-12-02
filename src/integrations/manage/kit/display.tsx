/**
 * Display parts of the admin kit: a menu of secondary actions, a hover hint, a
 * loading placeholder and a person's avatar. Built on the kit's copies of the
 * site's shadcn dropdown menu, tooltip, skeleton and avatar.
 */
import { t } from "../i18n";
import { ChevronLeft, MoreHorizontal } from "lucide-react";
import { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../../../lib/utils";
import { IconButton } from "./controls";
import { Avatar as UiAvatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Skeleton as UiSkeleton } from "./ui/skeleton";
import { Tooltip as UiTooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

export interface ActionMenuItem {
  /** What the item says ("Move", "Cancel booking"). */
  label: string;
  /** Runs when the item is chosen. */
  onSelect?: () => void;
  /** A dashboard address to open instead ("/admin/bookings/12"); list it only when `useCanOpen()` allows the page. */
  to?: string;
  /** A lucide icon drawn before the label. */
  icon?: ReactNode;
  /** A destructive action: drawn in the destructive colour, last, after a separator. */
  destructive?: boolean;
  disabled?: boolean;
}

export interface ActionMenuProps {
  items: ActionMenuItem[];
  /** The accessible name of the default "..." button ("Actions for booking 12"). */
  label?: string;
  /** A trigger of your own instead of the "..." button. */
  trigger?: ReactElement;
  align?: "start" | "center" | "end";
}

/** A row's or a page's secondary actions behind one "..." button; destructive ones last, after a separator. */
export function ActionMenu({ items, label: given, trigger, align = "end" }: ActionMenuProps) {
  const label = given ?? t("More actions");
  const navigate = useNavigate();
  const plain = items.filter((i) => !i.destructive);
  const danger = items.filter((i) => i.destructive);
  const entry = (i: ActionMenuItem) => (
    <DropdownMenuItem
      key={i.label}
      disabled={i.disabled}
      onSelect={() => (i.to ? navigate(i.to) : i.onSelect?.())}
      className={cn("gap-2", i.destructive && "text-destructive focus:text-destructive")}
    >
      {i.icon}
      {i.label}
    </DropdownMenuItem>
  );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {trigger ?? (
          <IconButton label={label}>
            <MoreHorizontal className="h-4 w-4" aria-hidden />
          </IconButton>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align}>
        {plain.map(entry)}
        {plain.length && danger.length ? <DropdownMenuSeparator /> : null}
        {danger.map(entry)}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export interface TooltipProps {
  /** The hint: a few words. */
  content: ReactNode;
  /** The element it explains (an icon button); it must take a ref. */
  children: ReactElement;
  side?: "top" | "right" | "bottom" | "left";
}

/** A short hint on hover and keyboard focus, for an icon button's meaning; never the only place a fact is shown. */
export function Tooltip({ content, children, side = "top" }: TooltipProps) {
  return (
    <TooltipProvider delayDuration={500}>
      <UiTooltip delayDuration={500}>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent side={side}>{content}</TooltipContent>
      </UiTooltip>
    </TooltipProvider>
  );
}

export interface StepTrailProps {
  /** The steps' names, in order. */
  steps: string[];
  /** The step shown now, counted from 1. */
  current: number;
  /** Goes one step back; shown on a phone beside the short trail. */
  onBack?: () => void;
  /** Opens a done step again (counted from 1); absent = done steps are not links. */
  onStep?: (step: number) => void;
}

/**
 * The numbered trail of a job done in steps (UX rule ST1): the whole trail on
 * wider screens; on a phone one line, "Step 2 of 4 · Details", with Back, that
 * opens the whole trail when tapped.
 */
export function StepTrail({ steps, current, onBack, onStep }: StepTrailProps) {
  const [all, setAll] = useState(false);
  const name = steps[current - 1] ?? "";
  return (
    <nav aria-label={t("Steps")}>
      <div className="flex items-center gap-1 @min-[600px]:hidden">
        {onBack && current > 1 ? (
          <IconButton label={t("Back")} onClick={onBack}>
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </IconButton>
        ) : null}
        <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className="min-h-6 text-left text-sm font-medium">
          {t("Step {n} of {total} · {name}", { n: current, total: steps.length, name })}
        </button>
      </div>
      <ol className={cn("flex-wrap items-center gap-x-3 gap-y-1 text-sm", all ? "mt-2 flex" : "hidden @min-[600px]:flex")}>
        {steps.map((step, i) => {
          const n = i + 1;
          const label = t("{n}. {label}", { n, label: step });
          return (
            <li key={step} aria-current={n === current ? "step" : undefined} className={n === current ? "font-semibold text-foreground" : "text-muted-foreground"}>
              {onStep && n < current ? (
                <button type="button" onClick={() => onStep(n)} className="min-h-6 underline-offset-2 hover:text-foreground hover:underline">
                  {label}
                </button>
              ) : (
                label
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export interface SkeletonProps {
  /** Its size and shape, in Tailwind classes ("h-4 w-32", "h-24 w-full"). */
  className?: string;
}

/** A grey placeholder in the shape of content that is loading, where a spinner would make the page jump. */
export function Skeleton({ className }: SkeletonProps) {
  return <UiSkeleton aria-hidden className={className} />;
}

export interface AvatarProps {
  /** The person's name: the initials when there is no picture, and the picture's alt text. */
  name: string;
  /** A picture URL a route returned. */
  src?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const AVATAR_SIZE = { sm: "h-6 w-6 text-[10px]", md: "h-8 w-8 text-xs", lg: "h-12 w-12 text-base" } as const;

/** A person's picture, or their initials on the theme's muted colour. */
export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const initials =
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("") || "?";
  return (
    <UiAvatar className={cn(AVATAR_SIZE[size], className)}>
      {src ? <AvatarImage src={src} alt={name} /> : null}
      <AvatarFallback className="bg-muted font-medium text-muted-foreground">{initials}</AvatarFallback>
    </UiAvatar>
  );
}

