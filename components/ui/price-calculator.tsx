"use client";

import { useMemo, useState } from "react";

type Option = { label: string; min: number; max: number };
type Category = { label: string; options: Option[] };

const CATEGORIES: Record<string, Category> = {
  fasada: {
    label: "Fasada",
    options: [
      { label: "Stiropor (EPS) 10 cm", min: 33, max: 46 },
      { label: "Stiropor (EPS) 12 cm", min: 34, max: 50 },
      { label: "Stiropor (EPS) 15 cm", min: 44, max: 50 },
      { label: "Stiropor (EPS) 20 cm", min: 50, max: 56 },
      { label: "Grafitni stiropor 12 cm", min: 44, max: 50 },
      { label: "Grafitni stiropor 15 cm", min: 50, max: 56 },
      { label: "Grafitni stiropor 20 cm", min: 56, max: 69 },
      { label: "Kamena vuna 12 cm", min: 50, max: 63 },
      { label: "Kamena vuna 15 cm", min: 63, max: 69 },
      { label: "Kamena vuna 20 cm", min: 69, max: 75 },
    ],
  },
  moleraj: {
    label: "Moleraj",
    options: [
      { label: "Bojanje zidova i stropova u bijelo (2 sloja)", min: 3.5, max: 5.5 },
      { label: "Bojanje zidova u boji (2 sloja)", min: 4.5, max: 7 },
      { label: "Gletanje zidova i stropova (2 ruke + brušenje)", min: 6, max: 9 },
      { label: "Komplet gletanje + brušenje + bojanje u bijelo", min: 9.5, max: 14 },
      { label: "Struganje stare boje i impregnacija podloge", min: 2.5, max: 4.5 },
    ],
  },
  keramika: {
    label: "Keramika",
    options: [
      { label: "Postavljanje i fugiranje standardnih pločica", min: 15, max: 30 },
      { label: "Postavljanje vanjskih / zahtjevnih pločica", min: 28, max: 60 },
      { label: "Hidroizolacija zidova (kupaonice)", min: 12.8, max: 25 },
      { label: "Hidroizolacija poda (kupaonice, balkoni, terase)", min: 24, max: 35 },
      { label: "Ravnanje podloge", min: 14.4, max: 20 },
      { label: "Skidanje starih pločica", min: 5.6, max: 20 },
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
    <div className="max-w-2xl mx-auto bg-[#0EA5E9] rounded-2xl p-6 md:p-8 text-white">
      <h3 className="text-xl font-black mb-5">Izračunaj okvirnu cijenu</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        {(Object.keys(CATEGORIES) as (keyof typeof CATEGORIES)[]).map((key) => (
          <button key={key} type="button"
            onClick={() => { setCat(key); setOptionIdx(0); }}
            className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors cursor-pointer ${cat === key ? "bg-[#FDEE00] text-[#0EA5E9]" : "bg-white/10 hover:bg-white/20"}`}>
            {CATEGORIES[key].label}
          </button>
        ))}
      </div>

      <label className="block text-sm font-semibold text-white/70 mb-1.5">Vrsta radova</label>
      <select value={optionIdx} onChange={(e) => setOptionIdx(Number(e.target.value))}
        className="w-full bg-white/[0.08] border border-white/20 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-[#0EA5E9] cursor-pointer">
        {options.map((o, i) => (
          <option key={o.label} value={i} className="text-black">{o.label} ({o.min}–{o.max} €/m²)</option>
        ))}
      </select>

      <label className="block text-sm font-semibold text-white/70 mb-1.5">Kvadratura (m²)</label>
      <input type="number" min={1} value={area} onChange={(e) => setArea(Math.max(1, Number(e.target.value) || 0))}
        className="w-full bg-white/[0.08] border border-white/20 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:border-[#0EA5E9]" />

      <div className="bg-[#FDEE00]/10 border border-[#FDEE00]/30 rounded-xl p-5 text-center">
        <p className="text-sm text-white/60 mb-1">Okvirna cijena za {area} m²</p>
        <p className="text-3xl font-black text-[#FDEE00] font-[var(--font-numbers)]">{min} € – {max} €</p>
      </div>
      <p className="text-xs text-white/40 mt-4 text-center">
        * Okvirni izračun na temelju prosječnih tržišnih cijena. Konačna ponuda formira se nakon besplatnog izlaska na teren i izmjere.
      </p>
    </div>
  );
}
