/**
 * Basic controls of the admin kit: buttons, inputs, labelled switches, fields,
 * pills, feedback states and cards. Built on the kit's copies of the site's
 * shadcn components (./ui), on the site's theme tokens only.
 */
import { t } from "../i18n";
import { Check, Copy as CopyIcon, Eye, EyeOff, Loader2 } from "lucide-react";
import { forwardRef, useId, useState } from "react";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "../../../lib/utils";
import { buttonVariants } from "./ui/button";
import { Input as ShadInput } from "./ui/input";
import { Switch } from "./ui/switch";
import { Textarea as ShadTextarea } from "./ui/textarea";
import { Hint } from "./ui/tooltip";

/* --------------------------------------------------------------- Button */

export type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive" | "outline" | "link";
export type ButtonSize = "sm" | "md" | "icon";

const VARIANT = {
  primary: "default",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  destructive: "destructive",
  link: "link",
} as const;

const SIZE = { sm: "sm", md: "default", icon: "icon" } as const;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner and disables the button while an action runs. */
  busy?: boolean;
}

/** A button: one of six variants, three sizes, with a busy state. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "secondary", size = "md", busy, disabled, children, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={cn(buttonVariants({ variant: VARIANT[variant], size: SIZE[size] }), variant === "link" && "h-auto px-0", className)}
      {...rest}
    >
      {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
      {children}
    </button>
  );
});

export interface IconButtonProps extends Omit<ButtonProps, "size" | "aria-label"> {
  /** The button's name: read by screen readers and shown as a hint on hover and keyboard focus. */
  label: string;
}

/**
 * A button that shows only an icon (its child). Its name is the screen readers'
 * label and a hint on mouse hover and keyboard focus (UX rules I1, I2): use it
 * for every icon-only button, never a bare `title`.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ label, variant = "ghost", children, ...rest }, ref) {
  return (
    <Hint label={label}>
      <Button ref={ref} variant={variant} size="icon" aria-label={label} {...rest}>
        {children}
      </Button>
    </Hint>
  );
});

/* --------------------------------------------------------------- Inputs */

/** A text input. */
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input(props, ref) {
  return <ShadInput ref={ref} {...props} />;
});

/** A multi-line text input. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea(
  { className, ...rest },
  ref,
) {
  return <ShadTextarea ref={ref} className={cn("min-h-[80px]", className)} {...rest} />;
});

const SELECT =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 pr-8 text-base shadow-xs outline-none md:text-sm " +
  "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive";

/** A native select, styled like the inputs. */
export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function Select(
  { className, children, ...rest },
  ref,
) {
  return (
    <select ref={ref} className={cn(SELECT, className)} {...rest}>
      {children}
    </select>
  );
});

/** A checkbox with its label. */
export function Checkbox({ label, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode }) {
  const id = useId();
  return (
    <label htmlFor={rest.id ?? id} className={cn("inline-flex items-center gap-2 text-sm text-foreground", className)}>
      <input
        id={rest.id ?? id}
        type="checkbox"
        className="h-4 w-4 rounded border-border accent-primary focus-visible:ring-2 focus-visible:ring-ring"
        {...rest}
      />
      <span>{label}</span>
    </label>
  );
}

export interface ToggleProps {
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  busy?: boolean;
  className?: string;
}

/** A labelled on/off switch that saves instantly; it announces its state. */
export function Toggle({ checked, onCheckedChange, label, description, disabled, busy, className }: ToggleProps) {
  const id = useId();
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <label htmlFor={id} className="block text-sm font-medium text-foreground">
          {label}
        </label>
        {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
      </div>
      <Switch id={id} checked={checked} disabled={disabled || busy} onCheckedChange={onCheckedChange} aria-label={typeof label === "string" ? label : undefined} />
    </div>
  );
}

export interface FieldProps {
  label: ReactNode;
  help?: ReactNode;
  error?: string | null;
  required?: boolean;
  children: ReactNode;
  htmlFor?: string;
  className?: string;
  /** Label left of the control (compact fields), else label above. */
  inline?: boolean;
}

/** A form field: label, the control, then the error or a help line. */
export function Field({ label, help, error, required, children, htmlFor, className, inline }: FieldProps) {
  return (
    <div className={cn(inline ? "grid grid-cols-1 gap-1 @min-[600px]:grid-cols-3 @min-[600px]:items-start @min-[600px]:gap-4" : "space-y-1", className)}>
      <label htmlFor={htmlFor} className={cn("block text-sm font-medium text-foreground", inline && "@min-[600px]:pt-2")}>
        {label}
        {required ? <span className="text-destructive"> *</span> : null}
      </label>
      <div className={cn(inline && "@min-[600px]:col-span-2", "space-y-1")}>
        {children}
        {error ? (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        ) : help ? (
          <p className="text-xs text-muted-foreground">{help}</p>
        ) : null}
      </div>
    </div>
  );
}

