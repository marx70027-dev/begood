"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Shuffle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { PORTFOLIO_PROJECTS, CATEGORY_KEYS, Category } from "@/lib/portfolio-data";
import OwnedVideoPlayer from "@/components/ui/owned-video-player";
import VideoTheaterModal, { TheaterItem } from "@/components/ui/video-theater-modal";

type SortMode = "default" | "az";

const headingFont = "'Bodoni MT Black', 'Bodoni MT', 'Didot', 'Georgia', serif";

export default function PortfolioExplorer() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("default");
  const [active, setActive] = useState<TheaterItem | null>(null);

  const filtered = useMemo(() => {
    let items = PORTFOLIO_PROJECTS.filter((p) => filter === "all" || p.categories.includes(filter));
    const q = query.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (p) =>
          p.label.toLowerCase().includes(q) ||
          p.businessType[lang].toLowerCase().includes(q) ||
          p.businessType.hr.toLowerCase().includes(q) ||
          p.businessType.en.toLowerCase().includes(q)
      );
    }
    if (sort === "az") {
      items = [...items].sort((a, b) => a.label.localeCompare(b.label));
    }
    return items;
  }, [filter, query, sort, lang]);

  const handleSurprise = () => {
    const pool = filtered.length ? filtered : PORTFOLIO_PROJECTS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) return;
    setActive({ slug: pick.slug, title: pick.label, description: pick.blurb[lang].solution });
  };

  return (
    <div>
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl text-foreground mb-3" style={{ fontFamily: headingFont }}>
          {t.portfolioPageTitle}
        </h1>
        <p className="text-foreground/50 text-sm md:text-base max-w-xl mx-auto">{t.portfolioPageSubtitle}</p>
      </div>

      <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.filterAll}>
          <FilterPill active={filter === "all"} onClick={() => setFilter("all")} label={t.filterAll} />
          {CATEGORY_KEYS.map((c) => (
            <FilterPill
              key={c.id}
              active={filter === c.id}
              onClick={() => setFilter(c.id)}
              label={t[c.labelKey]}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label className="relative">
            <span className="sr-only">{t.searchPlaceholder}</span>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-foreground/40" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-48 sm:w-56 bg-foreground/5 border border-border/60 rounded-full pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-foreground/35 transition-[border-color,box-shadow] duration-150 focus:outline-none focus:border-foreground/40 focus:ring-2 focus:ring-foreground/10"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-foreground/60">
            <span className="hidden sm:inline">{t.sortLabel}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="bg-foreground/5 border border-border/60 rounded-full px-3 py-2 text-sm text-foreground transition-colors focus:outline-none focus:border-foreground/40 cursor-pointer [&>option]:bg-background [&>option]:text-foreground"
            >
              <option value="default">{t.sortDefault}</option>
              <option value="az">{t.sortAz}</option>
            </select>
          </label>
          <button
            type="button"
            onClick={handleSurprise}
            className="group press-feedback inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border/60 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-foreground/60 transition-colors hover:text-foreground hover:border-foreground/40 cursor-pointer"
          >
            <Shuffle className="size-3.5 transition-transform duration-300 group-hover:rotate-180" aria-hidden="true" />
            {t.surpriseMe}
          </button>
        </div>
      </div>

      <p className="text-foreground/40 text-xs uppercase tracking-wider mb-6" aria-live="polite">
        {t.resultsCount(filtered.length)}
      </p>

      {filtered.length === 0 ? (
        <p className="text-foreground/50 text-center py-16">{t.noResults}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: Math.min(i, 6) * 0.06 }}
              className="flex flex-col"
            >
              <button
                type="button"
                className="hover-lift block text-left cursor-pointer"
                onClick={() =>
                  setActive({
                    slug: p.slug,
                    title: p.label,
                    description: p.blurb[lang].solution,
                  })
                }
                aria-label={`${t.watchVideo}: ${p.label}`}
              >
                <OwnedVideoPlayer
                  slug={p.slug}
                  title={p.label}
                  description={p.businessType[lang]}
                  poster={`/portfolio-posters/${p.slug}.webp`}
                  autoplayPreview
                  showCaption={false}
                />
              </button>

              <h3 className="text-foreground font-bold mt-3">{p.label}</h3>
              <p className="text-foreground/40 text-[11px] uppercase tracking-[0.15em] mb-2">
                {p.businessType[lang]}
              </p>
              <dl className="text-sm space-y-1.5">
                <div>
                  <dt className="inline text-foreground/40 font-semibold">{t.problemLabel}: </dt>
                  <dd className="inline text-foreground/70">{p.blurb[lang].problem}</dd>
                </div>
                <div>
                  <dt className="inline text-foreground/40 font-semibold">{t.solutionLabel}: </dt>
                  <dd className="inline text-foreground/70">{p.blurb[lang].solution}</dd>
                </div>
              </dl>
            </motion.article>
          ))}
        </div>
      )}

      <VideoTheaterModal item={active} onClose={() => setActive(null)} closeLabel={t.closeTheater} />
    </div>
  );
}

function FilterPill({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`press-feedback text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-full border transition-colors cursor-pointer ${
        active
          ? "bg-foreground text-background border-foreground"
          : "bg-transparent text-foreground/60 border-border/60 hover:text-foreground hover:border-foreground/40"
      }`}
    >
      {label}
    </button>
  );
}
