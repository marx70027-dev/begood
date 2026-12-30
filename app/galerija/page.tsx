"use client";

import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ArrowLeft } from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";
import TiltCard from "@/components/ui/tilt-card";
import Image from "next/image";
import Link from "next/link";
import { useLang, LangToggle } from "../i18n";
import { GALLERY, GALLERY_FILTERS } from "./data";

type Item = (typeof GALLERY)[number];

function Tile({ img, onOpen, label }: { img: Item; onOpen: () => void; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const rotateX = useTransform(p, [0, 0.35, 0.65, 1], [38, 0, 0, -28]);
  const rotateY = useTransform(p, [0, 0.5, 1], [-14, 0, 14]);
  const z = useTransform(p, [0, 0.35, 0.65, 1], [-260, 0, 0, -200]);
  const opacity = useTransform(p, [0, 0.25, 0.75, 1], [0, 1, 1, 0.2]);
  const imgY = useTransform(p, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref} style={{ perspective: 1100 }} className="break-inside-avoid">
      <motion.div style={{ rotateX, rotateY, z, opacity, transformStyle: "preserve-3d" }}>
        <TiltCard maxTilt={9} scale={1.04}>
          <div onClick={onOpen} className="relative overflow-hidden rounded-xl cursor-pointer group shadow-2xl shadow-black/40">
            <motion.div style={{ y: imgY, scale: 1.16 }}>
              <Image src={img.src} alt={img.alt} width={600} height={"tall" in img && img.tall ? 800 : 400}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3D]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
              <span className="bg-[#D4A64A] text-[#0B1F3D] text-xs font-black uppercase px-2 py-1 rounded">{label}</span>
            </div>
          </div>
        </TiltCard>
      </motion.div>
    </div>
  );
}

export default function GalerijaPage() {
  const { t } = useLang();
  const [filter, setFilter] = useState<(typeof GALLERY_FILTERS)[number]>("Sve");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "Sve" ? GALLERY : GALLERY.filter((g) => g.label === filter)),
    [filter]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, items.length]);

  return (
    <main className="min-h-screen bg-[#0B1F3D] px-[5%] pb-16 pt-[68px]">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B1F3D]/97 backdrop-blur-md border-b-2 border-[#D4A64A] flex items-center justify-between px-[6%] h-[68px]">
        <Link href="/" className="text-xl font-black text-white tracking-tight">
          Be<span className="text-[#D4A64A]">Good</span>
        </Link>
        <div className="flex items-center gap-4">
          <LangToggle className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 text-white/80 text-xs font-black hover:border-[#D4A64A] hover:text-[#D4A64A] transition-colors cursor-pointer" />
          <Link href="/" className="inline-flex items-center gap-2 text-white/70 hover:text-[#D4A64A] transition-colors text-sm font-bold uppercase tracking-wide">
            <ArrowLeft className="size-4" /> {t.gallery.back}
          </Link>
        </div>
      </header>

      <div className="flex justify-center gap-2 mt-8 mb-10 flex-wrap">
        {GALLERY_FILTERS.map((f) => (
          <button key={f} onClick={() => { setFilter(f); setLightboxIndex(null); }}
            className={`relative z-0 px-5 py-2 rounded-lg text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer ${filter === f ? "text-[#0B1F3D]" : "text-white/70 hover:text-white"}`}>
            {filter === f && (
              <motion.span layoutId="gallery-filter-bg" className="absolute inset-0 bg-[#D4A64A] rounded-lg -z-10" transition={{ type: "spring", stiffness: 350, damping: 30 }} />
            )}
            {t.gallery.filters[f]}
          </button>
        ))}
      </div>

      <div className="columns-2 md:columns-3 gap-4 max-w-6xl mx-auto space-y-4">
        {items.map((img, i) => (
          <Tile key={img.src} img={img} label={t.gallery.filters[img.label]} onOpen={() => setLightboxIndex(i)} />
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && items[lightboxIndex] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/92 backdrop-blur-md flex items-center justify-center" onClick={() => setLightboxIndex(null)}>
            <button onClick={() => setLightboxIndex(null)} aria-label={t.gallery.close}
              className="absolute top-4 right-6 text-white hover:text-[#D4A64A] transition-colors z-10 cursor-pointer">
              <X className="size-9" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length)); }}
              aria-label={t.gallery.prev} className="absolute left-3 md:left-6 text-white hover:text-[#D4A64A] transition-colors z-10 cursor-pointer">
              <ChevronLeft className="size-10" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i === null ? i : (i + 1) % items.length)); }}
              aria-label={t.gallery.next} className="absolute right-3 md:right-6 text-white hover:text-[#D4A64A] transition-colors z-10 cursor-pointer">
              <ChevronRight className="size-10" />
            </button>
            <motion.div key={lightboxIndex} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="relative max-w-[92vw] max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
              <Image src={items[lightboxIndex].src} alt={items[lightboxIndex].alt} width={1200} height={900} className="object-contain max-h-[90vh] rounded-lg" />
              <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 text-white/50 text-sm font-[var(--font-numbers)]">
                {lightboxIndex + 1} / {items.length}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