/** A secret value, masked by default, with a show/hide button. */
export function SecretInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={show ? "text" : "password"} className={cn("pr-10", props.className)} />
      <Hint label={show ? t("Hide value") : t("Show value")}>
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? t("Hide value") : t("Show value")}
          className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
        </button>
      </Hint>
    </div>
  );
}

/** A read-only value with a Copy button, for anything meant to be pasted elsewhere. */
export function CopyValue({ value, label }: { value: string; label?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      // Clipboard denied: the value is still selectable in the input.
    }
  };
  return (
    <div className="flex items-center gap-2">
      <Input readOnly value={value} aria-label={label} onFocus={(e) => e.currentTarget.select()} />
      <IconButton variant="outline" onClick={copy} label={done ? t("Copied") : label ? t("Copy {label}", { label }) : t("Copy value")}>
        {done ? <Check className="h-4 w-4" aria-hidden /> : <CopyIcon className="h-4 w-4" aria-hidden />}
      </IconButton>
    </div>
  );
}

/* ------------------------------------------------------------------ Pills */

export type PillTone = "muted" | "primary" | "destructive" | "outline" | "accent";

const TONE: Record<PillTone, string> = {
  muted: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary",
  destructive: "bg-destructive/10 text-destructive",
  accent: "bg-accent text-accent-foreground",
  outline: "border border-border text-foreground",
};

/** A small rounded label: a status, a count, a tag. Always text, never colour alone. */
export function Pill({ children, tone = "muted", className }: { children: ReactNode; tone?: PillTone; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium", TONE[tone], className)}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------- Feedback */

/** A loading line with a spinner. */
export function Spinner({ label }: { label?: string }) {
  return (
    <div role="status" className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
      <span>{label ?? t("Loading")}…</span>
    </div>
  );
}

/** A failed load or action, with an optional Try again. */
export function ErrorState({ title, message, onRetry }: { title?: string; message?: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="rounded-[var(--radius)] border border-destructive/40 bg-card p-6 text-card-foreground">
      <p className="font-medium">{title ?? t("Something went wrong")}</p>
      {message ? <p className="mt-1 text-sm text-muted-foreground">{message}</p> : null}
      {onRetry ? (
        <Button className="mt-4" variant="outline" onClick={onRetry}>
          {t("Try again")}
        </Button>
      ) : null}
    </div>
  );
}

export interface EmptyStateProps {
  /** "empty": nothing yet (the action creates the first one); "filtered": nothing matches (the action clears filters). */
  kind: "empty" | "filtered";
  title: string;
  description?: ReactNode;
  action?: { label: string; onClick: () => void; variant?: ButtonVariant };
  icon?: ReactNode;
}

/** An empty list: nothing here yet, or nothing matches the filters. */
export function EmptyState({ kind, title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[var(--radius)] border border-dashed border-border bg-card px-6 py-12 text-center text-card-foreground">
      {icon ? <div className="mb-3 text-muted-foreground">{icon}</div> : null}
      <p className="font-medium">{title}</p>
      {description ? <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p> : null}
      {action ? (
        <Button className="mt-4" variant={action.variant ?? (kind === "empty" ? "primary" : "outline")} onClick={action.onClick}>
          {action.label}
        </Button>
      ) : null}
    </div>
  );
}

export interface CardProps {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** A danger zone: red border and title. */
  danger?: boolean;
}

/** A titled section of a page, with actions top-right. */
export function Card({ title, description, actions, children, className, danger }: CardProps) {
  return (
    <section
      className={cn(
        "rounded-[var(--radius)] border bg-card p-4 text-card-foreground @min-[600px]:p-5",
        danger ? "border-destructive/40" : "border-border",
        className,
      )}
    >
      {title || actions ? (
        <header className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div>
            {title ? <h2 className={cn("text-base font-semibold", danger && "text-destructive")}>{title}</h2> : null}
            {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
          </div>
          {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}

export interface SaveBarProps {
  /** The Save button, and Cancel or Preview beside it. */
  children: ReactNode;
  className?: string;
}

/**
 * The Save of a page or a long card, always within reach (UX rules ED2, SE4): in
 * place on wider screens, stuck to the bottom of the screen on a phone.
 */
export function SaveBar({ children, className }: SaveBarProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-end gap-2",
        "max-sm:sticky max-sm:bottom-0 max-sm:z-20 max-sm:-mx-4 max-sm:border-t max-sm:border-border max-sm:bg-background max-sm:px-4 max-sm:py-3 max-sm:[&>*]:flex-1",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A dot of a colour that is data from the API (a person's colour); the one place a colour is inline. */
export function Swatch({ color, className }: { color: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block h-3 w-3 shrink-0 rounded-full border border-border", className)}
      style={color ? { backgroundColor: color } : undefined}
    />
  );
}

/** A keyboard key, for shortcut hints. */
export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="rounded border border-border bg-muted px-1 text-[10px] text-muted-foreground">{children}</kbd>;
}

