"use client";

import React, { useEffect, useState } from "react";
import { Link } from "../components/common/Link";
import { WvcLogo } from "../integrations/wordpress/WvcLogo";
import { MenuProvider, useMenu, MenuItem } from "../integrations/wordpress/WordPressMenuProvider";
import { Button } from "../components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../components/ui/drawer";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "../components/ui/navigation-menu";
import { Menu, X, ChevronDown } from "lucide-react";

interface RecursiveSubMenuProps {
  items: MenuItem[];
  level?: number;
}

function RecursiveSubMenu({ items, level = 1 }: RecursiveSubMenuProps) {
  if (!items || items.length === 0) return null;

  return (
    <ul className={`grid gap-1 min-w-[190px] ${level > 1 ? "pr-3 border-r border-border" : "p-1.5"}`}>
      {items.map((subItem, idx) => {
        const hasChildren = subItem.children && subItem.children.length > 0;
        return (
          <li key={subItem.id || `sub-${level}-${idx}`} data-index={idx}>
            <NavigationMenuLink asChild>
              <Link
                to={subItem.href || "#"}
                className="block rounded-md px-3 py-1.5 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {subItem.label}
              </Link>
            </NavigationMenuLink>
            {hasChildren && subItem.children && (
              <RecursiveSubMenu items={subItem.children} level={level + 1} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

function HeaderMenuConsumer() {
  const { menuItems, loading } = useMenu();

  const fallbackLinks: MenuItem[] = [
    { id: "fallback-places", label: "מקומות", href: "#places" },
    { id: "fallback-rate", label: "דירוג האתר", href: "#rate" },
    { id: "fallback-feedback", label: "משוב", href: "#feedback" },
  ];

  const itemsToRender = (menuItems && menuItems.length > 0) ? menuItems : (!loading ? fallbackLinks : []);

  if (loading) {
    return (
      <div className="flex items-center gap-3" aria-hidden="true">
        <div className="h-8 w-16 bg-muted animate-pulse rounded-md" />
        <div className="h-8 w-20 bg-muted animate-pulse rounded-md" />
        <div className="h-8 w-14 bg-muted animate-pulse rounded-md" />
      </div>
    );
  }

  return (
    <NavigationMenu viewport={false} className="max-w-none">
      <NavigationMenuList className="flex items-center gap-6 list-none p-0 m-0">
        {itemsToRender.map((item, i) => {
          const hasChildren = item.children && item.children.length > 0;

          return (
            <NavigationMenuItem key={item.id || `menu-item-${i}`} data-index={i}>
              {hasChildren && item.children ? (
                <>
                  <NavigationMenuTrigger className="bg-transparent text-foreground hover:text-primary hover:bg-transparent data-[state=open]:bg-transparent px-2 py-1 text-base font-medium h-auto shadow-none focus-visible:ring-ring">
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="bg-card text-card-foreground border border-border rounded-md shadow-md p-2">
                    <RecursiveSubMenu items={item.children} />
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink asChild>
                  <Link
                    to={item.href || "#"}
                    className="relative text-foreground text-base font-medium transition-colors hover:text-primary py-1 px-1 group focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none rounded-sm inline-block"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 left-0 h-[2px] bg-primary scale-x-0 origin-right transition-transform duration-180 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                  </Link>
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

interface MobileDrawerMenuProps {
  items: MenuItem[];
  level?: number;
}

function MobileDrawerMenu({ items, level = 0 }: MobileDrawerMenuProps) {
  if (!items || items.length === 0) return null;

  return (
    <ul className={`flex flex-col gap-1 list-none p-0 m-0 ${level > 0 ? "pr-4 mt-1 border-r border-border/80" : ""}`}>
      {items.map((item, idx) => {
        const hasChildren = item.children && item.children.length > 0;
        return (
          <li key={item.id || `mob-${level}-${idx}`} data-index={idx} className="flex flex-col">
            <DrawerClose asChild>
              <Link
                to={item.href || "#"}
                className="flex items-center justify-between py-2.5 px-3 rounded-md text-foreground font-medium text-base hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <span>{item.label}</span>
                {hasChildren && <ChevronDown className="size-4 text-muted-foreground" aria-hidden="true" />}
              </Link>
            </DrawerClose>
            {hasChildren && item.children && (
              <MobileDrawerMenu items={item.children} level={level + 1} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

function MobileMenuConsumer() {
  const { menuItems, loading } = useMenu();

  const fallbackLinks: MenuItem[] = [
    { id: "fallback-places", label: "מקומות", href: "#places" },
    { id: "fallback-rate", label: "דירוג האתר", href: "#rate" },
    { id: "fallback-feedback", label: "משוב", href: "#feedback" },
  ];

  const items = (menuItems && menuItems.length > 0) ? menuItems : (!loading ? fallbackLinks : []);

  if (loading) {
    return (
      <div className="flex flex-col gap-2 p-4" aria-hidden="true">
        <div className="h-9 w-full bg-muted animate-pulse rounded-md" />
        <div className="h-9 w-full bg-muted animate-pulse rounded-md" />
        <div className="h-9 w-full bg-muted animate-pulse rounded-md" />
      </div>
    );
  }

  return (
    <nav aria-label="ניווט מובייל" className="px-4 py-2">
      <MobileDrawerMenu items={items} />
    </nav>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
          if (path === "/" || path === window.location.pathname) {
            hash = "#" + hashPart;
          }
        }

        if (hash && hash !== "#") {
          const element = document.querySelector(hash);
          if (element) {
            e.preventDefault();
            const headerOffset = 68;
            const top = element.getBoundingClientRect().top + window.pageYOffset - headerOffset;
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
      id="header"
      data-nav="light"
      dir="rtl"
      className={`sticky top-0 z-50 w-full bg-background transition-shadow duration-200 ${
        scrolled ? "shadow-sm border-b border-border" : "border-b border-border/40"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" aria-label="Tili - דף הבית" className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none rounded-sm">
            <WvcLogo className="h-12 w-auto" />
          </Link>
        </div>

        <div className="hidden md:flex items-center justify-center flex-1 pr-10">
          <MenuProvider menu_id="16">
            <HeaderMenuConsumer />
          </MenuProvider>
        </div>

        <div className="flex md:hidden items-center">
          <Drawer direction="right">
            <DrawerTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground hover:bg-accent"
                aria-label="פתח תפריט ניווט"
              >
                <Menu className="size-6" aria-hidden="true" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-card text-card-foreground border-l border-border h-full flex flex-col">
              <DrawerHeader className="flex items-center justify-between border-b border-border px-4 py-4">
                <DrawerTitle className="text-lg font-semibold text-foreground">
                  ניווט ראשי
                </DrawerTitle>
                <DrawerClose asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-foreground"
                    aria-label="סגור תפריט"
                  >
                    <X className="size-5" aria-hidden="true" />
                  </Button>
                </DrawerClose>
              </DrawerHeader>
              <div className="flex-1 overflow-y-auto py-2">
                <MenuProvider menu_id="16">
                  <MobileMenuConsumer />
                </MenuProvider>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </section>
  );
}