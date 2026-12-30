import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { SeoPageHeader, SeoPageFooter, Breadcrumb, CtaBand, FaqJsonLd, FaqList, PriceTable, PriceNote, Section, ZAGREB_AREAS } from "@/components/ui/seo-page-shell";

export const metadata: Metadata = {
  title: "Keramičarski radovi Zagreb — pločice, cijena po m² | BeGood",
  description: "Keramičarski radovi Zagreb: postavljanje pločica, adaptacija kupaonica, hidroizolacija, oblaganje terasa. Iskusni keramičari, provjerene cijene — 099 2263774.",
};

const FAQ = [
  {
    q: "Radite li kompletnu adaptaciju kupaonice?",
    a: "Da, izvodimo kompletnu adaptaciju kupaonice — skidanje starih pločica, hidroizolaciju zidova i poda, ravnanje podloge te postavljanje novih pločica i fugiranje, uključujući i prirodni kamen ili mozaik po želji.",
  },
  {
    q: "Je li hidroizolacija obavezna u kupaonici?",
    a: "Da. Hidroizolacija zidova i poda u mokrim čvorovima obavezna je prema pravilima struke jer sprječava prodor vlage u konstrukciju i susjedne prostorije, posebno oko tuš kabine i kade.",
  },
  {
    q: "Postavljate li pločice i na terase, balkone i stepenice?",
    a: "Da, radimo oblaganje terasa, balkona i vanjskih stepenica protuklizim pločicama i prirodnim kamenom, uz odgovarajuću hidroizolaciju i pad za odvodnju vode.",
  },
  {
    q: "Mogu li se nove pločice postaviti preko starih?",
    a: "U pojedinim slučajevima je to tehnički moguće ako je postojeća podloga ravna i čvrsto vezana, no u većini slučajeva preporučujemo skidanje starih pločica radi dugotrajnosti i ravne završne površine.",
  },
  {
    q: "Koliko košta postavljanje pločica po m²?",
    a: "Postavljanje standardnih pločica iznosi 27 € po m², a postavljanje vanjskih ili zahtjevnijih pločica 32 € po m². Konačna cijena ovisi o vrsti pločica, stanju podloge i je li potrebna dodatna priprema ili hidroizolacija.",
  },
];

const PRICES = [
  { name: "Postavljanje standardnih pločica", price: "27 €" },
  { name: "Postavljanje vanjskih / zahtjevnih pločica", price: "32 €" },
  { name: "Hidroizolacija zidova (kupaonice)", price: "18 €" },
  { name: "Hidroizolacija poda (kupaonice, terase)", price: "27 €" },
  { name: "Ravnanje podloge", price: "24 €" },
  { name: "Skidanje starih pločica", price: "18 €" },
];

export default function KeramicarskiRadoviZagrebPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-[68px]">
      <FaqJsonLd items={FAQ} />
      <SeoPageHeader />
      <Breadcrumb current="Keramičarski radovi Zagreb" path="/keramicarski-radovi-zagreb" />

      <Section className="text-center">
        <h1 className="text-3xl md:text-5xl font-black text-[#0B1F3D] mb-5 leading-tight">
          Keramičarski radovi Zagreb — pločice i adaptacije
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Naši keramičari postavljaju unutarnje i vanjske pločice, rade adaptacije kupaonica te oblaganje
          terasa, balkona i stepenica na području Zagreba i okolice — uredno, uz pravilnu hidroizolaciju i
          ravnu podlogu.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6">Usluge keramičarskih radova</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Bilo da je riječ o manjoj kupaonici ili kompletnoj adaptaciji stana, naše usluge keramičarskih
          radova uključuju:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Postavljanje i fugiranje unutarnjih i vanjskih podnih i zidnih pločica",
            "Kompletna adaptacija kupaonica — od rušenja starih pločica do gotove kupaonice",
            "Oblaganje terasa, balkona i vanjskih stepenica protuklizim pločicama",
            "Hidroizolacija zidova i poda u mokrim čvorovima prije postavljanja pločica",
            "Skidanje starih pločica i ravnanje podloge prije ugradnje novih",
            "Postavljanje prirodnog kamena i mozaika kao dekorativnog elementa",
            "Silikoniranje spojeva i dilatacija radi dugotrajne zaštite od vlage",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle className="size-5 text-[#0B1F3D] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          Prije početka radova izlazimo na teren kako bismo točno utvrdili stanje podloge i
          potrebnu pripremu. Dostupni smo na cijelom području grada Zagreba i okolnim naseljima, uključujući{" "}
          {ZAGREB_AREAS}. Za detaljan pregled kompletne adaptacije pogledajte i našu stranicu o{" "}
          <Link href="/uredenje-kupaonice-zagreb" className="text-[#0B1F3D] font-bold hover:underline">
            uređenju kupaonice
          </Link>, a ako razmišljate o postavljanju preko postojeće podloge, pročitajte i{" "}
          <Link href="/lijepljenje-plocica-preko-stare-podloge" className="text-[#0B1F3D] font-bold hover:underline">
            kada je to moguće
          </Link>.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Cijena keramičarskih radova po m²</h2>
        <PriceTable rows={PRICES} />
        <PriceNote />
        <p className="text-center mt-6">
          <Link href="/cjenik" className="text-[#0B1F3D] font-bold hover:underline">
            Pogledajte cijeli cjenik i izračunajte okvirnu cijenu →
          </Link>
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Najčešća pitanja o keramičarskim radovima</h2>
        <FaqList items={FAQ} />
      </Section>

      <Section className="text-center">
        <h2 className="text-xl font-black text-[#0B1F3D] mb-4">Ostale usluge</h2>
        <div className="flex justify-center gap-6 flex-wrap text-[#0B1F3D] font-bold">
          <Link href="/fasade-zagreb" className="hover:text-[#D4A64A] hover:underline">Fasade Zagreb</Link>
          <Link href="/moleraj-zagreb" className="hover:text-[#D4A64A] hover:underline">Moleraj Zagreb</Link>
          <Link href="/cjenik" className="hover:text-[#D4A64A] hover:underline">Cjenik</Link>
        </div>
      </Section>

      <CtaBand heading="Zatražite procjenu za keramičarske radove" />
      <SeoPageFooter />
    </main>
  );
}
