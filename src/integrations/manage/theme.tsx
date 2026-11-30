/**
 * Light and dark mode for the dashboard. Every dashboard has the switch in its
 * top bar; the choice is the person's, kept in this browser for this site.
 *
 * The site's theme already defines both palettes (`:root, .light` and `.dark`),
 * and the frame, the kit and the pages draw only with its tokens, so a mode is
 * one class on <html>: the dark palette then also reaches dialogs, drawers and
 * toasts, which render outside the frame. Until the person chooses, the
 * dashboard has the site's own mode: light on a light site, dark on a dark
 * one. Leaving the dashboard for the site puts the site's mode back.
 *
 * The contrast fixes (contrast.ts) are per palette: a switch clears the
 * previous palette's fixes and checks the new one.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { clearReadableColors, ensureReadableColors } from "./contrast";
import { t } from "./i18n";
import { Hint } from "./kit/ui/tooltip";

export type ManageMode = "light" | "dark";

const STORAGE_KEY = "wvc-admin-theme";

function savedMode(): ManageMode | null {
    try {
        const value = window.localStorage.getItem(STORAGE_KEY);
        return value === "light" || value === "dark" ? value : null;
    } catch {
        return null;
    }
}

function saveMode(mode: ManageMode): void {
    try {
        window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
        // A browser that keeps nothing still switches for this visit.
    }
}

/** The site's own mode: dark when its <html> carries the dark class. */
function siteMode(root: HTMLElement): ManageMode {
    return root.classList.contains("dark") ? "dark" : "light";
}

function apply(root: HTMLElement, mode: ManageMode): void {
    clearReadableColors(root);
    root.classList.toggle("dark", mode === "dark");
    root.classList.toggle("light", mode === "light");
    root.style.colorScheme = mode;
    const changed = ensureReadableColors(root);
    if (changed.length) console.info(`[manage] adjusted for contrast (${mode}):`, changed.join(", "));
}

/**
 * The dashboard's mode and its switch. Applied for as long as the frame is
 * mounted; on unmount <html> gets back the classes and colour scheme the site
 * had.
 */
export function useManageMode(): { mode: ManageMode; toggle: () => void } {
    const [mode, setMode] = useState<ManageMode>("light");
    const current = useRef<ManageMode>("light");
    const site = useRef<{ dark: boolean; light: boolean; scheme: string } | null>(null);

    useEffect(() => {
        if (typeof document === "undefined") return;
        const root = document.documentElement;
        site.current = {
            dark: root.classList.contains("dark"),
            light: root.classList.contains("light"),
            scheme: root.style.colorScheme,
        };
        const initial = savedMode() ?? siteMode(root);
        apply(root, initial);
        current.current = initial;
        setMode(initial);
        return () => {
            const before = site.current;
            if (!before) return;
            clearReadableColors(root);
            root.classList.toggle("dark", before.dark);
            root.classList.toggle("light", before.light);
            root.style.colorScheme = before.scheme;
        };
    }, []);

    const toggle = useCallback(() => {
        const next: ManageMode = current.current === "dark" ? "light" : "dark";
        apply(document.documentElement, next);
        saveMode(next);
        current.current = next;
        setMode(next);
    }, []);

    return { mode, toggle };
}

/** The top bar's switch: shows the mode it switches to. */
export function ModeSwitch({ mode, onToggle }: { mode: ManageMode; onToggle: () => void }) {
    const next = mode === "dark" ? "light" : "dark";
    const label = next === "dark" ? t("Switch to dark mode") : t("Switch to light mode");
    return (
        <Hint label={label}>
            <button
                type="button"
                onClick={onToggle}
                aria-label={label}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius)] text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-11 pointer-coarse:w-11"
            >
                {next === "dark" ? <Moon className="h-4 w-4" aria-hidden /> : <Sun className="h-4 w-4" aria-hidden />}
            </button>
        </Hint>
    );
}

