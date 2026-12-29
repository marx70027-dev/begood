"use client";

import { useMemo, useState } from "react";

type Option = { label: string; min: number; max: number };
type Category = { label: string; options: Option[] };

const CATEGORIES: Record<string, Category> = {
  fasada: {
    label: "Fasada",
    options: [
      { label: "Stiropor (EPS) 10 cm", min: 56, max: 56 },
      { label: "Stiropor (EPS) 12 cm", min: 58, max: 58 },
      { label: "Stiropor (EPS) 15 cm", min: 63, max: 63 },
      { label: "Stiropor (EPS) 20 cm", min: 73, max: 73 },
      { label: "Grafitni stiropor 12 cm", min: 61, max: 61 },
      { label: "Grafitni stiropor 15 cm", min: 71, max: 71 },
      { label: "Grafitni stiropor 20 cm", min: 79, max: 79 },
      { label: "Kamena vuna 12 cm", min: 61, max: 61 },
      { label: "Kamena vuna 15 cm", min: 71, max: 71 },
      { label: "Kamena vuna 20 cm", min: 79, max: 79 },
    ],
  },
  moleraj: {
    label: "Moleraj",
    options: [
      { label: "Bojanje zidova i stropova u bijelo (2 sloja)", min: 7, max: 7 },
      { label: "Bojanje zidova u boji (2 sloja)", min: 7.5, max: 7.5 },
      { label: "Gletanje zidova i stropova (2 ruke + brušenje)", min: 9, max: 9 },
      { label: "Komplet gletanje + brušenje + bojanje u bijelo", min: 16, max: 16 },
      { label: "Struganje stare boje i impregnacija podloge", min: 6, max: 6 },
    ],
  },
  keramika: {
    label: "Keramika",
    options: [
      { label: "Postavljanje i fugiranje standardnih pločica", min: 27, max: 27 },
      { label: "Postavljanje vanjskih / zahtjevnih pločica", min: 32, max: 32 },
      { label: "Hidroizolacija zidova (kupaonice)", min: 18, max: 18 },
      { label: "Hidroizolacija poda (kupaonice, balkoni, terase)", min: 27, max: 27 },
      { label: "Ravnanje podloge", min: 24, max: 24 },
      { label: "Skidanje starih pločica", min: 18, max: 18 },
      { label: "Silikoniranje spojeva", min: 4.5, max: 4.5 },
    ],
  },
};

export default function PriceCalculator() {
  const [cat, setCat] = useState<keyof typeof CATEGORIES>("fasada");
  const [optionIdx, setOptionIdx] = useState(0);
  const [area, setArea] = useState(60);

  const options = CATEGORIES[cat].options;
  const option = options[optionIdx] ?? options[0];

  const { min, max } = useMemo(
    () => ({ min: Math.round(option.min * area), max: Math.round(option.max * area) }),
    [option, area]
  );

  return (
    <div className="max-w-2xl mx-auto bg-[#0B1F3D] rounded-2xl p-6 md:p-8 text-white">
      <h3 className="text-xl font-black mb-5">Izračunaj okvirnu cijenu</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        {(Object.keys(CATEGORIES) as (keyof typeof CATEGORIES)[]).map((key) => (
          <button key={key} type="button"
            onClick={() => { setCat(key); setOptionIdx(0); }}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors cursor-pointer ${cat === key ? "bg-[#D4A64A] text-[#0B1F3D]" : "bg-white/10 hover:bg-white/20"}`}>
            {CATEGORIES[key].label}
          </button>
        ))}
      </div>

      <label className="block text-sm font-semibold text-white/70 mb-1.5">Vrsta radova</label>
      <select value={optionIdx} onChange={(e) => setOptionIdx(Number(e.target.value))}
        className="w-full bg-white/[0.08] border border-white/20 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-[#0B1F3D] cursor-pointer">
        {options.map((o, i) => (
          <option key={o.label} value={i} className="text-black">{o.label} ({o.min}–{o.max} €/m²)</option>
        ))}
      </select>

      <label className="block text-sm font-semibold text-white/70 mb-1.5">Kvadratura (m²)</label>
      <input type="number" min={1} value={area} onChange={(e) => setArea(Math.max(1, Number(e.target.value) || 0))}
        className="w-full bg-white/[0.08] border border-white/20 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:border-[#0B1F3D]" />

      <div className="bg-[#D4A64A]/10 border border-[#D4A64A]/30 rounded-xl p-5 text-center">
        <p className="text-sm text-white/60 mb-1">Okvirna cijena za {area} m²</p>
        <p className="text-3xl font-black text-[#D4A64A] font-[var(--font-numbers)]">{min} € – {max} €</p>
      </div>
      <p className="text-xs text-white/40 mt-4 text-center">
        * Okvirni izračun na temelju prosječnih tržišnih cijena. Konačna ponuda formira se nakon izlaska na teren i izmjere.
      </p>
    </div>
  );
}
