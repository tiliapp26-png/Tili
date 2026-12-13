import { type PointerEvent, useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";
import { TuliChat, TuliMark } from "./TuliChat";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface Position {
  x: number;
  y: number;
}

interface DraggableButtonProps {
  label: string;
  bottomOffset: number;
  onClick: () => void;
  className: string;
  children: React.ReactNode;
}

function DraggableButton({
  label,
  bottomOffset,
  onClick,
  className,
  children,
}: DraggableButtonProps) {
  const [position, setPosition] = useState<Position>(() => ({
    x: 16,
    y: typeof window === "undefined" ? 120 : window.innerHeight - bottomOffset - 64,
  }));
  const drag = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    left: number;
    top: number;
    moved: boolean;
  } | null>(null);
  const ignoreClick = useRef(false);

  useEffect(() => {
    const reposition = () => setPosition((current) => ({
      x: Math.min(current.x, Math.max(8, window.innerWidth - 72)),
      y: Math.min(current.y, Math.max(8, window.innerHeight - 72)),
    }));
    window.addEventListener("resize", reposition);
    return () => window.removeEventListener("resize", reposition);
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: position.x,
      top: position.y,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const current = drag.current;
    if (!current || current.pointerId !== event.pointerId) return;
    const dx = event.clientX - current.startX;
    const dy = event.clientY - current.startY;
    if (Math.abs(dx) + Math.abs(dy) > 5) current.moved = true;
    if (!current.moved) return;
    setPosition({
      x: Math.max(8, Math.min(window.innerWidth - 72, current.left + dx)),
      y: Math.max(8, Math.min(window.innerHeight - 72, current.top + dy)),
    });
  };

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return;
    ignoreClick.current = drag.current.moved;
    drag.current = null;
  };

  return (
    <button
      type="button"
      aria-label={`${label}. אפשר לגרור את הכפתור למיקום נוח`}
      title={`${label} — גררו למיקום נוח`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={() => {
        if (ignoreClick.current) {
          ignoreClick.current = false;
          return;
        }
        onClick();
      }}
      className={className}
      style={{ left: position.x, top: position.y, touchAction: "none" }}
    >
      {children}
    </button>
  );
}

type AccessibilitySettings = {
  largeText: boolean;
  highContrast: boolean;
  focusHighlight: boolean;
  reduceMotion: boolean;
  visualAlerts: boolean;
};

const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  largeText: false,
  highContrast: false,
  focusHighlight: false,
  reduceMotion: false,
  visualAlerts: false,
};

