"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

export default function ServicesContent() {
  const { t } = useLanguage();

  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
            {t.servicesPageTitle}
          </h1>
          <p className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto">{t.servicesPageSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="hover-lift rounded-2xl border border-border/60 bg-foreground/[0.03] p-6 transition-colors hover:border-foreground/30"
            >
              <h2 className="text-foreground font-bold text-lg mb-2">{service.title}</h2>
              <p className="text-foreground/60 text-sm leading-relaxed mb-4">{service.desc}</p>
              <ul className="space-y-1.5">
                {service.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-foreground/55 text-sm">
                    <span className="text-foreground/30" aria-hidden="true">
                      —
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
