import Link from "next/link";
import { Phone, ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

const NAV_LINKS = [
  { href: "/fasade-zagreb", label: "Fasade" },
  { href: "/moleraj-zagreb", label: "Moleraj" },
  { href: "/keramicarski-radovi-zagreb", label: "Keramika" },
  { href: "/cjenik", label: "Cjenik" },
  { href: "/galerija", label: "Galerija" },
];

export function SeoPageHeader() {
  return (
    <header className="sticky top-0 z-50 bg-[#0EA5E9]/97 backdrop-blur-md border-b-2 border-[#FDEE00] flex items-center justify-between px-[6%] h-[68px]">
      <Link href="/" className="text-xl font-black text-white tracking-tight">
        Be<span className="text-[#FDEE00]">Good</span>
      </Link>
      <nav className="hidden md:flex items-center gap-6">
        {NAV_LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="text-white/80 hover:text-[#FDEE00] text-sm font-bold uppercase tracking-wide transition-colors">
            {l.label}
          </Link>
        ))}
      </nav>
      <a href="https://wa.me/385992263774" target="_blank" rel="noopener noreferrer"
        className="bg-[#9D00F2] text-white px-4 py-2 rounded-lg font-black text-sm hover:bg-[#FDEE00] hover:text-[#0EA5E9] transition-colors whitespace-nowrap inline-flex items-center gap-1.5">
        <Phone className="size-3.5" /> 099 2263774
      </a>
    </header>
  );
}

export function SeoPageFooter() {
  return (
    <footer className="bg-[#0EA5E9] text-white/40 text-center py-10 text-sm px-[6%]">
      <p>&copy; {new Date().getFullYear()} <span className="text-[#FDEE00] font-bold">BeGood</span> — Fasade, Moleraj, Keramika · Zagreb · <span className="font-[var(--font-numbers)]">099 2263774</span></p>
      <div className="flex justify-center gap-6 mt-4 flex-wrap">
        <Link href="/" className="hover:text-[#FDEE00] transition-colors">Početna</Link>
        <Link href="/galerija" className="hover:text-[#FDEE00] transition-colors">Galerija</Link>
        <Link href="/privatnost" className="hover:text-[#FDEE00] transition-colors">Politika privatnosti</Link>
        <Link href="/impresum" className="hover:text-[#FDEE00] transition-colors">Impresum</Link>
      </div>
    </footer>
  );
}

export function Breadcrumb({ current }: { current: string }) {
  return (
    <div className="px-[6%] pt-6 text-sm text-[#0EA5E9]/60 flex items-center gap-2">
      <Link href="/" className="hover:text-[#9D00F2] inline-flex items-center gap-1"><ArrowLeft className="size-3.5" /> Početna</Link>
      <span>/</span>
      <span className="text-[#0EA5E9] font-semibold">{current}</span>
    </div>
  );
}

export function CtaBand({ heading }: { heading: string }) {
  return (
    <section className="bg-[#0EA5E9] py-16 px-[6%] text-center">
      <h2 className="text-2xl md:text-3xl font-black text-white mb-6 max-w-2xl mx-auto">{heading}</h2>
      <div className="flex justify-center gap-3 flex-wrap">
        <a href="https://wa.me/385992263774" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#9D00F2] text-white font-black px-8 py-3 rounded-xl hover:bg-[#FDEE00] hover:text-[#0EA5E9] transition-colors">
          <Phone className="size-4" /> 099 2263774
        </a>
        <Link href="/cjenik" className="inline-flex items-center gap-2 border border-[#9D00F2] text-[#9D00F2] font-black px-8 py-3 rounded-xl hover:bg-[#9D00F2] hover:text-white transition-colors">
          Pogledaj cjenik
        </Link>
      </div>
    </section>
  );
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="max-w-3xl mx-auto divide-y divide-black/10 border-y border-black/10">
      {items.map((i) => (
        <details key={i.q} className="py-4 group">
          <summary className="font-bold text-[#0EA5E9] cursor-pointer list-none flex items-center justify-between gap-4">
            {i.q}
            <span className="text-[#9D00F2] group-open:rotate-45 transition-transform">+</span>
          </summary>
          <p className="text-gray-600 mt-2 leading-relaxed">{i.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PriceTable({ rows, unit = "m²" }: { rows: { name: string; price: string }[]; unit?: string }) {
  return (
    <div className="max-w-2xl mx-auto overflow-hidden rounded-xl border border-black/10">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-[#0EA5E9] text-white text-sm uppercase tracking-wide">
            <th className="px-4 py-3 font-black">Usluga</th>
            <th className="px-4 py-3 font-black text-right">Cijena / {unit}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.name} className={i % 2 ? "bg-black/[0.02]" : "bg-white"}>
              <td className="px-4 py-3 text-[#0EA5E9]">{r.name}</td>
              <td className="px-4 py-3 text-right font-bold text-[#0EA5E9] font-[var(--font-numbers)]">{r.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const ZAGREB_AREAS = "Novi Zagreb, Sesvete, Dubrava, Trešnjevka, Črnomerec, Velika Gorica, Samobor i Zaprešić";

export function PriceNote() {
  return (
    <p className="text-sm text-gray-500 max-w-2xl mx-auto text-center mt-4">
      * Cijene su informativne i predstavljaju okvirni prosjek na tržištu RH. Točna ponuda formira se nakon besplatnog izlaska na teren i izmjere.
    </p>
  );
}

export function Section({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={`py-16 px-[6%] max-w-4xl mx-auto ${className ?? ""}`}>{children}</section>;
}
