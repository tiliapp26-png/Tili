import { type FormEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Eye,
  Send,
} from "lucide-react";
import {
  FunctionsFetchError,
  FunctionsHttpError,
  FunctionsRelayError,
} from "@supabase/supabase-js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/authContext";
import { supabase } from "@/lib/supabase/client";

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
        className="fixed z-40 flex size-14 items-center justify-center rounded-full border border-white/70 bg-card text-primary shadow-xl transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
      >
        <Accessibility className="size-7" aria-hidden="true" />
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

type ChatMessage = { role: "user" | "model"; text: string };

async function getTuliErrorMessage(error: unknown): Promise<string> {
  if (error instanceof FunctionsFetchError) {
    return "לא הצלחנו להתחבר לפונקציית טולי AI. ייתכן שהיא עדיין לא נפרסה בפרויקט Supabase של האתר.";
  }
  if (error instanceof FunctionsRelayError) {
    return "שרת Supabase לא הצליח להפעיל את טולי כרגע. נסו שוב בעוד רגע.";
  }
  if (error instanceof FunctionsHttpError) {
    const response = error.context;
    if (response instanceof Response) {
      if (response.status === 404) {
        return "פונקציית טולי AI אינה פרוסה בפרויקט Supabase של האתר.";
      }
      try {
        const body: unknown = await response.clone().json();
        if (
          typeof body === "object" &&
          body !== null &&
          "error" in body &&
          typeof body.error === "string"
        ) {
          return body.error;
        }
      } catch {
        return "שירות טולי AI החזיר שגיאה. נסו שוב בעוד רגע.";
      }
    }
    return "שירות טולי AI החזיר שגיאה. נסו שוב בעוד רגע.";
  }
  return error instanceof Error ? error.message : "לא הצלחנו להתחבר עכשיו. נסו שוב.";
}

function Mascot() {
  return (
    <svg className="tuli-mascot size-9" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 7v5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="5" r="3" fill="#e7b961" />
      <rect x="7" y="12" width="34" height="28" rx="12" fill="#fffaf0" stroke="#315538" strokeWidth="2.5" />
      <path d="M7 23H3m42 0h-4" stroke="#315538" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="18" cy="25" r="2.7" fill="#315538" />
      <circle cx="30" cy="25" r="2.7" fill="#315538" />
      <path d="M19 32c3 3 7 3 10 0" stroke="#c77d62" strokeWidth="2" strokeLinecap="round" />
      <circle cx="13" cy="30" r="2" fill="#e9a593" opacity=".8" />
      <circle cx="35" cy="30" r="2" fill="#e9a593" opacity=".8" />
      <path d="M17 40v3m14-3v3" stroke="#315538" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function TuliAIWidget() {
  const { user, signInWithGoogle } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "model", text: "היי! אני טולי, העוזרת של Tili 🌿 איך אפשר לעזור לכם למצוא בילוי מתאים?" },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const endOfMessages = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessages.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || isSending) return;
    if (!user) {
      setErrorMessage("כדי לשוחח עם טולי, התחברו לחשבון Google שלכם.");
      return;
    }
    if (!supabase) {
      setErrorMessage("שירות טולי AI יפעל לאחר הגדרת Supabase ופריסת פונקציית Gemini.");
      return;
    }

    const nextMessages: ChatMessage[] = [...messages, { role: "user", text }];
    setMessages(nextMessages);
    setInput("");
    setErrorMessage("");
    setIsSending(true);

    try {
      const { data, error } = await supabase.functions.invoke<{ text: string }>("tuli-ai", {
        body: { messages: nextMessages.slice(1).slice(-12).map(({ role, text: message }) => ({ role, text: message })) },
      });
      if (error) throw error;
      if (!data?.text) throw new Error("לא התקבלה תשובה מטולי AI.");
      setMessages((current) => [...current, { role: "model", text: data.text }]);
    } catch (error) {
      console.error("Tuli AI request failed:", error);
      setErrorMessage(await getTuliErrorMessage(error));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <DraggableButton
        label="טולי AI"
        bottomOffset={window.matchMedia("(max-width: 767px)").matches ? 98 : 24}
        onClick={() => setOpen(true)}
        className="fixed z-40 flex size-16 flex-col items-center justify-center gap-0 rounded-full border-2 border-white bg-gradient-to-br from-[#dce9d3] to-[#f7e6bf] text-primary shadow-xl transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-secondary"
      >
        <Mascot />
        <span className="text-[10px] font-extrabold leading-none">טולי AI</span>
      </DraggableButton>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="[&>button]:left-4 [&>button]:right-auto !bottom-3 !left-3 !right-3 !top-auto !max-w-none !translate-x-0 !translate-y-0 flex h-[min(34rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-3xl border-border bg-card p-0 shadow-2xl sm:!bottom-6 sm:!left-auto sm:!right-6 sm:!w-[400px]">
          <DialogHeader className="border-b border-border bg-primary px-4 py-3 text-right text-primary-foreground">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-white/15">
                <Mascot />
              </span>
              <div>
                <DialogTitle className="text-lg font-bold text-primary-foreground">טולי AI</DialogTitle>
                <DialogDescription className="text-xs text-primary-foreground/80">
                  עוזרת אישית למציאת בילוי באזור שלכם
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite" aria-label="שיחת טולי AI">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === "user" ? "justify-start" : "justify-end"}`}>
                <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                  {message.text}
                </p>
              </div>
            ))}
            {isSending && <p className="text-sm text-muted-foreground" role="status">טולי חושבת...</p>}
            <div ref={endOfMessages} />
          </div>

          {errorMessage && (
            <p className="mx-4 rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive" role="alert">
              {errorMessage}
              {!user && (
                <button type="button" className="mr-2 font-bold underline" onClick={() => void signInWithGoogle()}>
                  התחברות
                </button>
              )}
            </p>
          )}

          <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-border p-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={1000}
              aria-label="הודעה לטולי AI"
              placeholder="שאלו על מסעדה, טיול או קופון..."
              className="h-11 min-w-0 flex-1 rounded-full border border-input bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button type="submit" size="icon" disabled={!input.trim() || isSending} aria-label="שליחת הודעה" className="size-11 shrink-0 rounded-full">
              <Send className="size-4" aria-hidden="true" />
            </Button>
          </form>
          <p className="px-4 pb-3 text-center text-[11px] text-muted-foreground">מופעל באמצעות Gemini, בכפוף למגבלות המסלול החינמי.</p>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function FloatingTools() {
  return (
    <>
      <AccessibilityWidget />
      <TuliAIWidget />
    </>
  );
}
