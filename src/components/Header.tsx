"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/data/navigation";
import { navLabelKeys, uiTranslations } from "@/i18n/translations";
import { useLocale, useLocalizedRecord } from "@/i18n/I18nProvider";

const mobileMenuHrefs = new Set(["/history", "/mission", "/achievements", "/impact", "/join", "/contact"]);

export function Header() {
  const pathname = usePathname();
  const locale = useLocale();
  const mainNavigationLabel = useLocalizedRecord(uiTranslations.mainNavigation);
  const mobileMenuLabel = useLocalizedRecord(uiTranslations.mobileMenu);
  const openMenuLabel = useLocalizedRecord(uiTranslations.openMenu);
  const closeMenuLabel = useLocalizedRecord(uiTranslations.closeMenu);
  const joinLabel = useLocalizedRecord(uiTranslations.join);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const mobileMenuLinks = [
    { href: "/", labelKey: "home" },
    ...navLinks.filter((link) => mobileMenuHrefs.has(link.href)),
  ] as const;

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    firstMobileLinkRef.current?.focus();

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  return (
    <header data-i18n-skip="true" className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/[0.88] text-ivory backdrop-blur-xl">
      <div className="container-shell flex min-h-16 items-center justify-between gap-6 py-3">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-full">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ivory p-1.5">
            <img
              src="/images/logo.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="text-base font-semibold">Mysoleas.org</span>
        </Link>
        <nav aria-label={mainNavigationLabel} className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full px-3 py-2 text-sm text-ivory/[0.76] transition hover:bg-white/10 hover:text-ivory"
            >
              {navLabelKeys[link.labelKey][locale]}
            </Link>
          ))}
        </nav>
        <Link
          href="/join"
          className="focus-ring hidden rounded-full bg-copper px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-clay sm:inline-flex"
        >
          {joinLabel}
        </Link>
        <button
          type="button"
          aria-label={isMenuOpen ? closeMenuLabel : openMenuLabel}
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
          className="focus-ring inline-grid h-11 w-11 place-items-center rounded-full border border-white/[0.16] text-ivory transition hover:bg-white/10 lg:hidden"
        >
          <span className="sr-only">{isMenuOpen ? closeMenuLabel : openMenuLabel}</span>
          <span aria-hidden="true" className="grid gap-1.5">
            <span className={`block h-0.5 w-5 rounded-full bg-current transition ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 rounded-full bg-current transition ${isMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 rounded-full bg-current transition ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      <div
        className={`fixed inset-0 top-16 z-40 bg-ink/70 transition-opacity duration-300 lg:hidden ${
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isMenuOpen}
        onClick={() => setIsMenuOpen(false)}
      >
        <nav
          id="mobile-navigation"
          aria-label={mobileMenuLabel}
          className={`ml-auto h-[calc(100vh-4rem)] w-full max-w-sm border-l border-white/10 bg-ink px-5 py-6 shadow-soft transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">{mobileMenuLabel}</p>
            <button
              type="button"
              aria-label={closeMenuLabel}
              onClick={() => setIsMenuOpen(false)}
              className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-white/[0.16] text-2xl leading-none text-ivory/80 hover:bg-white/10 hover:text-ivory"
            >
              <span aria-hidden="true">x</span>
            </button>
          </div>
          <div className="mt-8 grid gap-2">
            {mobileMenuLinks.map((link, index) => (
              <Link
                key={link.href}
                ref={index === 0 ? firstMobileLinkRef : undefined}
                href={link.href}
                className="focus-ring rounded-lg border border-white/[0.10] px-4 py-3 text-base font-semibold text-ivory/84 transition hover:border-gold/50 hover:bg-white/10 hover:text-ivory"
              >
                {navLabelKeys[link.labelKey][locale]}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
