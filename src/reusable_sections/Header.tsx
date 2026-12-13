"use client";

import React, { useState, useEffect } from "react";
import { Link } from "@/components/common/Link";
import { Menu, PlusCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthMenuButton } from "@/components/auth/AuthMenuButton";
import { BusinessSignupModal } from "@/components/modals/BusinessSignupModal";
import { TiliLogo } from "@/components/common/TiliLogo";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import {
  MenuProvider,
  useMenu,
  type MenuItem,
} from "@/integrations/wordpress/WordPressMenuProvider";

function RecursiveSubmenu({ items }: { items: MenuItem[] }) {
  return (
    <ul className="grid min-w-[200px] gap-1 p-2 text-right dir-rtl">
      {items.map((child, i) => (
        <li key={child.id || i} data-index={i}>
          {child.children && child.children.length > 0 ? (
            <div className="space-y-1">
              <span className="block px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                {child.label}
              </span>
              <div className="pr-2 border-r border-border/60">
                <RecursiveSubmenu items={child.children} />
              </div>
            </div>
          ) : (
            <NavigationMenuLink asChild>
              <Link
                to={child.href || "#"}
                className="block rounded-md px-3 py-1.5 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {child.label}
              </Link>
            </NavigationMenuLink>
          )}
        </li>
      ))}
    </ul>
  );
}

