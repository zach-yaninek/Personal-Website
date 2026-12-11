"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/lib/content";

const navigation = site.nav.filter((item) => item.href !== "/");

export function SiteHeader() {
  const pathname = usePathname();

  function navigationLinks(closeMenu: boolean) {
    return navigation.map(({ href, label }) => {
      const active = pathname === href || pathname.startsWith(`${href}/`);
      const link = (
        <Link
          key={href}
          href={href}
          aria-current={active ? "page" : undefined}
          className="flex min-h-11 items-center rounded-control px-3 text-sm font-semibold text-muted hover:bg-background hover:text-foreground aria-[current=page]:bg-selected aria-[current=page]:text-foreground"
        >
          {label}
        </Link>
      );

      return closeMenu ? (
        <SheetClose key={href} asChild>{link}</SheetClose>
      ) : link;
    });
  }

  return (
    <header className="no-print sticky top-0 z-40 mt-4 flex items-center justify-between gap-3 rounded-panel border border-border bg-card px-3 py-2 md:px-5">
      <Link
        href="/"
        aria-current={pathname === "/" ? "page" : undefined}
        className="inline-flex min-h-11 items-center rounded-control px-1 text-lg font-extrabold tracking-[-0.045em] text-foreground hover:text-accent sm:text-xl"
      >
        {site.fullName}
      </Link>

      <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
        {navigationLinks(false)}
      </nav>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm" className="md:hidden">
            <MenuIcon className="size-4" aria-hidden="true" />
            Menu
          </Button>
        </SheetTrigger>
        <SheetContent side="right" aria-describedby={undefined}>
          <SheetTitle>Navigation</SheetTitle>
          <nav aria-label="Primary" className="grid gap-1">
            {navigationLinks(true)}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
