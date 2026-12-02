"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

export default function ProcessOverview() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-border/60 py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
            {t.processTag}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
            {t.processTitle}
          </h2>
          <p className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto">{t.processSubtitle}</p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-5">
          {t.processSteps.map((step, i) => (
            <motion.li
              key={step.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl border border-border/60 bg-foreground/[0.03] p-5"
            >
              <span className="text-foreground/30 text-3xl font-black" style={{ fontFamily: headingFont }}>
                {step.step}
              </span>
              <h3 className="text-foreground font-bold mt-2 mb-1.5">{step.title}</h3>
              <p className="text-foreground/55 text-sm leading-relaxed">{step.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
