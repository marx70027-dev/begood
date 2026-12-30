"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang, LangToggle } from "../i18n";

const content = {
  hr: {
    title: "Impresum",
    note: "Podaci o tvrtki preuzeti su iz sudskog registra (companywall.hr) i od vlasnika.",
    rows: [
      { k: "Tvrtka", v: "Be Good d.o.o." },
      { k: "Odgovorna osoba", v: "Tanja Stopić, direktorica" },
      { k: "Sjedište / adresa", v: "Ulica Zastavnica 20, Zagreb" },
      { k: "OIB", v: "01743378736" },
      { k: "MBS (matični broj subjekta)", v: "081390645" },
      { k: "Telefon", v: "099 2263774" },
      { k: "E-mail", v: "info.begood.doo@gmail.com" },
      { k: "Djelatnost", v: "Fasadersko-izolaterski radovi, moleraj, keramičarski radovi" },
    ],
    disputes: {
      h: "Rješavanje sporova",
      p: "Potrošači imaju pravo pritužbu uputiti izravno nama putem kontakt podataka navedenih gore, kao i koristiti platformu Europske komisije za online rješavanje sporova (ODR): ec.europa.eu/consumers/odr.",
    },
  },
  en: {
    title: "Legal Notice (Impressum)",
    note: "Company details are from the official Croatian court register (companywall.hr) and the owner.",
    rows: [
      { k: "Company", v: "Be Good d.o.o." },
      { k: "Responsible person", v: "Tanja Stopić, director" },
      { k: "Registered address", v: "Ulica Zastavnica 20, Zagreb" },
      { k: "Tax ID (OIB)", v: "01743378736" },
      { k: "Company registration no. (MBS)", v: "081390645" },
      { k: "Phone", v: "099 2263774" },
      { k: "Email", v: "info.begood.doo@gmail.com" },
      { k: "Activity", v: "Facade insulation works, painting, tiling" },
    ],
    disputes: {
      h: "Dispute resolution",
      p: "Consumers may file a complaint directly with us using the contact details above, or use the European Commission's Online Dispute Resolution (ODR) platform: ec.europa.eu/consumers/odr.",
    },
  },
};

export default function ImpressumPage() {
  const { lang } = useLang();
  const c = content[lang];
  return (
    <main className="min-h-screen bg-[#FFFFFF] px-[6%] py-10 pt-[calc(68px+2.5rem)] max-w-3xl mx-auto">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B1F3D]/97 backdrop-blur-md border-b-2 border-[#D4A64A] flex items-center justify-between px-[6%] h-[68px]">
        <Link href="/" className="text-xl font-black text-white tracking-tight">
          Be<span className="text-[#D4A64A]">Good</span>
        </Link>
        <div className="flex items-center gap-4">
          <LangToggle className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 text-white/80 text-xs font-black hover:border-[#D4A64A] hover:text-[#D4A64A] transition-colors cursor-pointer" />
          <Link href="/" className="inline-flex items-center gap-2 text-white/70 hover:text-[#D4A64A] transition-colors text-sm font-bold uppercase tracking-wide">
            <ArrowLeft className="size-4" /> {lang === "hr" ? "Natrag" : "Back"}
          </Link>
        </div>
      </header>

      <h1 className="text-3xl md:text-4xl font-black text-[#0B1F3D] mb-6">{c.title}</h1>

      <div className="bg-[#D4A64A]/10 border border-[#D4A64A]/30 rounded-xl p-4 text-sm text-[#0B1F3D] mb-8">
        {c.note}
      </div>

      <dl className="divide-y divide-black/5 border-y border-black/5">
        {c.rows.map((r) => (
          <div key={r.k} className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-3">
            <dt className="font-bold text-[#0B1F3D] sm:col-span-1">{r.k}</dt>
            <dd className="text-gray-600 sm:col-span-2">{r.v}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-10">
        <h2 className="text-lg font-black text-[#0B1F3D] mb-2">{c.disputes.h}</h2>
        <p className="text-gray-600 leading-relaxed">{c.disputes.p}</p>
      </section>
    </main>
  );
}
