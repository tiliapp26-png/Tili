/**
 * Overlays of the admin kit: a modal, a side drawer (full screen on a phone), a
 * confirm dialog for destructive actions and a popover. Built on the kit's copies
 * of the site's shadcn dialog, sheet, alert-dialog and popover: focus is trapped
 * and returned, Escape closes, the content is labelled.
 */
import { t } from "../i18n";
import { useState } from "react";
import type { ReactNode } from "react";
import { cn } from "../../../lib/utils";
import { Button } from "./controls";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";
import { Popover as PopoverRoot, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "./ui/sheet";

export interface ModalProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** A wider modal (forms with two columns, previews). */
  wide?: boolean;
  /** Its form has unsaved changes: closing with ×, Escape or a click outside asks first (UX rule DR2). */
  dirty?: boolean;
}

/**
 * Asks before a panel with unsaved changes closes. Closing by ×, Escape or a
 * click outside goes through `change`; the panel's own Cancel button is the
 * person's explicit choice and closes at once.
 */
function useDiscardGuard(dirty: boolean | undefined, onOpenChange: (o: boolean) => void) {
  const [asking, setAsking] = useState(false);
  const change = (o: boolean) => {
    if (!o && dirty) {
      setAsking(true);
      return;
    }
    onOpenChange(o);
  };
  const ask = (
    <ConfirmDialog
      open={asking}
      onOpenChange={setAsking}
      title={t("Discard your changes?")}
      description={t("What you changed here is not saved yet.")}
      confirmLabel={t("Discard changes")}
      cancelLabel={t("Keep editing")}
      onConfirm={() => {
        setAsking(false);
        onOpenChange(false);
      }}
    />
  );
  return { change, ask };
}

/** A centred dialog with a title, a scrolling body and a footer of actions; from the bottom of the screen on a phone. */
export function Modal({ open, onOpenChange, title, description, children, footer, wide, dirty }: ModalProps) {
  const guard = useDiscardGuard(dirty, onOpenChange);
  return (
    <>
    {guard.ask}
    <Dialog open={open} onOpenChange={guard.change}>
      <DialogContent className={cn("flex max-h-[92vh] flex-col gap-0 p-0", wide ? "sm:max-w-3xl" : "sm:max-w-lg")}>
        <div className="border-b border-border px-5 py-4 pr-12">
          <DialogTitle className="text-base">{title}</DialogTitle>
          {description ? (
            <DialogDescription className="mt-0.5">{description}</DialogDescription>
          ) : (
            <DialogDescription className="sr-only">{t("Dialog")}</DialogDescription>
          )}
        </div>
        <div className="@container flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer ? <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-5 py-3">{footer}</div> : null}
      </DialogContent>
    </Dialog>
    </>
  );
}

export interface DrawerProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** Its form has unsaved changes: closing with ×, Escape or a click outside asks first (UX rule DR2). */
  dirty?: boolean;
}

/** A side panel on wide screens, full screen on a phone: for editors opened from a list. */
export function Drawer({ open, onOpenChange, title, description, children, footer, dirty }: DrawerProps) {
  const guard = useDiscardGuard(dirty, onOpenChange);
  return (
    <>
    {guard.ask}
    <Sheet open={open} onOpenChange={guard.change}>
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-xl">
        <div className="border-b border-border px-5 py-4 pr-12">
          <SheetTitle className="text-base">{title}</SheetTitle>
          {description ? (
            <SheetDescription className="mt-0.5">{description}</SheetDescription>
          ) : (
            <SheetDescription className="sr-only">{t("Panel")}</SheetDescription>
          )}
        </div>
        <div className="@container flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer ? <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-5 py-3">{footer}</div> : null}
      </SheetContent>
    </Sheet>
    </>
  );
}

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  /** The specifics: a clash list, an erasure preview. */
  body?: ReactNode;
  /** What the button does, naming it ("Delete 3 bookings"), never a bare "Confirm" (UX rule PU1). */
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  busy?: boolean;
  onConfirm: () => void;
  confirmDisabled?: boolean;
}

/** Confirms a destructive action in a dialog that names exactly what happens. */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  body,
  confirmLabel,
  cancelLabel,
  destructive = true,
  busy,
  onConfirm,
  confirmDisabled,
}: ConfirmDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md gap-0 p-5">
        <AlertDialogTitle className="text-base">{title}</AlertDialogTitle>
        {description ? (
          <AlertDialogDescription className="mt-1">{description}</AlertDialogDescription>
        ) : (
          <AlertDialogDescription className="sr-only">{t("Confirm")}</AlertDialogDescription>
        )}
        {body ? <div className="mt-3 text-sm">{body}</div> : null}
        {/* Full-width buttons on a phone, the action on top; side by side on wider screens (UX rule PU1). */}
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <AlertDialogCancel disabled={busy} className="w-full sm:w-auto">
            {cancelLabel ?? t("Keep it")}
          </AlertDialogCancel>
          <Button className="w-full sm:w-auto" variant={destructive ? "destructive" : "primary"} busy={busy} disabled={confirmDisabled} onClick={onConfirm}>
            {confirmLabel ?? t("Confirm")}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (o: boolean) => void;
  align?: "start" | "center" | "end";
  className?: string;
}

/** A small panel opened from a button: filters, an add menu, an export choice. */
export function Popover({ trigger, children, open, onOpenChange, align = "end", className }: PopoverProps) {
  return (
    <PopoverRoot open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent align={align} sideOffset={6} className={cn("w-[calc(100vw-1.5rem)] max-w-sm", className)}>
        {children}
      </PopoverContent>
    </PopoverRoot>
  );
}

