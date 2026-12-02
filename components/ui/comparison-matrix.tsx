"use client";

import { useLanguage } from "@/lib/i18n";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

export default function ComparisonMatrix() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-border/60 py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
            {t.comparisonTag}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
            {t.comparisonTitle}
          </h2>
          <p className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto">{t.comparisonSubtitle}</p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border/60">
          <table className="w-full text-sm min-w-[640px]">
            <caption className="sr-only">{t.comparisonTitle}</caption>
            <thead>
              <tr className="bg-foreground/[0.04] text-left">
                <th scope="col" className="p-4 font-bold text-foreground/50 uppercase text-xs tracking-wider">
                  &nbsp;
                </th>
                <th scope="col" className="p-4 font-bold text-foreground">
                  {t.comparisonColStarter}
                </th>
                <th scope="col" className="p-4 font-bold text-foreground">
                  {t.comparisonColGrowth}
                </th>
                <th scope="col" className="p-4 font-bold text-foreground">
                  {t.comparisonColWebapp}
                </th>
              </tr>
            </thead>
            <tbody>
              {t.comparisonRows.map((row, i) => (
                <tr key={row.label} className={i % 2 === 1 ? "bg-foreground/[0.02]" : undefined}>
                  <th scope="row" className="p-4 text-left font-semibold text-foreground/70 border-t border-border/40">
                    {row.label}
                  </th>
                  <td className="p-4 text-foreground/80 border-t border-border/40">{row.starter}</td>
                  <td className="p-4 text-foreground/80 border-t border-border/40">{row.growth}</td>
                  <td className="p-4 text-foreground/80 border-t border-border/40">{row.webapp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
