import type { Metadata } from "next";
import { SeoPageHeader, SeoPageFooter, Breadcrumb, CtaBand, PriceTable, PriceNote, Section } from "@/components/ui/seo-page-shell";
import PriceCalculator from "@/components/ui/price-calculator";

export const metadata: Metadata = {
  title: "Cjenik — fasade, moleraj, keramika | BeGood Zagreb",
  description: "Cjenik usluga BeGood: cijene fasada, molerskih i keramičarskih radova po m². Izračunajte okvirnu cijenu vašeg projekta ili zatražite besplatnu ponudu.",
};

const FASADE_PRICES = [
  { name: "Stiropor (EPS) 10 cm", price: "33 – 46 €" },
  { name: "Stiropor (EPS) 12 cm", price: "34 – 50 €" },
  { name: "Stiropor (EPS) 15 cm", price: "44 – 50 €" },
  { name: "Stiropor (EPS) 20 cm", price: "50 – 56 €" },
  { name: "Grafitni stiropor 12 cm", price: "44 – 50 €" },
  { name: "Grafitni stiropor 15 cm", price: "50 – 56 €" },
  { name: "Grafitni stiropor 20 cm", price: "56 – 69 €" },
  { name: "Kamena vuna 12 cm", price: "50 – 63 €" },
  { name: "Kamena vuna 15 cm", price: "63 – 69 €" },
  { name: "Kamena vuna 20 cm", price: "69 – 75 €" },
];

const MOLERAJ_PRICES = [
  { name: "Bojanje u bijelo (2 sloja, s materijalom)", price: "3,50 – 5,50 €" },
  { name: "Bojanje u boji (2 sloja, s materijalom)", price: "4,50 – 7,00 €" },
  { name: "Gletanje (2 ruke + brušenje, s materijalom)", price: "6,00 – 9,00 €" },
  { name: "Komplet gletanje + brušenje + bojanje u bijelo", price: "9,50 – 14,00 €" },
  { name: "Struganje stare boje + impregnacija podloge", price: "2,50 – 4,50 €" },
  { name: "Ugradnja aluminijskih kutnih profila", price: "2,50 – 4,00 €/m¹" },
];

const KERAMIKA_PRICES = [
  { name: "Postavljanje i fugiranje standardnih pločica", price: "15 – 30 €" },
  { name: "Postavljanje vanjskih / zahtjevnijih pločica", price: "28 – 60 €" },
  { name: "Hidroizolacija zidova (kupaonice)", price: "12,80 – 25 €" },
  { name: "Hidroizolacija poda (kupaonice, balkoni, terase)", price: "24 – 35 €" },
  { name: "Ravnanje podloge", price: "14,40 – 20 €" },
  { name: "Skidanje starih pločica", price: "5,60 – 20 €" },
  { name: "Silikoniranje spojeva", price: "1,60 – 4 €/m¹" },
];

export default function CjenikPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      <SeoPageHeader />
      <Breadcrumb current="Cjenik" />

      <Section className="text-center">
        <h1 className="text-3xl md:text-5xl font-black text-[#0EA5E9] mb-5 leading-tight">
          Cjenik usluga
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          U nastavku je pregled okvirnih tržišnih cijena za fasaderske, molerske i keramičarske radove.
          Odaberite uslugu i unesite kvadraturu u kalkulatoru ispod za procjenu cijene vašeg projekta, ili
          zatražite besplatan izlazak na teren za točnu ponudu.
        </p>
      </Section>

      <Section>
        <PriceCalculator />
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0EA5E9] mb-6">Što utječe na konačnu cijenu</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Cijene u ovom cjeniku su okvirne i predstavljaju prosjek na tržištu Republike Hrvatske za 2026.
          godinu. Konačna cijena za vaš projekt ovisi o nekoliko faktora koje procjenjujemo prilikom
          besplatnog izlaska na teren:
        </p>
        <ul className="space-y-3 mb-4">
          {[
            "Odabrani materijal i debljina izolacije (kod fasada), odnosno vrsta i format pločica (kod keramike)",
            "Veličina i pristupačnost objekta — visina zgrade, potreba za skelom, udaljenost i parkiranje",
            "Stanje postojeće podloge — je li potrebna dodatna priprema, sanacija vlage ili skidanje starog materijala",
            "Složenost radova — ravne površine se brže i jeftinije izvode od detalja, kutova i nestandardnih oblika",
            "Rok izvedbe i razdoblje u godini — ljetni termini za fasaderske radove uobičajeno su najtraženiji",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="text-[#9D00F2] font-black">•</span>
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          Zato uvijek preporučujemo besplatan izlazak na teren prije donošenja odluke — na licu mjesta
          izmjerimo točnu kvadraturu, procijenimo stanje podloge i dogovorimo materijal koji najbolje
          odgovara vašem proračunu, nakon čega dobivate pisanu ponudu s fiksnom cijenom za cijeli projekt.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0EA5E9] mb-6 text-center">Cijena fasada po m²</h2>
        <PriceTable rows={FASADE_PRICES} />
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0EA5E9] mb-6 text-center">Cijena molerskih radova po m²</h2>
        <PriceTable rows={MOLERAJ_PRICES} />
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0EA5E9] mb-6 text-center">Cijena keramičarskih radova po m²</h2>
        <PriceTable rows={KERAMIKA_PRICES} />
        <PriceNote />
      </Section>

      <CtaBand heading="Trebate točnu ponudu? Javite nam se za besplatnu procjenu" />
      <SeoPageFooter />
    </main>
  );
}
