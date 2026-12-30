import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { SeoPageHeader, SeoPageFooter, Breadcrumb, CtaBand, FaqJsonLd, FaqList, PriceTable, PriceNote, Section, ZAGREB_AREAS } from "@/components/ui/seo-page-shell";

export const metadata: Metadata = {
  title: "Fasade Zagreb — fasaderi, izrada i obnova fasada, cijena po m² | BeGood",
  description: "Izrada fasada u Zagrebu i okolici: stiropor, grafitni stiropor i kamena vuna, silikonske i akrilne žbuke, obnova starih fasada. Iskusni fasaderi, procjena na terenu — 099 2263774.",
};

const FAQ = [
  {
    q: "Koliko traje izrada fasade na prosječnoj obiteljskoj kući?",
    a: "Za prosječnu obiteljsku kuću (120–160 m² fasade) izrada ETICS fasade uobičajeno traje od 2 do 4 tjedna, ovisno o vremenskim uvjetima, visini objekta i odabranoj debljini izolacije.",
  },
  {
    q: "Koja je razlika između bijelog stiropora, grafitnog stiropora i kamene vune?",
    a: "Bijeli stiropor (EPS) je najpovoljnije i najčešće rješenje za standardnu toplinsku izolaciju. Grafitni stiropor ima bolja toplinska svojstva pri istoj debljini zbog dodatka grafita. Kamena vuna je negoriva, paropropusna i preporučuje se za objekte s pojačanim zahtjevima na požarnu zaštitu i difuziju vodene pare.",
  },
  {
    q: "Radite li obnovu i sanaciju starih fasada?",
    a: "Da, radimo sanaciju vlažnih i oštećenih fasada, skidanje stare i oštećene žbuke, popravak pukotina te izradu nove izolacije i završne žbuke preko postojeće podloge gdje je to tehnički izvedivo.",
  },
  {
    q: "Treba li platiti izlazak na teren i procjenu?",
    a: "Dolazimo na pregled i izmjeru objekta na području Zagreba i okolice, nakon čega dobivate pisanu ponudu s točnom cijenom po m² za vaš objekt.",
  },
  {
    q: "Koliko košta fasada po m²?",
    a: "Cijena ovisi o odabranom materijalu i debljini izolacije — bijeli stiropor kreće se od 56 do 73 € po m², grafitni stiropor i kamena vuna od 61 do 79 € po m². Točnu cijenu za vaš objekt dobivate nakon izlaska na teren.",
  },
  {
    q: "Koliko košta obnova stare fasade?",
    a: "Cijena obnove ovisi o stanju postojeće fasade — opsegu skidanja stare žbuke, saniranja vlage i pukotina te debljini nove izolacije. Osnovne cijene materijala po m² iste su kao kod nove izrade fasade, a konačnu ponudu dajemo nakon pregleda stanja na terenu.",
  },
];

const PRICES = [
  { name: "Stiropor (EPS) 10 cm", price: "56 €" },
  { name: "Stiropor (EPS) 15 cm", price: "63 €" },
  { name: "Grafitni stiropor 15 cm", price: "71 €" },
  { name: "Grafitni stiropor 20 cm", price: "79 €" },
  { name: "Kamena vuna 15 cm", price: "71 €" },
  { name: "Kamena vuna 20 cm", price: "79 €" },
];

export default function FasadeZagrebPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-[68px]">
      <FaqJsonLd items={FAQ} />
      <SeoPageHeader />
      <Breadcrumb current="Fasade Zagreb" path="/fasade-zagreb" />

      <Section className="text-center">
        <h1 className="text-3xl md:text-5xl font-black text-[#0B1F3D] mb-5 leading-tight">
          Fasade Zagreb — fasaderi, izrada, izolacija i obnova
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Naš tim fasadera izvodi kompletne fasaderske radove na području Zagreba i okolice — od toplinske
          izolacije novogradnje do sanacije starih i oštećenih fasada. Radimo s provjerenim materijalima i
          dajemo pisanu ponudu nakon izlaska na teren.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6">Što uključuje izrada fasade</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Izrada fasade kod nas obuhvaća pripremu podloge, lijepljenje i tipliranje izolacijskih ploča,
          armiranje s mrežicom, nanošenje temeljnog premaza i završni sloj dekorativne žbuke u boji po
          vašem izboru. Nudimo tri sustava toplinske izolacije ovisno o vašim potrebama i proračunu:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Bijeli stiropor (EPS) — najpovoljnije rješenje za standardnu toplinsku izolaciju obiteljskih kuća i zgrada",
            "Grafitni stiropor — bolja toplinska izolacija pri istoj debljini, preporuka za niskoenergetske objekte",
            "Kamena vuna — negoriv i paropropustan materijal, idealan za objekte s pojačanim protupožarnim zahtjevima",
            "Završne silikonske i akrilne žbuke u širokom izboru boja i struktura (zrno 1,5 i 2,0 mm)",
            "Izrada cokla kulir ili mozaik žbukom, otporne na vlagu i mehanička oštećenja",
            "Montaža aluminijskih klupčica na prozorima i vratima",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle className="size-5 text-[#0B1F3D] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          Osim nove izolacije, radimo i obnovu te sanaciju starih fasada — skidanje dotrajale žbuke,
          saniranje vlage i pukotina te izradu nove izolacije preko postojeće podloge. Radove izvodimo na
          cijelom području grada Zagreba i okolnim naseljima, uključujući {ZAGREB_AREAS}, kao i šire
          zagrebačko područje. Više o samom izboru i nanošenju završne žbuke pročitajte na stranici o{" "}
          <Link href="/dekorativna-zbuka-zagreb" className="text-[#0B1F3D] font-bold hover:underline">
            dekorativnoj žbuci
          </Link>.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Cijena fasade po m²</h2>
        <PriceTable rows={PRICES} />
        <PriceNote />
        <p className="text-center mt-6">
          <Link href="/cjenik" className="text-[#0B1F3D] font-bold hover:underline">
            Pogledajte cijeli cjenik i izračunajte okvirnu cijenu →
          </Link>
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Najčešća pitanja o izradi fasada</h2>
        <FaqList items={FAQ} />
      </Section>

      <Section className="text-center">
        <h2 className="text-xl font-black text-[#0B1F3D] mb-4">Ostale usluge</h2>
        <div className="flex justify-center gap-6 flex-wrap text-[#0B1F3D] font-bold">
          <Link href="/moleraj-zagreb" className="hover:text-[#D4A64A] hover:underline">Moleraj Zagreb</Link>
          <Link href="/keramicarski-radovi-zagreb" className="hover:text-[#D4A64A] hover:underline">Keramičarski radovi Zagreb</Link>
          <Link href="/cjenik" className="hover:text-[#D4A64A] hover:underline">Cjenik</Link>
        </div>
      </Section>

      <CtaBand heading="Zatražite procjenu za vašu fasadu" />
      <SeoPageFooter />
    </main>
  );
}
