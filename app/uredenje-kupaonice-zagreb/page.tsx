import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { SeoPageHeader, SeoPageFooter, Breadcrumb, CtaBand, FaqJsonLd, FaqList, PriceTable, PriceNote, Section, ZAGREB_AREAS } from "@/components/ui/seo-page-shell";

export const metadata: Metadata = {
  title: "Uređenje kupaonice Zagreb — adaptacija i pločice | BeGood",
  description: "Uređenje i adaptacija kupaonice u Zagrebu: skidanje starih pločica, hidroizolacija, ravnanje podloge, nove pločice. Provjerene cijene, procjena na terenu — 099 2263774.",
};

const FAQ = [
  {
    q: "Što sve uključuje uređenje kupaonice?",
    a: "Uređenje kupaonice kod nas obično uključuje skidanje starih pločica, hidroizolaciju zidova i poda, ravnanje podloge, postavljanje novih pločica i fugiranje. Po želji dodajemo i prirodni kamen ili mozaik kao dekorativni element.",
  },
  {
    q: "Koliko dugo traje adaptacija kupaonice?",
    a: "Za manju kupaonicu radovi uobičajeno traju od nekoliko dana do tjedan dana, a za veću adaptaciju s potpunim rušenjem starih pločica i ugradnjom nove hidroizolacije i materijala do dva tjedna, ovisno o opsegu.",
  },
  {
    q: "Je li hidroizolacija obavezna pri uređenju kupaonice?",
    a: "Da. Hidroizolacija zidova i poda u mokrim čvorovima obavezna je prema pravilima struke jer sprječava prodor vlage u konstrukciju i susjedne prostorije, posebno oko tuš kabine i kade.",
  },
  {
    q: "Mogu li se nove pločice postaviti preko starih u kupaonici?",
    a: "U pojedinim slučajevima je to tehnički moguće ako je postojeća podloga ravna i čvrsto vezana, no u većini slučajeva preporučujemo skidanje starih pločica radi dugotrajnosti i ravne završne površine.",
  },
  {
    q: "Radite li i manje popravke u kupaonici, ne samo kompletnu adaptaciju?",
    a: "Da, primamo i manje zahvate — npr. zamjenu pločica na jednom zidu ili popravak hidroizolacije — kao i veće, cjelovite adaptacije.",
  },
];

const PRICES = [
  { name: "Postavljanje standardnih pločica", price: "27 €" },
  { name: "Hidroizolacija zidova", price: "18 €" },
  { name: "Hidroizolacija poda", price: "27 €" },
  { name: "Ravnanje podloge", price: "24 €" },
  { name: "Skidanje starih pločica", price: "18 €" },
];

export default function UredenjeKupaoniceZagrebPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-[68px]">
      <FaqJsonLd items={FAQ} />
      <SeoPageHeader />
      <Breadcrumb current="Uređenje kupaonice Zagreb" path="/uredenje-kupaonice-zagreb" />

      <Section className="text-center">
        <h1 className="text-3xl md:text-5xl font-black text-[#0B1F3D] mb-5 leading-tight">
          Uređenje kupaonice Zagreb
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Kompletna adaptacija kupaonice ili manji zahvat — skidamo stare pločice, radimo hidroizolaciju
          i ravnamo podlogu te postavljamo nove pločice, uredno i u dogovorenom roku.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6">Što uključuje uređenje kupaonice</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Svaka adaptacija kupaonice počinje procjenom postojećeg stanja na terenu. Ovisno o opsegu, radovi
          mogu uključivati:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Skidanje starih pločica sa zidova i poda",
            "Hidroizolaciju zidova i poda prije postavljanja novih pločica",
            "Ravnanje podloge radi ravne i stabilne površine",
            "Postavljanje i fugiranje novih pločica",
            "Ugradnju prirodnog kamena ili mozaika kao dekorativnog elementa",
            "Silikoniranje spojeva i dilatacija radi dugotrajne zaštite od vlage",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle className="size-5 text-[#0B1F3D] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          Radimo i manje zahvate (npr. zamjenu pločica na jednom zidu) i kompletne adaptacije od temelja.
          Dostupni smo na cijelom području grada Zagreba i okolnim naseljima, uključujući {ZAGREB_AREAS}.
          Ako trebate i pločice na terasi ili balkonu uz uređenje kupaonice, pogledajte i naše{" "}
          <Link href="/keramicarski-radovi-zagreb" className="text-[#0B1F3D] font-bold hover:underline">
            ostale keramičarske radove
          </Link>.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Cijena uređenja kupaonice po m²</h2>
        <PriceTable rows={PRICES} />
        <PriceNote />
        <p className="text-center mt-6">
          <Link href="/cjenik" className="text-[#0B1F3D] font-bold hover:underline">
            Pogledajte cijeli cjenik i izračunajte okvirnu cijenu →
          </Link>
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Najčešća pitanja o uređenju kupaonice</h2>
        <FaqList items={FAQ} />
      </Section>

      <CtaBand heading="Zatražite procjenu za uređenje kupaonice" />
      <SeoPageFooter />
    </main>
  );
}
