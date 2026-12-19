"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <svg width="24" height="24" viewBox="0 0 100 100" fill="none" aria-hidden="true">
              <path
                d="M5 15 L27 85 L40 45 L28 15 Z M40 45 L53 85 L65 45 L53 15 L40 45 Z M65 45 L78 85 L95 15 L78 15 Z"
                className="fill-foreground"
              />
            </svg>
            <span className="font-bold text-lg text-foreground" style={{ fontFamily: headingFont }}>
              WebliRev
            </span>
          </div>
          <p className="text-foreground/60 text-sm max-w-sm leading-relaxed">{t.footer.tagline}</p>
        </div>

        <div>
          <h2 className="text-foreground text-sm font-bold uppercase tracking-wider mb-3">
            {t.footer.navTitle}
          </h2>
          <ul className="space-y-2 text-sm text-foreground/60">
            <li><Link href="/" className="link-underline hover:text-foreground transition-colors">{t.nav.home}</Link></li>
            <li><Link href="/portfolio" className="link-underline hover:text-foreground transition-colors">{t.nav.portfolio}</Link></li>
            <li><Link href="/services" className="link-underline hover:text-foreground transition-colors">{t.nav.services}</Link></li>
            <li><Link href="/about" className="link-underline hover:text-foreground transition-colors">{t.nav.about}</Link></li>
            <li><Link href="/contact" className="link-underline hover:text-foreground transition-colors">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-foreground text-sm font-bold uppercase tracking-wider mb-3">
            {t.footer.contactTitle}
          </h2>
          <ul className="space-y-2 text-sm text-foreground/60">
            <li>
              <span className="text-foreground/40">{t.footer.emailLabel}: </span>
              <a href={`mailto:${t.directEmailValue}`} className="link-underline hover:text-foreground transition-colors">
                {t.directEmailValue}
              </a>
            </li>
            <li>
              <span className="text-foreground/40">{t.footer.phoneLabel}: </span>
              <a href={`tel:${t.directPhoneValue.replace(/\s/g, "")}`} className="link-underline hover:text-foreground transition-colors">
                {t.directPhoneValue}
              </a>
            </li>
            <li>
              <span className="text-foreground/40">{t.footer.locationLabel}: </span>
              {t.footer.locationValue}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-foreground/40">
          <p>&copy; {year} WebliRev. {t.footer.rights}</p>
          <p>{t.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
