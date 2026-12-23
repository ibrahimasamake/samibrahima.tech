"use client";

import { ArrowRight, Languages, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localeOf, localePath, mainNavFor, otherLanguagePath, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const strip = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);

function isActive(pathname: string, href: string) {
  const path = strip(pathname);
  const target = strip(href);
  return path === target || path.startsWith(`${target}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const locale = localeOf(pathname);
  const d = t(locale);
  const mainNav = mainNavFor(locale);
  const home = localePath(locale, "/");
  const other = otherLanguagePath(pathname);
  const start = localePath(locale, "/start-a-project/");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const toggle = toggleRef.current;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[border-color] duration-300",
        scrolled || open ? "border-border" : "border-transparent",
      )}
    >
      {/* Blur lives on its own layer: backdrop-filter on <header> would trap the fixed mobile menu inside it. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 transition-[background-color] duration-300",
          scrolled || open ? "bg-bg/85 backdrop-blur-xl" : "bg-transparent",
        )}
      />
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo locale={locale} />

        <nav aria-label={d.menu.main} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                      active ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                    {active && <span aria-hidden className="absolute inset-x-3.5 -bottom-0.5 h-px bg-accent" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={other}
            hrefLang={locale === "fr" ? "en" : "fr"}
            lang={locale === "fr" ? "en" : "fr"}
            aria-label={d.language.switchLabel}
            title={d.language.switchLabel}
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 font-mono text-xs font-medium text-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <Languages className="size-4" aria-hidden />
            {d.language.short}
          </a>
          <ThemeToggle locale={locale} />
          <Link
            href={start}
            className={cn(buttonVariants({ size: "sm" }), "ml-2 hidden sm:inline-flex")}
          >
            {d.startProject}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-fg hover:bg-surface-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? d.menu.close : d.menu.open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={d.menu.label}
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-border bg-bg lg:hidden"
        >
          <nav aria-label={d.menu.mobile} className="container-page py-6">
            <ul className="grid gap-1">
              {[{ label: d.home, href: home }, ...mainNav].map((item) => {
                const active = item.href === home ? strip(pathname) === strip(home) : isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-4 text-lg",
                        active ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2 hover:text-fg",
                      )}
                    >
                      {item.label}
                      <ArrowRight className="size-4 opacity-50" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href={start} className={cn(buttonVariants({ size: "lg" }), "mt-6 w-full")}>
              {d.startProject}
            </Link>
            <a
              href={other}
              hrefLang={locale === "fr" ? "en" : "fr"}
              lang={locale === "fr" ? "en" : "fr"}
              className="mt-3 flex items-center justify-center gap-2 rounded-full border border-border px-4 py-3 text-sm text-muted hover:text-fg"
            >
              <Languages className="size-4" aria-hidden /> {d.language.switchTo}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
