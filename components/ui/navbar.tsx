"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import ThemeToggle from "@/components/ui/theme-toggle";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

const ROUTES: { href: string; key: "home" | "portfolio" | "services" | "about" | "contact" }[] = [
  { href: "/", key: "home" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
];

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Closes the mobile drawer whenever the route changes (syncs with the
    // router's pathname, an external signal).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-foreground focus:text-background focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-bold"
      >
        {t.nav.skipToContent}
      </a>

      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? "bg-background/70 backdrop-blur-md border-b border-border/60"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 h-16"
        >
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 press-feedback"
            aria-label="WebliRev — home"
          >
            <svg width="26" height="26" viewBox="0 0 100 100" fill="none" aria-hidden="true">
              <path
                d="M5 15 L27 85 L40 45 L28 15 Z M40 45 L53 85 L65 45 L53 15 L40 45 Z M65 45 L78 85 L95 15 L78 15 Z"
                className="fill-foreground"
              />
            </svg>
            <span
              className="font-bold tracking-tight text-lg text-foreground"
              style={{ fontFamily: headingFont }}
            >
              WebliRev
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-1 text-sm font-medium">
            {ROUTES.map((r) => {
              const active = pathname === r.href;
              return (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    aria-current={active ? "page" : undefined}
                    className={`press-feedback px-3 py-2 rounded-lg transition-colors ${
                      active
                        ? "text-foreground bg-foreground/10"
                        : "text-foreground/60 hover:text-foreground hover:bg-foreground/5"
                    }`}
                  >
                    {t.nav[r.key]}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:flex items-center gap-2">
            <LanguageToggleCompact />
            <ThemeToggle />
            <Link
              href="/contact"
              className="press-feedback inline-flex items-center justify-center rounded-full bg-foreground text-background text-sm font-bold px-4 py-2 hover:opacity-85 transition-opacity"
            >
              {t.nav.ctaButton}
            </Link>
          </div>

          <button
            type="button"
            className="press-feedback md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-foreground"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="inline-flex"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] md:hidden bg-background/95 backdrop-blur-md"
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full pt-20 px-6"
            >
              <button
                type="button"
                aria-label={t.nav.closeMenu}
                onClick={() => setOpen(false)}
                className="press-feedback absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-lg text-foreground"
              >
                <X className="size-5" />
              </button>
              <ul className="flex flex-col gap-1 text-xl font-semibold">
                {ROUTES.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      onClick={() => setOpen(false)}
                      className="press-feedback block py-3 text-foreground border-b border-border/40"
                      style={{ fontFamily: headingFont }}
                    >
                      {t.nav[r.key]}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-3 mt-8">
                <LanguageToggleCompact />
                <ThemeToggle />
              </div>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="press-feedback mt-8 inline-flex items-center justify-center rounded-full bg-foreground text-background text-base font-bold px-5 py-3"
              >
                {t.nav.ctaButton}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function LanguageToggleCompact() {
  const { lang, setLang } = useLanguage();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === "hr" ? "en" : "hr")}
      className="press-feedback flex items-center gap-1 text-xs font-bold tracking-widest text-foreground/70 hover:text-foreground border border-border/60 hover:border-foreground/40 rounded-full px-3 py-1.5 transition-colors"
      aria-label="Switch language"
    >
      <span className={`transition-colors duration-200 ${lang === "hr" ? "text-foreground" : "text-foreground/40"}`}>HR</span>
      <span className="text-foreground/30">/</span>
      <span className={`transition-colors duration-200 ${lang === "en" ? "text-foreground" : "text-foreground/40"}`}>EN</span>
    </button>
  );
}
