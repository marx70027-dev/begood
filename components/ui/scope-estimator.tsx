"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

// Every site is delivered in roughly 2-6 days depending on page count —
// this isn't a tiered weeks/months schedule, just where in that range a
// given page count tends to land.
const TIMELINE_BY_COMPLEXITY: Record<number, { hr: string; en: string }> = {
  0: { hr: "2–3 dana", en: "2–3 days" },
  1: { hr: "3–4 dana", en: "3–4 days" },
  2: { hr: "4–5 dana", en: "4–5 days" },
  3: { hr: "5–6 dana", en: "5–6 days" },
};

export default function ScopeEstimator() {
  const { lang, t } = useLanguage();
  const [projectType, setProjectType] = useState(0);
  const [complexity, setComplexity] = useState(0);
  const [timeline, setTimeline] = useState(0);

  const summary = useMemo(() => {
    const base = TIMELINE_BY_COMPLEXITY[complexity][lang];
    const timelineText =
      timeline === 1
        ? `${base} (${lang === "hr" ? "ubrzano, po dogovoru" : "express, by agreement"})`
        : base;

    return {
      scope: `${t.estimatorProjectTypeOptions[projectType]} — ${t.estimatorComplexityOptions[complexity]}`,
      timeline: timelineText,
    };
  }, [projectType, complexity, timeline, t, lang]);

  return (
    <section className="border-t border-border/60 py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-foreground text-background text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
            {t.estimatorTag}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
            {t.estimatorTitle}
          </h2>
          <p className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto">{t.estimatorSubtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-5 rounded-2xl border border-border/60 bg-foreground/[0.03] p-6">
            <EstimatorSelect
              label={t.estimatorProjectTypeLabel}
              options={t.estimatorProjectTypeOptions}
              value={projectType}
              onChange={setProjectType}
            />
            <EstimatorSelect
              label={t.estimatorComplexityLabel}
              options={t.estimatorComplexityOptions}
              value={complexity}
              onChange={setComplexity}
            />
            <EstimatorSelect
              label={t.estimatorTimelineLabel}
              options={t.estimatorTimelineOptions}
              value={timeline}
              onChange={setTimeline}
            />
          </div>

          <motion.div
            key={`${projectType}-${complexity}-${timeline}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-border/60 bg-foreground text-background p-6"
            aria-live="polite"
          >
            <h3 className="font-bold text-lg mb-4" style={{ fontFamily: headingFont }}>
              {t.estimatorResultTitle}
            </h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="opacity-60 text-xs uppercase tracking-wider">{t.estimatorResultScope}</dt>
                <dd className="font-semibold">{summary.scope}</dd>
              </div>
              <div>
                <dt className="opacity-60 text-xs uppercase tracking-wider">{t.estimatorResultTimeline}</dt>
                <dd className="font-semibold">{summary.timeline}</dd>
              </div>
              <div>
                <dt className="opacity-60 text-xs uppercase tracking-wider">{t.estimatorResultSeo}</dt>
                <dd className="font-semibold">{t.estimatorSeoIncludedNote}</dd>
              </div>
              <div>
                <dt className="opacity-60 text-xs uppercase tracking-wider">{t.estimatorResultInvestment}</dt>
                <dd className="font-semibold">{t.estimatorInvestmentPlaceholder}</dd>
              </div>
            </dl>
            <p className="text-xs opacity-60 mt-5 leading-relaxed">{t.estimatorDisclaimer}</p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center w-full rounded-full bg-background text-foreground font-bold text-sm py-3 hover:opacity-85 transition-opacity"
            >
              {t.estimatorCta}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function EstimatorSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: number;
  onChange: (i: number) => void;
}) {
  return (
    <label className="block">
      <span className="block text-foreground/70 text-sm font-bold mb-2">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full bg-background border border-border/60 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-foreground/40 transition-colors cursor-pointer [&>option]:bg-background [&>option]:text-foreground"
      >
        {options.map((opt, i) => (
          <option key={opt} value={i}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
