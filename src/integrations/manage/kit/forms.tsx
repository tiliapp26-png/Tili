/**
 * Form helpers of the admin kit. No <form> element: the site's validator wraps
 * every <form> in its generic form provider, so editors are <div>s with
 * controlled inputs and <button type="button">s that call the plugin's api.
 */
import { t } from "../i18n";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "../../../lib/utils";
import { MANAGE_BASE, currentManageLocation, navigateTo, subscribeManageLocation } from "../router";
import { Input } from "./controls";
import { ConfirmDialog } from "./overlays";

/* ----------------------------------------------------------- useFormState */

/** Per-field error messages for the current values; an empty object when valid. */
export type Validator<T> = (values: T) => Partial<Record<keyof T & string, string>>;

/** An editor's state: values, dirtiness, and per-field errors shown once a field is touched. */
export function useFormState<T extends Record<string, any>>(initial: T, validate?: Validator<T>) {
  const [values, setValues] = useState<T>(initial);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [baseline, setBaseline] = useState<string>(() => JSON.stringify(initial));
  const initialRef = useRef(initial);

  // Re-seed when the initial record changes (a different item opened).
  useEffect(() => {
    const json = JSON.stringify(initial);
    if (json !== JSON.stringify(initialRef.current)) {
      initialRef.current = initial;
      setValues(initial);
      setTouched({});
      setBaseline(json);
    }
  }, [initial]);

  const errors = useMemo(() => (validate ? validate(values) : {}), [values, validate]);
  const dirty = JSON.stringify(values) !== baseline;

  const set = useCallback(<K extends keyof T & string>(key: K, value: T[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
  }, []);
  const patch = useCallback((p: Partial<T>) => setValues((v) => ({ ...v, ...p })), []);
  const touch = useCallback((key: string) => setTouched((t) => (t[key] ? t : { ...t, [key]: true })), []);
  const touchAll = useCallback(() => {
    const all: Record<string, boolean> = {};
    Object.keys(values).forEach((k) => (all[k] = true));
    Object.keys(errors).forEach((k) => (all[k] = true));
    setTouched(all);
  }, [values, errors]);
  const reset = useCallback((next?: T) => {
    const n = next ?? initialRef.current;
    setValues(n);
    setTouched({});
    setBaseline(JSON.stringify(n));
  }, []);
  const markSaved = useCallback(() => setBaseline(JSON.stringify(values)), [values]);
  /** Error text for a field, only once it was touched. */
  const errorFor = (key: string) => (touched[key] ? (errors as Record<string, string | undefined>)[key] ?? null : null);
  const valid = Object.keys(errors).length === 0;

  return { values, set, patch, touch, touchAll, errors, errorFor, dirty, valid, reset, markSaved, setValues };
}

/* ------------------------------------------------------ leaving a page */

interface LeaveAsk {
  message: string;
  resolve: (leave: boolean) => void;
}

let leaveHost: ((ask: LeaveAsk) => void) | null = null;

/** Asks, in the page, whether to leave with unsaved changes. With no host mounted the person stays: nothing is lost. */
function askLeave(message: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (!leaveHost) resolve(false);
    else leaveHost({ message, resolve });
  });
}

/**
 * The dialog `useUnsavedGuard` asks through, drawn in the page, never a browser
 * pop-up (UX rule PU2). The dashboard frame mounts it once.
 */
export function LeaveGuardHost() {
  const [ask, setAsk] = useState<LeaveAsk | null>(null);
  useEffect(() => {
    leaveHost = (next) =>
      setAsk((open) => {
        open?.resolve(false);
        return next;
      });
    return () => {
      leaveHost = null;
    };
  }, []);
  const answer = (leave: boolean) => {
    ask?.resolve(leave);
    setAsk(null);
  };
  return (
    <ConfirmDialog
      open={!!ask}
      onOpenChange={(o) => {
        if (!o) answer(false);
      }}
      title={t("Leave this page?")}
      description={ask?.message}
      confirmLabel={t("Leave without saving")}
      cancelLabel={t("Stay on this page")}
      onConfirm={() => answer(true)}
    />
  );
}

/**
 * Warns before leaving an editor with unsaved changes: a reload (the browser's
 * own prompt, which no page can replace), or a move to another dashboard
 * address (asked in the page).
 */
