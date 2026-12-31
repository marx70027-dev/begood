import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { SeoPageHeader, SeoPageFooter, Breadcrumb, CtaBand, FaqJsonLd, FaqList, PriceTable, PriceNote, Section, ZAGREB_AREAS } from "@/components/ui/seo-page-shell";

export const metadata: Metadata = {
  title: "Moleraj Zagreb — Gletanje, brušenje i bojanje stanova | BeGood",
  description: "Kvalitetni molerski radovi u Zagrebu i okolici. Strojno i ručno gletanje, bojanje stanova i kuća već od 7 €/m². Uredno, brzo i s zaštitom prostora.",
};

const FAQ = [
  {
    q: "Koja je razlika između strojnog i ručnog gletanja?",
    a: "Strojno gletanje brže izravnava veće površine i daje vrlo ravnu podlogu uz manje prašine tijekom brušenja, dok je ručno gletanje prikladnije za manje površine, kutove i detalje. Odabir ovisi o stanju zida i veličini prostora.",
  },
  {
    q: "Treba li prije bojanja uvijek gletati zidove?",
    a: "Ne nužno. Ako su zidovi ravni i u dobrom stanju, dovoljno je bojanje u dva sloja. Gletanje preporučujemo kad zidovi imaju neravnine, pukotine ili tragove prijašnjih popravaka koje je potrebno izravnati prije bojanja.",
  },
  {
    q: "Koliko traje moleraj jednog stana?",
    a: "Za prosječan stan od 60–70 m² (gletanje, brušenje i bojanje u bijelo) radovi uobičajeno traju 4 do 7 radnih dana, ovisno o stanju podloge i broju prostorija.",
  },
  {
    q: "Radite li i ličenje stolarije i radijatora?",
    a: "Da, uz zidove i stropove radimo i ličenje unutarnje stolarije (vrata, prozorski okviri) te radijatora, kao i postavljanje kutnih lajsni za zaštitu rubova zidova.",
  },
  {
    q: "Koliko košta bojanje stana?",
    a: "Bojanje u bijelo (2 sloja) iznosi 7 € po m², a bojanje u boji 7,50 € po m². Za stan od 60–70 m² to okvirno znači ukupnu cijenu bojanja zidova i stropova prema površini, bez gletanja. Točan iznos ovisi o broju prostorija i stanju podloge.",
  },
  {
    q: "Postavljate li tapete?",
    a: "Da, postavljamo tapete na pripremljene, ravne zidove. Cijena ovisi o vrsti tapete i stanju podloge — javite nam se za ponudu.",
  },
];

const PRICES = [
  { name: "Bojanje u bijelo (2 sloja)", price: "7 €" },
  { name: "Bojanje u boji (2 sloja)", price: "7,50 €" },
  { name: "Gletanje (2 ruke + brušenje)", price: "9 €" },
  { name: "Gletanje + brušenje + bojanje", price: "16 €" },
  { name: "Struganje stare boje + impregnacija", price: "6 €" },
  { name: "Kutni profili (aluminij)", price: "2,50 – 4,00 €/m¹" },
];

export default function MolerajZagrebPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-[68px]">
      <FaqJsonLd items={FAQ} />
      <SeoPageHeader />
      <Breadcrumb current="Moleraj Zagreb" path="/moleraj-zagreb" />

      <Section className="text-center">
        <h1 className="text-3xl md:text-5xl font-black text-[#0B1F3D] mb-5 leading-tight">
          Moleraj Zagreb — gletanje i bojanje stanova i kuća
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Naši moleri i soboslikari izvode molerske radove u stanovima, kućama i poslovnim prostorima diljem
          Zagreba i okolice — od pripreme podloge i gletanja do završnog bojanja u boji po vašem izboru,
          uredno i bez nepotrebnog prljanja prostora.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6">Usluge molerskih radova</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Prije bojanja uvijek pregledamo stanje zidova i stropova te predlažemo najbolji pristup za vaš
          prostor — od jednostavnog bojanja do potpunog izravnavanja gletanjem. Naše usluge uključuju:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Strojno i ručno gletanje zidova i stropova s brušenjem podloge",
            "Izravnavanje neravnih zidova i sanacija manjih pukotina prije bojanja",
            "Bojanje (krečenje) stanova i kuća u bijelo ili u boji, u dva sloja za ujednačen pokrov",
            "Struganje stare, oljuštene boje i impregnacija podloge prije nanošenja nove",
            "Postavljanje kutnih lajsni i profila za zaštitu i ravne rubove zidova",
            "Dekorativne zidne tehnike (fine strukture, mikrocement efekti) na zahtjev",
            "Postavljanje tapeta na pripremljene, ravne zidove",
            "Ličenje unutarnje stolarije — vrata, prozorskih okvira i radijatora",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle className="size-5 text-[#0B1F3D] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          Radove izvodimo uredno, uz zaštitu poda i namještaja folijom i trakom, te čistimo prostor nakon
          završetka radova. Dostupni smo na cijelom području grada Zagreba i okolnim naseljima, uključujući{" "}
          {ZAGREB_AREAS}.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Cijena molerskih radova po m²</h2>
        <PriceTable rows={PRICES} />
        <PriceNote />
        <p className="text-center mt-6">
          <Link href="/cjenik" className="text-[#0B1F3D] font-bold hover:underline">
            Pogledajte cijeli cjenik i izračunajte okvirnu cijenu →
          </Link>
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Najčešća pitanja o moleraju</h2>
        <FaqList items={FAQ} />
      </Section>

      <Section className="text-center">
        <h2 className="text-xl font-black text-[#0B1F3D] mb-4">Ostale usluge</h2>
        <div className="flex justify-center gap-6 flex-wrap text-[#0B1F3D] font-bold">
          <Link href="/fasade-zagreb" className="hover:text-[#D4A64A] hover:underline">Fasade Zagreb</Link>
          <Link href="/keramicarski-radovi-zagreb" className="hover:text-[#D4A64A] hover:underline">Keramičarski radovi Zagreb</Link>
          <Link href="/cjenik" className="hover:text-[#D4A64A] hover:underline">Cjenik</Link>
        </div>
      </Section>

      <CtaBand heading="Zatražite procjenu za moleraj" />
      <SeoPageFooter />
    </main>
  );
}
