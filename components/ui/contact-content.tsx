"use client";

import { useRef } from "react";
import { useLanguage } from "@/lib/i18n";
import BusinessForm from "@/components/ui/business-form";
import FaqAccordion from "@/components/ui/faq-accordion";
import VariableProximity from "@/components/ui/variable-proximity";
import CopyButton from "@/components/ui/copy-button";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

export default function ContactContent() {
  const { t } = useLanguage();
  const directContactRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex-1 py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
            {t.contactPageTitle}
          </h1>
          <p className="text-foreground/50 text-sm md:text-base">{t.contactPageSubtitle}</p>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-start">
          <BusinessForm />

          <aside className="space-y-6">
            <div ref={directContactRef} className="hover-lift rounded-2xl border border-border/60 bg-foreground/[0.03] p-6 transition-colors hover:border-foreground/30">
              <h2 className="text-foreground font-bold mb-4">
                <VariableProximity
                  label={t.directContactTitle}
                  containerRef={directContactRef}
                  radius={90}
                  falloff="linear"
                  fromFontVariationSettings="'wght' 400, 'opsz' 9"
                  toFontVariationSettings="'wght' 900, 'opsz' 40"
                />
              </h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-foreground/40 text-xs uppercase tracking-wider">{t.directEmailLabel}</dt>
                  <dd className="flex items-center justify-between gap-2 text-foreground/80">
                    <a href={`mailto:${t.directEmailValue}`} className="hover:text-foreground transition-colors">
                      {t.directEmailValue}
                    </a>
                    <CopyButton value={t.directEmailValue} />
                  </dd>
                </div>
                <div>
                  <dt className="text-foreground/40 text-xs uppercase tracking-wider">{t.directPhoneLabel}</dt>
                  <dd className="flex items-center justify-between gap-2 text-foreground/80">
                    <a href={`tel:${t.directPhoneValue.replace(/\s/g, "")}`} className="hover:text-foreground transition-colors">
                      {t.directPhoneValue}
                    </a>
                    <CopyButton value={t.directPhoneValue} />
                  </dd>
                </div>
                <div>
                  <dt className="text-foreground/40 text-xs uppercase tracking-wider">{t.directLocationLabel}</dt>
                  <dd className="flex items-center justify-between gap-2 text-foreground/80">
                    <span>{t.directLocationValue}</span>
                    <CopyButton value={t.directLocationValue} />
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-black text-foreground mb-2 text-center" style={{ fontFamily: headingFont }}>
            {t.faqTitle}
          </h2>
          <p className="text-foreground/50 text-sm text-center max-w-lg mx-auto mb-6">{t.contactFaqIntro}</p>
          <div className="max-w-2xl mx-auto">
            <FaqAccordion items={t.faq} />
          </div>
        </section>
      </div>
    </div>
  );
}
