"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import OwnedVideoPlayer from "@/components/ui/owned-video-player";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

export default function AboutContent() {
  const { t, lang } = useLanguage();

  return (
    <div className="flex-1">
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl text-foreground mb-4" style={{ fontFamily: headingFont }}>
            {t.aboutPageTitle}
          </h1>
          <p className="text-foreground/50 text-sm md:text-base">{t.aboutPageSubtitle}</p>
        </div>
      </section>

      <section className="border-t border-border/60 py-16 px-4 sm:px-6">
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
      </section>

      <section className="border-t border-border/60 py-16 px-4 sm:px-6 bg-foreground/[0.03]">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
            {t.standardsTag}
          </span>
          <h2 className="text-2xl md:text-3xl text-foreground mb-2" style={{ fontFamily: headingFont }}>
            {t.standardsTitle}
          </h2>
          <p className="text-foreground/50 text-sm mb-6">{t.standardsSubtitle}</p>
          <ul className="space-y-3">
            {t.standardsBullets.map((b) => (
              <li key={b} className="flex gap-3 text-foreground/70 text-sm md:text-base">
                <span className="text-foreground/40 mt-0.5" aria-hidden="true">✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ai-search" className="border-t border-border/60 py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
            {t.aiExplainerTag}
          </span>
          <h2 className="text-2xl md:text-3xl text-foreground mb-2" style={{ fontFamily: headingFont }}>
            {t.aiExplainerTitle}
          </h2>
          <p className="text-foreground/50 text-sm mb-6">{t.aiExplainerSubtitle}</p>
          <ul className="space-y-3">
            {t.aiExplainerBullets.map((b) => (
              <li key={b} className="flex gap-3 text-foreground/70 text-sm md:text-base">
                <span className="text-foreground/40 mt-0.5" aria-hidden="true">→</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border/60 py-16 px-4 sm:px-6 bg-foreground/[0.03]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl text-foreground mb-6" style={{ fontFamily: headingFont }}>
            {t.glanceTitle}
          </h2>
          <dl className="grid sm:grid-cols-2 gap-5">
            {t.glanceItems.map((item) => (
              <div key={item.label} className="rounded-xl border border-border/60 p-4">
                <dt className="text-foreground/40 text-xs uppercase tracking-wider mb-1">{item.label}</dt>
                <dd className="text-foreground/80 text-sm leading-relaxed">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-border/60 py-16 px-4 sm:px-6">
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
              slug="begood-fasade"
              title="BeGood Fasade"
              description={lang === "hr" ? "Fasade i gradnja — primjer izrade stranice iz portfolija." : "Facades & construction — a build example from the portfolio."}
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
