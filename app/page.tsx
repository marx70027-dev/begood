"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import CookieConsent from "@/components/ui/cookie-consent";
import AiSection from "@/components/ui/ai-section";
import StatsSection from "@/components/ui/stats-section";
import VideoShowcaseStrip from "@/components/ui/video-showcase-strip";
import ProcessOverview from "@/components/ui/process-overview";
import OwnedVideoPlayer from "@/components/ui/owned-video-player";
import VideoTheaterModal, { TheaterItem } from "@/components/ui/video-theater-modal";
import { VideoText } from "@/components/ui/video-text";
import { KineticText } from "@/components/ui/kinetic-text";
import CircularCarousel from "@/components/ui/circular-carousel";
import { useLanguage } from "@/lib/i18n";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";

type Phase = "cookie" | "rocket" | "form";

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

// The three videos already featured in the owned-video showcase strip above —
// shown here as lightweight teaser cards (no second video grid) so the full
// library stays a reason to click through to /portfolio.
const TEASER_SLUGS = ["abrt-stop-and-go", "slasticarnica", "salon-za-nokte", "marlon-modeling", "meridian"];

export default function Home() {
  const { t, lang } = useLanguage();
  const [phase, setPhase] = useState<Phase>("cookie");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeTeaser, setActiveTeaser] = useState<TheaterItem | null>(null);

  useEffect(() => {
    // Reads the cookie-consent cookie (external storage) on mount to skip
    // the consent screen for returning visitors, and a separate flag to
    // skip the ~8s intro video entirely once someone has already seen it
    // once — it should never force repeat visitors through it again.
    const accepted = document.cookie.includes("cookies_accepted=true");
    const introSeen = document.cookie.includes("intro_seen=true");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (accepted && introSeen) setPhase("form");
    else if (accepted) setPhase("rocket");
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (phase === "rocket") {
      vid.currentTime = 0;
      vid.play().catch(() => {});

      const onEnd = () => {
        document.cookie = "intro_seen=true; max-age=31536000; path=/; SameSite=Strict";
        setPhase("form");
      };
      vid.addEventListener("ended", onEnd);
      return () => vid.removeEventListener("ended", onEnd);
    }
  }, [phase]);

  const handleAcceptCookies = useCallback(() => {
    document.cookie = "cookies_accepted=true; max-age=31536000; path=/; SameSite=Strict";
    setPhase("rocket");
  }, []);

  const teaserProjects = PORTFOLIO_PROJECTS.filter((p) => TEASER_SLUGS.includes(p.slug));

  const carouselItems = PORTFOLIO_PROJECTS.map((p) => ({
    src: `/portfolio-posters/${p.slug}.jpg`,
    alt: p.label,
    title: p.label,
    subtitle: p.businessType[lang],
    slug: p.slug,
  }));

  return (
    <div className="flex-1 flex flex-col">
      <CookieConsent visible={phase === "cookie"} onAccept={handleAcceptCookies} />

      <AnimatePresence>
        {phase === "rocket" && (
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
              poster="/rocket-launch-poster.jpg"
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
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
            <section className="relative pt-16 pb-10 px-4 sm:px-6 text-center overflow-hidden">
              {/* Decorative video-textured wordmark — purely visual; the
                  real, accessible <h1> below carries the actual heading
                  text, so this never duplicates or competes with it. */}
              <div
                aria-hidden="true"
                className="relative mx-auto mb-2 h-20 w-full max-w-4xl sm:h-28 md:h-36"
              >
                <VideoText
                  src="/rocket-launch.mp4"
                  fontFamily='"Bodoni MT Black", "Bodoni MT", "Didot", Georgia, serif'
                  fontWeight={900}
                  fontSize={10}
                >
                  WebliRev
                </VideoText>
              </div>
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
                    >
                      <button
                        type="button"
                        className="block w-full text-left cursor-pointer"
                        onClick={() =>
                          setActiveTeaser({
                            slug: p.slug,
                            title: p.label,
                            description: p.blurb[lang].solution,
                          })
                        }
                      >
                        <OwnedVideoPlayer slug={p.slug} title={p.label} showCaption={false} hideControls />
                      </button>
                    </motion.div>
                  ))}
                </div>

                <VideoTheaterModal item={activeTeaser} onClose={() => setActiveTeaser(null)} closeLabel={t.closeTheater} />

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

            {/* 3D rotating showcase of the full portfolio */}
            <section className="border-t border-border/60 py-20 px-4 sm:px-6">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10">
                  <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
                    {t.showcaseTag}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
                    {t.showcaseTitle}
                  </h2>
                  <p className="text-foreground/50 text-sm md:text-base uppercase tracking-widest">{t.showcaseHint}</p>
                </div>
                <div className="h-[380px] sm:h-[440px] md:h-[500px] text-foreground">
                  <CircularCarousel
                    items={carouselItems}
                    preset="cylinder"
                    intro="rise"
                    cardWidth={220}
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
