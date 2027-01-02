"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import CookieConsent from "@/components/ui/cookie-consent";
import AiSection from "@/components/ui/ai-section";
import StatsSection from "@/components/ui/stats-section";
import VideoShowcaseStrip from "@/components/ui/video-showcase-strip";
import ProcessOverview from "@/components/ui/process-overview";
import VideoTheaterModal, { TheaterItem } from "@/components/ui/video-theater-modal";
import { LiquidGlassHero } from "@/components/ui/liquid-glass-hero";
import GlobeDemo from "@/components/globe-demo";
import { KineticText } from "@/components/ui/kinetic-text";
import CircularCarousel from "@/components/ui/circular-carousel";
import { useLanguage } from "@/lib/i18n";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";

type Phase = "cookie" | "form";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

const CITIES = [
  "Zagreb",
  "Split",
  "Rijeka",
  "Osijek",
  "Zadar",
  "Slavonski Brod",
  "Pula",
  "Sesvete",
  "Karlovac",
  "Varaždin",
  "Dubrovnik",
  "Šibenik",
  "Sisak",
  "Velika Gorica",
];

export default function Home() {
  const { t, lang } = useLanguage();
  const [phase, setPhase] = useState<Phase>("cookie");
  const [activeTeaser, setActiveTeaser] = useState<TheaterItem | null>(null);

  useEffect(() => {
    // Reads the cookie-consent cookie (external storage) on mount to skip
    // the consent screen for returning visitors.
    const accepted = document.cookie.includes("cookies_accepted=true");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (accepted) setPhase("form");
  }, []);

  const handleAcceptCookies = useCallback(() => {
    document.cookie = "cookies_accepted=true; max-age=31536000; path=/; SameSite=Strict";
    setPhase("form");
  }, []);

  const carouselItems = PORTFOLIO_PROJECTS.map((p) => ({
    src: `/portfolio-posters/${p.slug}.webp`,
    alt: p.label,
    title: p.label,
    subtitle: p.businessType[lang],
    slug: p.slug,
  }));

  return (
    <div className="flex-1 flex flex-col">
      <CookieConsent visible={phase === "cookie"} onAccept={handleAcceptCookies} />

      {/*
        Main page content. It is always present in the DOM — never
        conditionally mounted — so it is fully crawlable and accessible to
        clients that never run the cookie-consent interaction (bots, no-JS,
        assistive tech). It only fades in once consent is resolved.
      */}
      <motion.div
        animate={{ opacity: phase === "form" ? 1 : 0 }}
        transition={{ duration: 0.8, delay: phase === "form" ? 0.2 : 0 }}
        aria-hidden={phase !== "form"}
        // `inert` keeps this content out of the DOM's tab order and a11y
        // tree while the opaque intro overlay sits on top of it.
        inert={phase !== "form"}
        className="flex-1 flex flex-col"
      >
            {/* Hero value proposition — the page's single semantic H1. */}
            <LiquidGlassHero title={t.heroTitle} subtitle={t.heroSubtitle} />

            <GlobeDemo />

            {/* Value prop recap + CTAs */}
            <section className="py-16 px-4 sm:px-6 text-center border-y border-border/60">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-block bg-foreground/10 text-foreground/70 text-xs font-bold tracking-[2px] uppercase px-3 py-1.5 rounded-full mb-4 border border-border/60"
              >
                {t.citiesCount}
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-2xl md:text-3xl text-foreground mb-3"
                style={{ fontFamily: headingFont }}
              >
                <KineticText as="span" text={t.citiesTitle} className="justify-center" />
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto mb-8"
              >
                {t.citiesSubtitle}
              </motion.p>
              <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-10">
                {CITIES.map((city, i) => (
                  <motion.span
                    key={city}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    whileHover={{ scale: 1.08 }}
                    className="text-foreground/60 hover:text-foreground hover:bg-foreground/10 hover:border-foreground/40 text-sm md:text-base px-4 py-2 rounded-full border border-border/60 cursor-default transition-colors"
                  >
                    {city}
                  </motion.span>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="press-feedback inline-flex items-center justify-center rounded-full bg-foreground text-background font-black text-sm px-6 py-3 hover:opacity-85 transition-opacity"
                >
                  {t.homeCtaPrimary}
                </Link>
                <Link
                  href="/services"
                  className="press-feedback inline-flex items-center justify-center rounded-full border border-border/60 text-foreground font-bold text-sm px-6 py-3 hover:bg-foreground/5 transition-colors"
                >
                  {t.homeCtaSecondary}
                </Link>
              </div>
            </section>

            <VideoShowcaseStrip />

            {/* 3D rotating showcase of the full portfolio */}
            <section className="border-t border-border/60 py-20 px-4 sm:px-6">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-10">
                  <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
                    {t.showcaseTag}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
                    {t.showcaseTitle}
                  </h2>
                  <p className="text-foreground/50 text-sm md:text-base uppercase tracking-widest">{t.showcaseHint}</p>
                </div>
                <div className="h-[460px] sm:h-[560px] md:h-[640px] text-foreground">
                  <CircularCarousel
                    items={carouselItems}
                    preset="cylinder"
                    intro="rise"
                    cardWidth={280}
                    aspectRatio={1.5}
                    autoplay="drift"
                    speed={10}
                    captions
                    fadeColor="var(--background)"
                    onItemClick={(item) =>
                      setActiveTeaser({
                        slug: item.slug ?? "",
                        title: item.title ?? "",
                        description:
                          PORTFOLIO_PROJECTS.find((p) => p.slug === item.slug)?.blurb[lang].solution ?? "",
                      })
                    }
                  />
                </div>

                <VideoTheaterModal item={activeTeaser} onClose={() => setActiveTeaser(null)} closeLabel={t.closeTheater} />

                <div className="text-center mt-10">
                  <Link
                    href="/portfolio"
                    className="press-feedback inline-flex items-center justify-center rounded-full border border-border/60 text-foreground font-bold text-sm px-6 py-3 hover:bg-foreground/5 transition-colors"
                  >
                    {t.portfolioViewAll}
                  </Link>
                </div>
                <p className="text-center text-foreground/40 text-sm mt-6">{t.portfolioFooter}</p>
              </div>
            </section>

            <ProcessOverview />

            <AiSection />

            <StatsSection />

            {/* Honest social proof — no invented testimonials or metrics */}
            <section className="border-t border-border/60 py-20 px-4 sm:px-6">
              <div className="max-w-3xl mx-auto text-center">
                <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
                  {t.socialProofTag}
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-8" style={{ fontFamily: headingFont }}>
                  {t.socialProofTitle}
                </h2>
                <ul className="space-y-3 text-left max-w-xl mx-auto">
                  {t.socialProofBullets.map((b) => (
                    <li key={b} className="flex gap-3 text-foreground/70 text-sm md:text-base">
                      <span className="text-foreground/40 mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Big editorial statement divider */}
            <section className="border-t border-border/60 py-24 px-4 sm:px-6 text-center overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7 }}
                className="text-3xl sm:text-5xl md:text-6xl text-foreground leading-[1.05] tracking-tight max-w-4xl mx-auto"
                style={{ fontFamily: headingFont }}
              >
                {t.editorialStatement}
              </motion.p>
            </section>

            {/* Final high-conversion CTA */}
            <section className="border-t border-border/60 py-20 px-4 sm:px-6 text-center bg-foreground/[0.03]">
              <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
                {t.homeCtaTitle}
              </h2>
              <p className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto mb-8">{t.homeCtaSubtitle}</p>
              <Link
                href="/contact"
                className="press-feedback inline-flex items-center justify-center rounded-full bg-foreground text-background font-black text-base px-8 py-4 hover:opacity-85 transition-opacity"
              >
                {t.homeCtaPrimary}
              </Link>
            </section>
      </motion.div>
    </div>
  );
}
