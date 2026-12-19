import { Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { isStandalone } from "@/lib/pwa/installPrompt";

/** Opens the "add Tili to your home screen" guide (/app). Hidden once Tili already runs from
 *  the home screen. `variant="header"`: compact pill, phones and small tablets only
 *  (icon only on small phones); on a computer the footer card leads here. */
export function InstallAppButton({ variant = "header", onDark = false }: { variant?: "header" | "footer"; onDark?: boolean }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => setHidden(isStandalone()), []);
  if (hidden) return null;

  if (variant === "footer") {
    return (
      <Link
        to="/app"
        className="group flex items-center gap-4 rounded-2xl bg-[#2D4A2F] p-4 text-[#FDFAF4] shadow-[0_10px_30px_rgba(45,74,47,0.2)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8963E]"
      >
        <img src="/brand/icon-192.png" alt="" width={56} height={56} className="size-14 shrink-0 rounded-[14px] shadow-md" />
        <span className="flex-1">
          <span className="block font-bold">Tili על מסך הבית</span>
          <span className="mt-0.5 block text-sm text-[#FDFAF4]/80">פותחים בלחיצה, כמו אפליקציה. ככה עושים את זה</span>
        </span>
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#C8963E] text-[#1A1A1A] transition-transform group-hover:-translate-x-1">‹</span>
      </Link>
    );
  }

  return (
    <Link
      to="/app"
      aria-label="הוספת Tili למסך הבית"
      className={`inline-flex md:hidden min-h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold ring-1 transition-colors pointer-coarse:min-h-11 pointer-coarse:min-w-11 justify-center sm:px-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8963E] ${
        onDark ? "text-[#FDFAF4] ring-white/35 hover:bg-white/10" : "text-[#2D4A2F] ring-[#2D4A2F]/20 hover:bg-[#2D4A2F]/5"
      }`}
    >
      <Smartphone className="size-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">למסך הבית</span>
    </Link>
  );
}