function HeaderMenuConsumer() {
  const { menuItems, loading } = useMenu();

  if (loading) {
    return (
      <div className="flex items-center gap-2" aria-hidden="true">
        <div className="h-8 w-20 bg-muted/60 animate-pulse rounded-full" />
        <div className="h-8 w-24 bg-muted/60 animate-pulse rounded-full" />
        <div className="h-8 w-20 bg-muted/60 animate-pulse rounded-full" />
      </div>
    );
  }

  // Fallback defaults matching design specification if menuItems is empty
  const displayItems: MenuItem[] =
    menuItems && menuItems.length > 0
      ? menuItems
      : [
          { id: "1", label: "מקומות ובילויים", href: "#ספריית-מקומות" },
          { id: "2", label: "קופונים חמים", href: "#קופונים-חמים" },
          { id: "3", label: "לבעלי עסקים", href: "#הצטרפות-עסקים" },
          { id: "4", label: "שאלות נפוצות", href: "#שאלות-נפוצות-וטיפים" },
        ];

  return (
    <NavigationMenu viewport={false} className="hidden md:flex">
      <NavigationMenuList className="flex items-center gap-1">
        {displayItems.map((item, i) => (
          <NavigationMenuItem key={item.id || i} data-index={i}>
            {item.children && item.children.length > 0 ? (
              <>
                <NavigationMenuTrigger className="bg-transparent hover:bg-muted/60 text-foreground hover:text-primary rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors">
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-card text-card-foreground border border-border shadow-md rounded-xl p-1">
                  <RecursiveSubmenu items={item.children} />
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink asChild>
                <Link
                  to={item.href || "#"}
                  className="rounded-full px-3.5 py-1.5 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/60 transition-colors"
                >
                  {item.label}
                </Link>
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MobileMenuItemsList({
  items,
  onNavigate,
}: {
  items: MenuItem[];
  onNavigate: () => void;
}) {
  return (
    <ul className="flex flex-col gap-1 w-full text-right dir-rtl">
      {items.map((item, i) => (
        <li key={item.id || i} data-index={i} className="flex flex-col">
          <DrawerClose asChild>
            <Link
              to={item.href || "#"}
              onClick={onNavigate}
              className="py-2.5 px-3 rounded-lg text-base font-medium text-foreground hover:bg-muted transition-colors flex items-center justify-between"
            >
              <span>{item.label}</span>
            </Link>
          </DrawerClose>
          {item.children && item.children.length > 0 && (
            <div className="pr-4 border-r-2 border-border/80 my-1 flex flex-col gap-1">
              <MobileMenuItemsList items={item.children} onNavigate={onNavigate} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function MobileMenuConsumer({ onClose }: { onClose: () => void }) {
  const { menuItems, loading } = useMenu();

  if (loading) {
    return (
      <div className="space-y-3 py-4" aria-hidden="true">
        <div className="h-9 w-full bg-muted animate-pulse rounded-lg" />
        <div className="h-9 w-full bg-muted animate-pulse rounded-lg" />
        <div className="h-9 w-full bg-muted animate-pulse rounded-lg" />
      </div>
    );
  }

  const displayItems: MenuItem[] =
    menuItems && menuItems.length > 0
      ? menuItems
      : [
          { id: "m1", label: "מקומות ובילויים", href: "#ספריית-מקומות" },
          { id: "m2", label: "קופונים חמים", href: "#קופונים-חמים" },
          { id: "m3", label: "לבעלי עסקים", href: "#הצטרפות-עסקים" },
          { id: "m4", label: "שאלות נפוצות", href: "#שאלות-נפוצות-וטיפים" },
        ];

  return <MobileMenuItemsList items={displayItems} onNavigate={onClose} />;
}

/**
 * @param overlay  Home page only: the header floats (fixed) over the full-screen
 *                 hero and stays transparent with light text until the hero
 *                 (#hero-flight) has scrolled away.
 */
export default function Header({ overlay = false }: { overlay?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(overlay);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [businessModalOpen, setBusinessModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      if (overlay) {
        const hero = document.getElementById("hero-flight");
        setOverHero(hero ? hero.getBoundingClientRect().bottom > 96 : false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [overlay]);

  // Smooth scroll support for internal section anchors
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const target = e.target as HTMLElement;
      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;

      if (anchor) {
        const href = anchor.getAttribute("href");
        if (!href) return;

        if (href === "/#") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        let hash = "";
        if (href.startsWith("#")) {
          hash = href;
        } else if (href.startsWith("/") && href.includes("#")) {
          const [path, hashPart] = href.split("#");
          if (hashPart === "") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          if (path === "/" || path === window.location.pathname) {
            hash = "#" + hashPart;
          }
        }

        if (hash && hash !== "#") {
          const element = document.querySelector(hash);
          if (element) {
            e.preventDefault();
            const headerOffset = 80;
            const top =
              element.getBoundingClientRect().top +
              window.pageYOffset -
              headerOffset;
            window.scrollTo({ top, behavior: "smooth" });
          }
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  return (
    <section
      id="כותרת-עליונה"
      data-nav="light"
      dir="rtl"
      data-over={overlay && overHero ? "true" : undefined}
      className={`tili-header ${overlay ? "fixed inset-x-0" : "sticky"} top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-300 ${
        overlay && overHero
          ? "border-b border-transparent"
          : scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-xs"
            : "bg-background/80 backdrop-blur-xs border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
        {/* Right Flank: Logo & Verified Kosher Community Tag */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="hdr-logo flex items-center outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg py-1"
            aria-label="דף הבית של טילי"
          >
            <TiliLogo iconClassName="size-8" textClassName="font-serif text-xl font-bold text-primary" />
          </Link>

          {/* Signature Mehadrin & Jewish Leisure Tag */}
          <div className="hdr-tag hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border bg-card/70 text-xs font-medium text-foreground">
            <span
              className="size-1.5 rounded-full bg-secondary shrink-0"
              aria-hidden="true"
            />
            <span className="text-primary font-bold">Tili</span>
            <span className="text-muted-foreground">בילוי כשר ואיכותי</span>
          </div>
        </div>

        {/* Center: Navigation Menu from WordPress MenuProvider */}
        <div className="flex-1 flex justify-center">
          <MenuProvider menu_id="16">
            <HeaderMenuConsumer />
          </MenuProvider>
        </div>

        {/* Left Flank: Auth Menu, Merchant Button & Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <AuthMenuButton />

          <Button
            onClick={() => setBusinessModalOpen(true)}
            variant="secondary"
            className="hidden sm:inline-flex rounded-full font-medium px-3.5 sm:px-6 py-2 shadow-xs transition-colors hover:brightness-95 focus-visible:ring-2 focus-visible:ring-primary min-h-9 pointer-coarse:min-h-11"
          >
            <PlusCircle className="size-4 shrink-0 text-secondary-foreground" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold text-secondary-foreground">
              פרסם את העסק שלך
            </span>
          </Button>

          {/* Mobile Drawer Navigation */}
          <div className="md:hidden">
            <Drawer open={mobileOpen} onOpenChange={setMobileOpen}>
              <DrawerTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-border bg-card text-foreground hover:bg-muted"
                  aria-label="פתח תפריט ניווט"
                >
                  <Menu className="size-5" aria-hidden="true" />
                </Button>
              </DrawerTrigger>
              <DrawerContent className="bg-background text-foreground border-t border-border px-4 pb-8 pt-3 max-h-[85vh]">
                <DrawerHeader className="text-right border-b border-border/80 pb-4">
                  <div className="flex items-center justify-between">
                    <TiliLogo iconClassName="size-7" textClassName="font-serif text-lg font-bold text-primary" />
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-border bg-card text-xs text-primary font-medium">
                      <Sparkles className="size-3 text-secondary" aria-hidden="true" />
                      <span>טיולים, מסעדות ואטרקציות לפי עיר</span>
                    </div>
                  </div>
                  <DrawerTitle className="sr-only">תפריט ניווט ראשי</DrawerTitle>
                </DrawerHeader>

                <div className="py-4 overflow-y-auto">
                  <MenuProvider menu_id="16">
                    <MobileMenuConsumer onClose={() => setMobileOpen(false)} />
                  </MenuProvider>
                </div>

                <div className="pt-2 border-t border-border/80 flex flex-col gap-2">
                  <Button
                    onClick={() => {
                      setBusinessModalOpen(true);
                      setMobileOpen(false);
                    }}
                    variant="secondary"
                    className="w-full rounded-full py-2.5 text-sm font-bold text-secondary-foreground"
                  >
                    <PlusCircle className="size-4 shrink-0" aria-hidden="true" />
                    <span>פרסם את העסק שלך</span>
                  </Button>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </div>

      {/* Business Signup Modal */}
      <BusinessSignupModal open={businessModalOpen} onOpenChange={setBusinessModalOpen} />
    </section>
  );
}