"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import OwnedVideoPlayer from "@/components/ui/owned-video-player";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

export default function AboutContent() {
  const { t, lang } = useLanguage();

  return (
    <div className="flex-1">
      <motion.section
        className="py-16 px-4 sm:px-6"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl text-foreground mb-4" style={{ fontFamily: headingFont }}>
            {t.aboutPageTitle}
          </h1>
          <p className="text-foreground/50 text-sm md:text-base">{t.aboutPageSubtitle}</p>
        </div>
      </motion.section>

      <motion.section className="border-t border-border/60 py-16 px-4 sm:px-6" {...fadeUp}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl text-foreground mb-6" style={{ fontFamily: headingFont }}>
            {t.philosophyTitle}
          </h2>
          <div className="space-y-4">
            {t.philosophyParagraphs.map((p) => (
              <p key={p} className="text-foreground/65 text-base leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section className="border-t border-border/60 py-16 px-4 sm:px-6 bg-foreground/[0.03]" {...fadeUp}>
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
            {t.standardsTag}
          </span>
          <h2 className="text-2xl md:text-3xl text-foreground mb-2" style={{ fontFamily: headingFont }}>
            {t.standardsTitle}
          </h2>
          <p className="text-foreground/50 text-sm mb-6">{t.standardsSubtitle}</p>
          <ul className="space-y-3">
            {t.standardsBullets.map((b, i) => (
              <motion.li
                key={b}
                className="flex gap-3 text-foreground/70 text-sm md:text-base"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <span className="text-foreground/40 mt-0.5" aria-hidden="true">✓</span>
                <span>{b}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.section>

      <motion.section id="ai-search" className="border-t border-border/60 py-16 px-4 sm:px-6" {...fadeUp}>
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
            {t.aiExplainerTag}
          </span>
          <h2 className="text-2xl md:text-3xl text-foreground mb-2" style={{ fontFamily: headingFont }}>
            {t.aiExplainerTitle}
          </h2>
          <p className="text-foreground/50 text-sm mb-6">{t.aiExplainerSubtitle}</p>
          <ul className="space-y-3">
            {t.aiExplainerBullets.map((b, i) => (
              <motion.li
                key={b}
                className="flex gap-3 text-foreground/70 text-sm md:text-base"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <span className="text-foreground/40 mt-0.5" aria-hidden="true">→</span>
                <span>{b}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.section>

      <motion.section className="border-t border-border/60 py-16 px-4 sm:px-6 bg-foreground/[0.03]" {...fadeUp}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl text-foreground mb-6" style={{ fontFamily: headingFont }}>
            {t.glanceTitle}
          </h2>
          <dl className="grid sm:grid-cols-2 gap-5">
            {t.glanceItems.map((item, i) => (
              <motion.div
                key={item.label}
                className="hover-lift rounded-xl border border-border/60 p-4 transition-colors hover:border-foreground/30"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
              >
                <dt className="text-foreground/40 text-xs uppercase tracking-wider mb-1">{item.label}</dt>
                <dd className="text-foreground/80 text-sm leading-relaxed">{item.value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </motion.section>

      <motion.section className="border-t border-border/60 py-16 px-4 sm:px-6" {...fadeUp}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl text-foreground mb-2" style={{ fontFamily: headingFont }}>
            {t.behindScenesTitle}
          </h2>
          <p className="text-foreground/55 text-sm md:text-base mb-6 max-w-xl">{t.behindScenesBody}</p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4 }}
          >
            <OwnedVideoPlayer
              slug="marlon-modeling"
              title="Marlon Modeling"
              description={lang === "hr" ? "Modna / modeling agencija — primjer izrade stranice iz portfolija." : "Fashion / modeling agency — a build example from the portfolio."}
              poster="/portfolio-posters/marlon-modeling.webp"
            />
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