export function useUnsavedGuard(dirty: boolean, given?: string) {
  const message = given ?? t("You have unsaved changes. Leave anyway?");
  useEffect(() => {
    if (!dirty) return;
    const before = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = message;
    };
    // The dashboard's own address API: a guard runs outside React's render.
    const here = () => {
      const { path, search } = currentManageLocation();
      const query = search.toString();
      return MANAGE_BASE + (path === "/" ? "" : path) + (query ? "?" + query : "");
    };
    let last = here();
    let allowed: string | null = null;
    const onMove = () => {
      const now = here();
      if (now === last) return;
      if (now === allowed) {
        allowed = null;
        last = now;
        return;
      }
      // Put the address back at once (the page that is still here re-renders), then ask.
      navigateTo(last, { replace: true });
      void askLeave(message).then((leave) => {
        if (!leave) return;
        allowed = now;
        navigateTo(now);
      });
    };
    window.addEventListener("beforeunload", before);
    const off = subscribeManageLocation(onMove);
    return () => {
      window.removeEventListener("beforeunload", before);
      off();
    };
  }, [dirty, message]);
}

/* ------------------------------------------------------------ validators */

/** Whether a value looks like an email address. */
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
/** Whether a value is a 24-hour "HH:MM" time. */
export const isHM = (v: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
/** Whether a value is a "YYYY-MM-DD" date. */
export const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);

/* --------------------------------------------------------------- inputs */

export interface TimeInputProps {
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  id?: string;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

/** A time of day ("HH:MM"), in 5-minute steps. */
export function TimeInput({ value, onChange, onBlur, id, disabled, className, ariaLabel }: TimeInputProps) {
  return (
    <Input
      id={id}
      type="time"
      step={300}
      value={value ?? ""}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      className={cn("w-[7.5rem]", className)}
    />
  );
}

export interface DateInputProps {
  value: string;
  onChange: (v: string) => void;
  id?: string;
  min?: string;
  max?: string;
  className?: string;
  ariaLabel?: string;
}

/** A calendar date ("YYYY-MM-DD"). */
export function DateInput({ value, onChange, id, min, max, className, ariaLabel }: DateInputProps) {
  return (
    <Input
      id={id}
      type="date"
      value={value ?? ""}
      min={min}
      max={max}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
      className={cn("w-[10.5rem]", className)}
    />
  );
}

export interface NumberInputProps {
  value: number | null | undefined;
  onChange: (v: number | null) => void;
  onBlur?: () => void;
  id?: string;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
  /** A unit shown after the box ("min"). */
  suffix?: string;
}

/** A number, or empty (null). */
export function NumberInput({ value, onChange, onBlur, id, min, max, step, className, disabled, ariaLabel, suffix }: NumberInputProps) {
  return (
    <div className="flex items-center gap-2">
      <Input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step ?? 1}
        disabled={disabled}
        aria-label={ariaLabel}
        value={value === null || value === undefined ? "" : value}
        onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
        onBlur={onBlur}
        className={cn("w-28", className)}
      />
      {suffix ? <span className="text-sm text-muted-foreground">{suffix}</span> : null}
    </div>
  );
}

/** A colour that is data (a person's colour): a text box with a swatch of what was typed. */
export function ColorInput({ value, onChange, id }: { value: string; onChange: (v: string) => void; id?: string }) {
  return (
    <div className="flex items-center gap-2">
      <span aria-hidden className="h-8 w-8 rounded-[var(--radius)] border border-border" style={value ? { backgroundColor: value } : undefined} />
      <Input data-i18n-id="tee891" id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder="e.g. a CSS colour" className="w-40 font-mono text-base md:text-xs" />
    </div>
  );
}

/* --------------------------------------------------------- repeater */

export interface RepeaterProps<T> {
  rows: T[];
  onChange: (rows: T[]) => void;
  render: (row: T, update: (p: Partial<T>) => void, index: number) => ReactNode;
  /** A new empty row. */
  blank: () => T;
  addLabel: string;
  emptyText?: string;
}

/** A list of small sub-records, each with Remove, and a "+ Add" button. */
export function Repeater<T>({ rows, onChange, render, blank, addLabel, emptyText }: RepeaterProps<T>) {
  return (
    <div className="space-y-2">
      {rows.length === 0 && emptyText ? <p className="text-sm text-muted-foreground">{emptyText}</p> : null}
      {rows.map((row, i) => (
        <div key={i} className="flex flex-wrap items-start gap-2 rounded-[var(--radius)] border border-border p-2">
          <div className="min-w-0 flex-1">{render(row, (p) => onChange(rows.map((r, j) => (j === i ? { ...r, ...p } : r))), i)}</div>
          <button
            type="button"
            className="inline-flex min-h-6 items-center px-1 text-xs text-muted-foreground underline-offset-2 hover:text-destructive hover:underline"
            onClick={() => onChange(rows.filter((_, j) => j !== i))}
            aria-label={t("Remove row {n}", { n: i + 1 })}
          >
            {t("Remove")}
          </button>
        </div>
      ))}
      <button type="button" className="inline-flex min-h-6 items-center text-sm text-primary underline-offset-4 hover:underline" onClick={() => onChange([...rows, blank()])}>
        + {addLabel}
      </button>
    </div>
  );
}

