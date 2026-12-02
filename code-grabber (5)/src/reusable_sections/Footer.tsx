import React from "react";
import { MapPin } from "lucide-react";
import { Link } from "../components/common/Link";
import { Separator } from "../components/ui/separator";
import { MenuProvider, useMenu } from "../integrations/wordpress/WordPressMenuProvider";
import { WvcLogo } from "../integrations/wordpress/WvcLogo";

interface NavItem {
  id: string;
  label: string;
  href?: string;
  children?: NavItem[];
}

const fallbackNavItems: NavItem[] = [
  { id: "places", label: "מקומות", href: "#places" },
  { id: "rate", label: "דירוג האתר", href: "#rate" },
  { id: "feedback", label: "משוב", href: "#feedback" },
];

function FooterNavConsumer() {
  const { menuItems, loading } = useMenu();

  const itemsToRender: NavItem[] =
    !loading && menuItems && menuItems.length > 0 ? (menuItems as NavItem[]) : fallbackNavItems;

  const renderRecursive = (items: NavItem[], level = 0): React.ReactNode => (
    <ul
      role="list"
      className={
        level === 0
          ? "flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-start"
          : "mt-1 flex flex-col gap-1 pr-3"
      }
    >
      {items.map((item, index) => {
        const hasChildren = Boolean(item.children && item.children.length > 0);
        return (
          <li key={item.id} data-index={index} className="inline-flex flex-col">
            <Link
              to={item.href || "#"}
              className="text-sm font-medium text-muted-foreground transition-all duration-180 hover:text-foreground hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
            >
              {item.label}
            </Link>
            {hasChildren && renderRecursive(item.children!, level + 1)}
          </li>
        );
      })}
    </ul>
  );

  return (
    <nav aria-label="ניווט תחתון" className="flex items-center">
      {renderRecursive(itemsToRender)}
    </nav>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      data-nav="light"
      dir="rtl"
      className="relative w-full bg-background text-foreground border-t border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-8 md:py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand & tagline */}
          <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-right">
            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="inline-flex items-center rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Tili דף הבית"
              >
                <WvcLogo kind="full" className="h-12 w-auto" />
              </Link>
              <span className="inline-flex items-center text-primary" aria-hidden="true">
                <MapPin className="size-4 shrink-0 text-primary" />
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-normal">
              טיולים, מסעדות ואטרקציות לפי עיר
            </p>
          </div>

          {/* Section links */}
          <div className="flex justify-center md:justify-end">
            <MenuProvider menu_id="17" className="w-full md:w-auto">
              <FooterNavConsumer />
            </MenuProvider>
          </div>
        </div>

        <Separator className="my-6 bg-border" />

        {/* Legal & copyright */}
        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-muted-foreground sm:flex-row sm:text-right">
          <p>
            © {currentYear} Tili. כל הזכויות שמורות. מדריך טיולים נגיש למשפחות וזוגות.
          </p>
          <div className="flex items-center gap-1.5 text-muted-foreground/80">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span>תוכן ומידע מקומי בישראל</span>
          </div>
        </div>
      </div>
    </footer>
  );
}