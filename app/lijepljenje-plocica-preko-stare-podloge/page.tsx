import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { SeoPageHeader, SeoPageFooter, Breadcrumb, CtaBand, FaqJsonLd, FaqList, Section, ZAGREB_AREAS } from "@/components/ui/seo-page-shell";

export const metadata: Metadata = {
  title: "Lijepljenje pločica preko stare podloge i postavljanje zimi | BeGood",
  description: "Može li se lijepiti preko starih pločica, parketa ili stiropora, i je li postavljanje pločica zimi moguće. Savjeti struke iz Zagreba — 099 2263774.",
};

const FAQ = [
  {
    q: "Mogu li se nove pločice lijepiti preko starih pločica?",
    a: "Samo ako je postojeća podloga ravna, čvrsto vezana za podlogu i bez oštećenja ili praznog zvuka ispod pločica. Prije lijepljenja se nanosi premaz za poboljšanje prianjanja (most za prianjanje), a nove pločice ne smiju se lijepiti na već jednom nadograđenu podlogu — u tom slučaju staru oblogu treba skinuti.",
  },
  {
    q: "Mogu li se pločice postaviti direktno preko parketa?",
    a: "Ne preporučuje se. Drvo radi (širi se i skuplja s vlagom i temperaturom), pa fugiranje i sama podloga pod pločicama vremenom pucaju. Prije postavljanja pločica parket treba ukloniti ili prekriti krutom podlogom (npr. cementnom ili vlaknocementnom pločom) koja sprječava pomicanje.",
  },
  {
    q: "Mogu li se pločice ili mozaik postaviti preko stiropora na fasadi?",
    a: "Da, uz pravilnu pripremu — ljepilo otporno na vanjske uvjete nanosi se preko armirane mrežice na stiroporu, a zbog manje nosivosti izolacijske ploče u odnosu na zid preporučuju se lakši materijali (mozaik, tanje pločice) umjesto teškog prirodnog kamena.",
  },
  {
    q: "Može li se postavljati pločice zimi?",
    a: "Unutarnji radovi mogu se izvoditi tijekom cijele godine ako je prostor zagrijan. Vanjski radovi (fasade, terase) ovise o temperaturi — ljepila i fug mase zahtijevaju temperaturu iznad otprilike +5°C tijekom nanošenja i sušenja, pa se radovi na niskim temperaturama ili odgađaju ili se prilagođava dinamika rada.",
  },
];

export default function LijepljenjePlocicaPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-[68px]">
      <FaqJsonLd items={FAQ} />
      <SeoPageHeader />
      <Breadcrumb current="Lijepljenje pločica preko stare podloge" path="/lijepljenje-plocica-preko-stare-podloge" />

      <Section className="text-center">
        <h1 className="text-3xl md:text-5xl font-black text-[#0B1F3D] mb-5 leading-tight">
          Lijepljenje pločica preko stare podloge i postavljanje zimi
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Jedno od najčešćih pitanja prije adaptacije: treba li skinuti staru podlogu ili se može
          lijepiti preko nje, i utječe li godišnje doba na izvedbu. Odgovor ovisi o vrsti podloge.
        </p>
        <p className="text-sm text-gray-400 mt-4">Objavljeno: prosinac 2026.</p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6">Preko starih pločica</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Postavljanje novih pločica preko postojećih tehnički je moguće, ali samo pod određenim uvjetima:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Postojeća podloga mora biti ravna, bez napuklih ili šupljih pločica",
            "Pločice moraju biti čvrsto vezane za podlogu — provjera laganim udarcem po površini",
            "Nanosi se premaz za poboljšanje prianjanja prije lijepljenja novog sloja",
            "Ne preporučuje se ako je ispod već jedan sloj nadogradnje (druga ili treća obloga)",
            "Treba uzeti u obzir povišenje poda — utječe na visinu vrata i pragova",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle className="size-5 text-[#0B1F3D] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          U većini slučajeva ipak preporučujemo{" "}
          <Link href="/keramicarski-radovi-zagreb" className="text-[#0B1F3D] font-bold hover:underline">
            skidanje starih pločica
          </Link>{" "}
          radi dugotrajnosti i ravne završne površine — konačnu procjenu dajemo tek nakon pregleda
          stanja na terenu.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6">Preko parketa i stiropora</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Drvene podove (parket, brod pod) ne preporučujemo oblagati pločicama izravno — drvo se širi i
          skuplja s promjenama vlage i temperature, pa fuge i ljepilo vremenom pucaju. Prije postavljanja
          pločica potrebno je ukloniti parket ili preko njega postaviti krutu podlogu koja sprječava
          pomicanje.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Na fasadi je situacija drugačija — pločice i mozaik mogu se lijepiti preko stiropora (EPS)
          ugrađenog u sklopu{" "}
          <Link href="/fasade-zagreb" className="text-[#0B1F3D] font-bold hover:underline">
            toplinske izolacije
          </Link>
          , uz armiranu mrežicu i odgovarajuće ljepilo. Zbog manje nosivosti izolacijske ploče u odnosu na
          zid preporučujemo lakše materijale (mozaik, tanje pločice) umjesto teškog prirodnog kamena.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6">Postavljanje pločica zimi</h2>
        <p className="text-gray-600 leading-relaxed">
          Unutarnji keramičarski radovi mogu se izvoditi tijekom cijele godine ako je prostor zagrijan i
          suh. Vanjski radovi — fasade, terase, balkoni — ovise o vremenskim uvjetima: ljepila i fug mase
          zahtijevaju temperaturu iznad otprilike +5°C tijekom nanošenja i sušenja. Na nižim temperaturama
          radove ili odgađamo do povoljnijih uvjeta ili prilagođavamo dinamiku izvedbe, ovisno o vrsti
          materijala. Dostupni smo na području Zagreba i okolice, uključujući {ZAGREB_AREAS}, tijekom cijele
          godine za procjenu i dogovor termina.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Najčešća pitanja</h2>
        <FaqList items={FAQ} />
      </Section>

      <Section className="text-center">
        <h2 className="text-xl font-black text-[#0B1F3D] mb-4">Povezane usluge</h2>
        <div className="flex justify-center gap-6 flex-wrap text-[#0B1F3D] font-bold">
          <Link href="/keramicarski-radovi-zagreb" className="hover:text-[#D4A64A] hover:underline">Keramičarski radovi Zagreb</Link>
          <Link href="/uredenje-kupaonice-zagreb" className="hover:text-[#D4A64A] hover:underline">Uređenje kupaonice</Link>
          <Link href="/cjenik" className="hover:text-[#D4A64A] hover:underline">Cjenik</Link>
        </div>
      </Section>

      <CtaBand heading="Niste sigurni odgovara li vaša podloga?" />
      <SeoPageFooter />
    </main>
  );
}
