import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, ArrowRight } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Brand } from "./Brand";
import { NAV, type NavItem, type NavChild } from "./nav";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PRACTICE, buildWhatsAppUrl } from "@/content/contact";
import { cn } from "@/lib/utils";

function ChildLink({ child, onNavigate, className, children }: {
  child: NavChild;
  onNavigate?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  if (child.kind === "extra") {
    return (
      <Link to={child.to} onClick={onNavigate} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <Link to={child.to} params={{ slug: child.slug }} onClick={onNavigate} className={className}>
      {children}
    </Link>
  );
}

function DesktopItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const panelId = useId();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const active = pathname.startsWith(item.to);
  const withImages = item.children.some((c) => c.kind === "sub" && c.image);

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <li
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) closeSoon();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link
          to={item.to}
          className={cn(
            "relative px-3 py-2 text-[0.82rem] font-medium uppercase tracking-[0.14em] transition-colors hover:text-terracotta-ink",
            active ? "text-terracotta-ink" : "text-forest-deep",
          )}
        >
          {item.label}
          <span
            className={cn(
              "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-terracotta transition-transform duration-500",
              active || open ? "scale-x-100" : "scale-x-0",
            )}
          />
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`Apri il menu ${item.label}`}
          onClick={() => setOpen((v) => !v)}
          className="-ml-2 rounded-full p-1 text-forest-deep/70 hover:text-terracotta-ink"
        >
          <ChevronDown className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")} />
        </button>
      </div>

      <div
        id={panelId}
        className={cn(
          "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 transition-all duration-300",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <div
          className={cn(
            "rounded-3xl border border-border/70 bg-popover p-3 shadow-float",
            withImages ? "w-[34rem]" : "w-80",
          )}
        >
          <ul className={cn("grid gap-1", withImages && "grid-cols-2")}>
            {item.children.map((child) => (
              <li key={child.label}>
                <ChildLink
                  child={child}
                  className="group/item flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-cream-soft focus-visible:bg-cream-soft"
                >
                  {child.kind === "sub" && child.image ? (
                    <img
                      src={child.image}
                      alt=""
                      width={56}
                      height={56}
                      loading="lazy"
                      className="size-14 shrink-0 rounded-2xl object-cover transition-transform duration-500 group-hover/item:scale-105"
                    />
                  ) : (
                    <span className="mt-1 size-2 shrink-0 self-start rounded-full bg-sage transition-colors group-hover/item:bg-terracotta" />
                  )}
                  <span className="flex flex-col">
                    <span className="font-display text-lg leading-tight text-forest-deep">{child.label}</span>
                    <span className="text-xs leading-snug text-muted-foreground">{child.short}</span>
                  </span>
                </ChildLink>
              </li>
            ))}
          </ul>
          <Link
            to={item.to}
            className="mt-2 flex items-center justify-between rounded-2xl bg-cream/60 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-cream"
          >
            Panoramica {item.label.toLowerCase()}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </li>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Apri il menu">
          <Menu className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col overflow-y-auto bg-background sm:max-w-md">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <Brand className="mb-4" />
        <Accordion type="single" collapsible className="flex-1">
          {NAV.map((item) => (
            <AccordionItem key={item.key} value={item.key}>
              <AccordionTrigger className="font-display text-2xl font-normal text-forest-deep hover:no-underline">
                {item.label}
              </AccordionTrigger>
              <AccordionContent>
                <ul className="grid gap-1 pl-1">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <ChildLink
                        child={child}
                        onNavigate={close}
                        className="flex flex-col rounded-xl px-3 py-2 hover:bg-cream-soft"
                      >
                        <span className="text-base font-medium text-forest-deep">{child.label}</span>
                        <span className="text-xs text-muted-foreground">{child.short}</span>
                      </ChildLink>
                    </li>
                  ))}
                  <li>
                    <Link
                      to={item.to}
                      onClick={close}
                      className="block px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta-ink"
                    >
                      Panoramica →
                    </Link>
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-6 grid gap-3">
          <Button asChild variant="hero" size="lg">
            <Link to="/primo-colloquio/richiedi" onClick={close}>
              Richiedi un primo colloquio
            </Link>
          </Button>
          <Button asChild variant="soft" size="lg">
            <a href={PRACTICE.phoneHref}>Chiama {PRACTICE.phoneDisplay}</a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-500",
        scrolled ? "border-b border-border/60 bg-background/85 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <a
        href="#contenuto"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Vai al contenuto
      </a>
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-500 md:px-8",
          scrolled ? "h-20" : "h-24",
        )}
      >
        <Brand />
        <nav aria-label="Principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <DesktopItem key={item.key} item={item} />
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="hero" className="hidden md:inline-flex">
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              Prenota su WhatsApp
            </a>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
