"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang, LangToggle } from "../i18n";

const content = {
  hr: {
    title: "Impresum",
    note: "⚠️ Napomena za vlasnika: polja označena s [POPUNITE] trebate zamijeniti stvarnim podacima obrta (naziv, OIB, adresa sjedišta, nadležni ured) prije nego stranica bude potpuno zakonski usklađena.",
    rows: [
      { k: "Naziv obrta", v: "BeGood [POPUNITE — puni naziv obrta]" },
      { k: "Vlasnik / odgovorna osoba", v: "[POPUNITE]" },
      { k: "Sjedište / adresa", v: "[POPUNITE — ulica, kućni broj, poštanski broj, Zagreb]" },
      { k: "OIB", v: "[POPUNITE]" },
      { k: "Nadležni ured za obrt", v: "[POPUNITE]" },
      { k: "Telefon", v: "099 2263774" },
      { k: "E-mail", v: "[POPUNITE]" },
      { k: "Djelatnost", v: "Fasadersko-izolaterski radovi, moleraj, keramičarski radovi" },
    ],
    disputes: {
      h: "Rješavanje sporova",
      p: "Potrošači imaju pravo pritužbu uputiti izravno nama putem kontakt podataka navedenih gore, kao i koristiti platformu Europske komisije za online rješavanje sporova (ODR): ec.europa.eu/consumers/odr.",
    },
  },
  en: {
    title: "Legal Notice (Impressum)",
    note: "⚠️ Owner's note: fields marked [FILL IN] must be replaced with the real business details (registered name, tax ID, registered address, licensing authority) for this page to be fully legally compliant.",
    rows: [
      { k: "Business name", v: "BeGood [FILL IN — full registered trade name]" },
      { k: "Owner / responsible person", v: "[FILL IN]" },
      { k: "Registered address", v: "[FILL IN — street, number, postal code, Zagreb]" },
      { k: "Tax ID (OIB)", v: "[FILL IN]" },
      { k: "Licensing authority", v: "[FILL IN]" },
      { k: "Phone", v: "099 2263774" },
      { k: "Email", v: "[FILL IN]" },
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
    <main className="min-h-screen bg-white px-[6%] py-10 max-w-3xl mx-auto">
      <header className="flex items-center justify-between mb-10">
        <Link href="/" className="text-2xl font-black text-[#181410] tracking-tight">
          Be<span className="text-[#c17a3e]">Good</span>
        </Link>
        <div className="flex items-center gap-4">
          <LangToggle className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/15 text-[#181410]/70 text-xs font-black hover:border-[#c17a3e] hover:text-[#c17a3e] transition-colors cursor-pointer" />
          <Link href="/" className="inline-flex items-center gap-2 text-[#181410]/70 hover:text-[#c17a3e] transition-colors text-sm font-bold uppercase tracking-wide">
            <ArrowLeft className="size-4" /> {lang === "hr" ? "Natrag" : "Back"}
          </Link>
        </div>
      </header>

      <h1 className="text-3xl md:text-4xl font-black text-[#181410] mb-6">{c.title}</h1>

      <div className="bg-[#c17a3e]/10 border border-[#c17a3e]/30 rounded-xl p-4 text-sm text-[#a8632f] mb-8">
        {c.note}
      </div>

      <dl className="divide-y divide-black/5 border-y border-black/5">
        {c.rows.map((r) => (
          <div key={r.k} className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-3">
            <dt className="font-bold text-[#181410] sm:col-span-1">{r.k}</dt>
            <dd className="text-gray-600 sm:col-span-2">{r.v}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-10">
        <h2 className="text-lg font-black text-[#181410] mb-2">{c.disputes.h}</h2>
        <p className="text-gray-600 leading-relaxed">{c.disputes.p}</p>
      </section>
    </main>
  );
}
