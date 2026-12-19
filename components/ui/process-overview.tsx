"use client";

import { useLanguage } from "@/lib/i18n";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

export default function ProcessOverview() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col overflow-hidden border-t border-border/60">
      <ContainerScroll
        titleComponent={
          <>
            <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
              {t.processTag}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
              {t.processTitle}
            </h2>
            <p className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto">{t.processSubtitle}</p>
          </>
        }
      >
        <ol className="grid h-full grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 overflow-y-auto p-2 md:gap-4">
          {t.processSteps.map((step) => (
            <li
              key={step.step}
              className="hover-lift flex flex-col rounded-2xl border border-border/60 bg-background/90 p-4 transition-colors hover:border-foreground/30"
            >
              <span className="text-foreground/30 text-2xl font-black" style={{ fontFamily: headingFont }}>
                {step.step}
              </span>
              <h3 className="text-foreground font-bold mt-2 mb-1.5 text-sm">{step.title}</h3>
              <p className="text-foreground/55 text-xs leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>
      </ContainerScroll>
    </div>
  );
}