function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem("tili_accessibility");
      return saved ? { ...DEFAULT_ACCESSIBILITY, ...JSON.parse(saved) } : DEFAULT_ACCESSIBILITY;
    } catch {
      return DEFAULT_ACCESSIBILITY;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("a11y-large-text", settings.largeText);
    root.classList.toggle("a11y-high-contrast", settings.highContrast);
    root.classList.toggle("a11y-focus-highlight", settings.focusHighlight);
    root.classList.toggle("a11y-reduce-motion", settings.reduceMotion);
    root.classList.toggle("a11y-visual-alerts", settings.visualAlerts);
    try {
      localStorage.setItem("tili_accessibility", JSON.stringify(settings));
    } catch (error) {
      console.error("Could not save accessibility preferences:", error);
    }
  }, [settings]);

  const toggle = (key: keyof AccessibilitySettings) => {
    setSettings((current) => ({ ...current, [key]: !current[key] }));
  };

  const options: { key: keyof AccessibilitySettings; label: string; description: string }[] = [
    { key: "largeText", label: "הגדלת טקסט", description: "הגדלת הטקסט והממשק" },
    { key: "highContrast", label: "ניגודיות גבוהה", description: "חיזוק הניגודיות לקריאות" },
    { key: "focusHighlight", label: "הדגשת כפתורים וקישורים", description: "מסגרת ברורה לכל אמצעי הפעולה" },
    { key: "reduceMotion", label: "הפחתת תנועה", description: "צמצום אנימציות וגלילה חלקה" },
    { key: "visualAlerts", label: "התראות חזותיות", description: "הדגשת הודעות וסטטוסים על המסך" },
  ];

  return (
    <>
      <DraggableButton
        label="אפשרויות נגישות"
        bottomOffset={window.matchMedia("(max-width: 767px)").matches ? 176 : 100}
        onClick={() => setOpen(true)}
        className="fixed z-40 flex size-12 items-center justify-center rounded-full bg-[#1f5fa8] text-white shadow-[0_8px_24px_rgba(31,95,168,0.35)] ring-2 ring-white transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
      >
        <AccessMark className="size-7" />
      </DraggableButton>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="[&>button]:left-4 [&>button]:right-auto max-h-[85dvh] max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-3xl border-border bg-card sm:max-w-md">
          <DialogHeader className="text-right">
            <DialogTitle className="flex items-center gap-2 font-serif text-2xl">
              <Eye className="size-6 text-primary" aria-hidden="true" />
              התאמות נגישות
            </DialogTitle>
            <DialogDescription>
              בחרו את ההתאמות שנוחות לכם. ההעדפות נשמרות במכשיר הזה.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            {options.map((option) => (
              <button
                key={option.key}
                type="button"
                role="switch"
                aria-checked={settings[option.key]}
                onClick={() => toggle(option.key)}
                className="flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl border border-border bg-background px-4 py-3 text-right hover:border-primary/50"
              >
                <span>
                  <span className="block font-semibold">{option.label}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{option.description}</span>
                </span>
                <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${settings[option.key] ? "bg-primary" : "bg-muted-foreground/30"}`}>
                  <span className={`absolute top-0.5 size-5 rounded-full bg-white transition-transform ${settings[option.key] ? "translate-x-0.5" : "translate-x-[22px]"}`} />
                </span>
              </button>
            ))}
          </div>
          <p className="rounded-xl bg-muted/50 p-3 text-sm text-muted-foreground">
            אין באתר תוכן שמע שמצריך כתוביות. הודעות האתר מוצגות גם כטקסט על המסך.
          </p>
          <Button
            type="button"
            variant="outline"
            className="min-h-11 rounded-full"
            onClick={() => setSettings(DEFAULT_ACCESSIBILITY)}
          >
            איפוס התאמות
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}

/** Accessibility mark: the international access figure in a rounded badge style. */
function AccessMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="9.2" r="2.1" fill="currentColor" />
      <path d="M9.5 12.6c2.2.6 4.4.9 6.5.9s4.3-.3 6.5-.9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 13.6v4.2m0 0-3 6m3-6 3 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TuliAIWidget() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <DraggableButton
        label="טולי, העוזרת החכמה"
        bottomOffset={window.matchMedia("(max-width: 767px)").matches ? 98 : 24}
        onClick={() => setOpen(true)}
        className="tuli-fab fixed z-40 flex h-14 items-center gap-2 rounded-full bg-[#2D4A2F] p-2 md:pe-5 text-[#FDFAF4] shadow-[0_10px_30px_rgba(45,74,47,0.35)] ring-1 ring-white/15 transition-transform hover:scale-[1.04] focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-white/10"><TuliMark className="size-6" /></span>
        <span className="hidden text-sm font-bold md:inline">טולי</span>
      </DraggableButton>
      <TuliChat open={open} onOpenChange={setOpen} />
    </>
  );
}

/** On phones, the first screen of the home page belongs to the search box: the floating
 *  buttons step aside there and come back as soon as the visitor scrolls. */
function useClearHeroOnMobile() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setHidden(mq.matches && window.location.pathname === "/" && window.scrollY < 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    mq.addEventListener("change", update);
    window.addEventListener("popstate", update);
    return () => {
      window.removeEventListener("scroll", update);
      mq.removeEventListener("change", update);
      window.removeEventListener("popstate", update);
    };
  }, []);
  return hidden;
}

export function FloatingTools() {
  const hidden = useClearHeroOnMobile();
  return (
    <div className={`transition-opacity duration-300 ${hidden ? "pointer-events-none opacity-0" : "opacity-100"}`} aria-hidden={hidden || undefined}>
      <AccessibilityWidget />
      <TuliAIWidget />
    </div>
  );
}
