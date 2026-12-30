import type { Metadata } from "next";
import Link from "next/link";
import { SeoPageHeader, SeoPageFooter, Breadcrumb, CtaBand, FaqJsonLd, FaqList, Section, ZAGREB_AREAS } from "@/components/ui/seo-page-shell";

export const metadata: Metadata = {
  title: "Česta pitanja — fasade, moleraj, keramika | BeGood",
  description: "Odgovori na najčešća pitanja o izradi fasada, moleraju i keramičarskim radovima u Zagrebu: rokovi, materijali, cijene i područje rada. Pozovite 099 2263774.",
};

const FAQ = [
  { q: "Koliko traje procjena na terenu?", a: "Dolazimo na teren u dogovoreno vrijeme, izmjerimo prostor i odmah damo okvirnu usmenu procjenu. Pisanu ponudu dobivate u pravilu unutar 24h." },
  { q: "Koje područje pokrivate?", a: "Zagreb i cijela okolica — Novi Zagreb, Sesvete, Dubrava, Trešnjevka, Črnomerec, Velika Gorica, Samobor i Zaprešić. Za lokacije izvan toga, javite nam se pa dogovaramo posebno." },
  { q: "Koliko traje izrada fasade na obiteljskoj kući?", a: "Za prosječnu kuću izrada ETICS fasade (stiropor, grafitni stiropor ili kamena vuna) traje 2 do 4 tjedna, ovisno o vremenskim uvjetima i veličini objekta." },
  { q: "Radite li sanaciju starih i vlažnih fasada?", a: "Da, radimo skidanje oštećene žbuke, saniranje pukotina i vlage te izradu nove izolacije i završne žbuke na starim objektima." },
  { q: "Koja je razlika između bijelog stiropora, grafitnog stiropora i kamene vune?", a: "Bijeli stiropor je najpovoljnije rješenje, grafitni stiropor ima bolju izolaciju pri istoj debljini, a kamena vuna je negoriva i paropropusna — preporuka za pojačane protupožarne zahtjeve." },
  { q: "Treba li prije bojanja uvijek gletati zidove?", a: "Ne nužno — ako su zidovi ravni, dovoljno je bojanje u dva sloja. Gletanje preporučujemo kod neravnina i pukotina." },
  { q: "Koliko traje moleraj jednog stana?", a: "Za stan od 60–70 m² (gletanje, brušenje, bojanje) radovi uobičajeno traju 4 do 7 radnih dana." },
  { q: "Radite li i male popravke, ne samo veće projekte?", a: "Da — primamo manje sanacije (npr. krpanje fasade, moleraj jedne prostorije) i veće cjelovite projekte." },
  { q: "Radite li kompletnu adaptaciju kupaonice?", a: "Da, uključujući skidanje starih pločica, hidroizolaciju, ravnanje podloge i postavljanje novih pločica, kamena ili mozaika." },
  { q: "Je li hidroizolacija obavezna u kupaonici?", a: "Da, hidroizolacija zidova i poda u mokrim čvorovima obavezna je prema pravilima struke i sprječava prodor vlage u konstrukciju." },
  { q: "Postavljate li pločice na terase i balkone?", a: "Da, radimo oblaganje terasa, balkona i vanjskih stepenica protuklizim pločicama i prirodnim kamenom, uz odgovarajući pad za odvodnju vode." },
  { q: "Mogu li se nove pločice postaviti preko starih?", a: "U pojedinim slučajevima je to moguće ako je podloga ravna i čvrsta, no u većini slučajeva preporučujemo skidanje starih pločica." },
  { q: "Koliko košta fasada po m²?", a: "Ovisno o odabranom materijalu i debljini izolacije, cijena se kreće od 56 € za bijeli stiropor 10 cm do 79 € za grafitni stiropor ili kamenu vunu 20 cm. Točnu cijenu dajemo nakon izlaska na teren." },
  { q: "Koliko košta bojanje stana?", a: "Bojanje zidova i stropova u dva sloja je 7 €/m² (bijelo) ili 7,50 €/m² (u boji), gletanje s brušenjem 9 €/m², a kompletno gletanje, brušenje i bojanje 16 €/m²." },
  { q: "Koliko košta postavljanje pločica po m²?", a: "Postavljanje standardnih pločica je 27 €/m², a vanjskih ili zahtjevnijih pločica 32 €/m². Hidroizolacija zidova je 18 €/m², a poda 27 €/m²." },
  { q: "Postavljate li tapete?", a: "Da, postavljamo tapete na pripremljene, ravne zidove. Cijena je na upit jer ovisi o vrsti tapete i stanju podloge." },
];

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-[68px]">
      <FaqJsonLd items={FAQ} />
      <SeoPageHeader />
      <Breadcrumb current="Česta pitanja" path="/faq" />

      <Section className="text-center">
        <h1 className="text-3xl md:text-5xl font-black text-[#0B1F3D] mb-5 leading-tight">
          Česta pitanja
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Odgovori na pitanja koja nam klijenti najčešće postavljaju o fasadama, moleraju i
          keramičarskim radovima u Zagrebu, {ZAGREB_AREAS} i okolici. Ne nalazite odgovor koji
          tražite? <Link href="/#kontakt" className="text-[#0B1F3D] font-bold hover:underline">Javite nam se izravno</Link>.
        </p>
      </Section>

      <Section>
        <FaqList items={FAQ} />
        <p className="text-center mt-10">
          <Link href="/cjenik" className="text-[#0B1F3D] font-bold hover:underline">
            Pogledajte cijeli cjenik i izračunajte okvirnu cijenu →
          </Link>
        </p>
      </Section>

      <CtaBand heading="Imate pitanje koje ovdje nema odgovor?" />
      <SeoPageFooter />
    </main>
  );
}
