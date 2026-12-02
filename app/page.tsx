"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import CookieConsent from "@/components/ui/cookie-consent";
import LaunchButton from "@/components/ui/launch-button";
import AiSection from "@/components/ui/ai-section";
import StatsSection from "@/components/ui/stats-section";
import VideoShowcaseStrip from "@/components/ui/video-showcase-strip";
import ProcessOverview from "@/components/ui/process-overview";
import { useLanguage } from "@/lib/i18n";
import { PORTFOLIO_PROJECTS, CATEGORY_KEYS } from "@/lib/portfolio-data";

type Phase = "cookie" | "rocket" | "launching" | "form";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";
const IDLE_END = 1.0;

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

// The three videos already featured in the owned-video showcase strip above —
// shown here as lightweight teaser cards (no second video grid) so the full
// library stays a reason to click through to /portfolio.
const TEASER_SLUGS = ["abrt-stop-and-go", "slasticarnica", "salon-za-nokte", "marlon-modeling"];

export default function Home() {
  const { t, lang } = useLanguage();
  const [phase, setPhase] = useState<Phase>("cookie");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Reads the cookie-consent cookie (external storage) on mount to skip
    // the consent screen for returning visitors.
    const accepted = document.cookie.includes("cookies_accepted=true");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (accepted) setPhase("rocket");
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (phase === "rocket") {
      vid.currentTime = 0;
      vid.play().catch(() => {});

      const onTime = () => {
        if (phase === "rocket" && vid.currentTime >= IDLE_END) {
          vid.currentTime = 0;
        }
      };
      vid.addEventListener("timeupdate", onTime);
      return () => vid.removeEventListener("timeupdate", onTime);
    }
  }, [phase]);

  const handleAcceptCookies = useCallback(() => {
    document.cookie = "cookies_accepted=true; max-age=31536000; path=/; SameSite=Strict";
    setPhase("rocket");
  }, []);

  const handleLaunch = useCallback(() => {
    setPhase("launching");
    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = IDLE_END;
      vid.play().catch(() => {});

      const onEnd = () => {
        setPhase("form");
        vid.removeEventListener("ended", onEnd);
      };
      vid.addEventListener("ended", onEnd);
    }
  }, []);

  const teaserProjects = PORTFOLIO_PROJECTS.filter((p) => TEASER_SLUGS.includes(p.slug));

  return (
    <div className="flex-1 flex flex-col">
      <CookieConsent visible={phase === "cookie"} onAccept={handleAcceptCookies} />

      <AnimatePresence>
        {(phase === "rocket" || phase === "launching") && (
          <motion.div
            key="rocket-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            className="fixed inset-0 z-50 bg-black"
          >
            <video
              ref={videoRef}
              src="/rocket-launch.mp4"
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

            {/* Title + Launch button */}
            <AnimatePresence>
              {phase === "rocket" && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20, transition: { duration: 0.4 } }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6"
                >
                  <div className="text-center mb-10 max-w-2xl mx-auto px-4 relative">
                    <div
                      className="absolute inset-0 -z-10 blur-3xl opacity-60"
                      style={{
                        background:
                          "radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, transparent 70%)",
                      }}
                    />
                    <motion.span
                      animate={{ boxShadow: ["0 0 0px rgba(255,255,255,0)", "0 0 20px rgba(255,255,255,0.4)", "0 0 0px rgba(255,255,255,0)"] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-block bg-white text-black text-[10px] md:text-xs font-black tracking-[3px] uppercase px-3 py-1.5 rounded-full mb-6"
                    >
                      WebliRev — Web Design
                    </motion.span>
                    {/* Decorative — the page's real <h1> lives in the
                        always-present content below, so it survives once
                        this intro overlay unmounts and so it is visible to
                        clients that don't execute the launch interaction. */}
                    <p
                      aria-hidden="true"
                      className="text-3xl md:text-5xl lg:text-6xl text-white mb-5 leading-tight tracking-tight drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)]"
                      style={{ fontFamily: headingFont }}
                    >
                      {t.heroTitle}
                    </p>
                    <p className="text-white/70 text-base md:text-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                      {t.heroSubtitle}
                    </p>
                    <p className="text-white/40 text-xs md:text-sm mt-4 uppercase tracking-[0.2em]">
                      {t.heroEnLine}
                    </p>
                  </div>
                  <LaunchButton onClick={handleLaunch} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Launching text */}
            <AnimatePresence>
              {phase === "launching" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
                >
                  <motion.p
                    initial={{ scale: 2, opacity: 0 }}
                    animate={{ scale: 1, opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 3, times: [0, 0.1, 0.6, 1] }}
                    className="text-6xl font-black text-white drop-shadow-2xl"
                    style={{ fontFamily: headingFont }}
                  >
                    Launching...
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/*
        Main page content. It is always present in the DOM — never
        conditionally mounted — so it is fully crawlable and accessible to
        clients that never run the cookie/launch interaction (bots, no-JS,
        assistive tech that skips animated overlays). While the cinematic
        intro above is active it is only hidden visually (opacity + inert),
        not removed, and the opaque fixed overlay covers it for human
        visitors in the meantime.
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
            <section className="pt-16 pb-10 px-4 sm:px-6 text-center">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-block bg-foreground text-background text-[10px] font-black tracking-[3px] uppercase px-3 py-1.5 rounded-full mb-6"
              >
                WebliRev — Web Design
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-5xl text-foreground mb-4 leading-tight tracking-tight max-w-3xl mx-auto"
                style={{ fontFamily: headingFont }}
              >
                {t.heroTitle}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-foreground/55 text-base md:text-lg max-w-2xl mx-auto"
              >
                {t.heroSubtitle}
              </motion.p>
            </section>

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
                {t.citiesTitle}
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
                  className="inline-flex items-center justify-center rounded-full bg-foreground text-background font-black text-sm px-6 py-3 hover:opacity-85 transition-opacity"
                >
                  {t.homeCtaPrimary}
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-border/60 text-foreground font-bold text-sm px-6 py-3 hover:bg-foreground/5 transition-colors"
                >
                  {t.homeCtaSecondary}
                </Link>
              </div>
            </section>

            <VideoShowcaseStrip />

            {/* Portfolio preview teaser */}
            <section className="border-t border-border/60 py-20 px-4 sm:px-6">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10">
                  <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
                    {t.portfolioTag}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
                    {t.portfolioTitle}
                  </h2>
                  <p className="text-foreground/50 text-sm md:text-base uppercase tracking-widest">{t.portfolioHint}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {teaserProjects.map((p, i) => (
                    <motion.div
                      key={p.slug}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      className="rounded-2xl border border-border/60 p-5"
                      style={{ background: p.gradient }}
                    >
                      <p className="text-white/70 text-[10px] uppercase tracking-[0.2em] mb-2">
                        {p.businessType[lang]}
                      </p>
                      <h3 className="text-white font-bold mb-2">{p.label}</h3>
                      <p className="text-white/70 text-xs leading-relaxed">{p.blurb[lang].solution}</p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {p.categories.slice(0, 2).map((c) => {
                          const key = CATEGORY_KEYS.find((ck) => ck.id === c)?.labelKey;
                          return key ? (
                            <span key={c} className="text-[10px] uppercase tracking-wider text-white/60 border border-white/20 rounded-full px-2 py-0.5">
                              {t[key]}
                            </span>
                          ) : null;
                        })}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="text-center mt-10">
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center justify-center rounded-full border border-border/60 text-foreground font-bold text-sm px-6 py-3 hover:bg-foreground/5 transition-colors"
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

            {/* Final high-conversion CTA */}
            <section className="border-t border-border/60 py-20 px-4 sm:px-6 text-center bg-foreground/[0.03]">
              <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
                {t.homeCtaTitle}
              </h2>
              <p className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto mb-8">{t.homeCtaSubtitle}</p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-foreground text-background font-black text-base px-8 py-4 hover:opacity-85 transition-opacity"
              >
                {t.homeCtaPrimary}
              </Link>
            </section>
      </motion.div>
    </div>
  );
}
