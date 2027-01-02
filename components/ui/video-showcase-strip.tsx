"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import OwnedVideoPlayer from "@/components/ui/owned-video-player";
import VideoTheaterModal, { TheaterItem } from "@/components/ui/video-theater-modal";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

const FEATURED_SLUGS = ["begood-fasade", "gym", "ironhouse"];

export default function VideoShowcaseStrip() {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState<TheaterItem | null>(null);
  const featured = PORTFOLIO_PROJECTS.filter((p) => FEATURED_SLUGS.includes(p.slug));

  return (
    <section className="border-t border-border/60 py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
            {t.videoShowcaseTag}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
            {t.videoShowcaseTitle}
          </h2>
          <p className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto">{t.videoShowcaseSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <button
                type="button"
                className="hover-lift block w-full text-left cursor-pointer"
                onClick={() =>
                  setActive({
                    slug: p.slug,
                    title: p.label,
                    description: p.blurb[lang].solution,
                  })
                }
              >
                <OwnedVideoPlayer
                  slug={p.slug}
                  title={p.label}
                  description={p.businessType[lang]}
                  poster={`/portfolio-posters/${p.slug}.webp`}
                  autoplayPreview
                  showCaption
                />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <VideoTheaterModal item={active} onClose={() => setActive(null)} closeLabel={t.closeTheater} />
    </section>
  );
}
