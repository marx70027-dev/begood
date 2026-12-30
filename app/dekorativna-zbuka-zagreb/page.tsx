import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { SeoPageHeader, SeoPageFooter, Breadcrumb, CtaBand, FaqJsonLd, FaqList, Section, ZAGREB_AREAS } from "@/components/ui/seo-page-shell";

export const metadata: Metadata = {
  title: "Dekorativna žbuka i silikonska fasada Zagreb | BeGood",
  description: "Nanošenje silikonske i akrilne dekorativne žbuke na fasadu u Zagrebu i okolici — izbor boja i struktura, otporno na vlagu i vremenske uvjete. Procjena na terenu — 099 2263774.",
};

const FAQ = [
  {
    q: "Koja je razlika između silikonske i akrilne žbuke?",
    a: "Silikonska žbuka je paropropusna i vodoodbojna, pa je manje podložna stvaranju algi i mrlja te duže zadržava svježi izgled. Akrilna žbuka je povoljnija varijanta s dobrom elastičnošću, ali nešto manjom paropropusnošću od silikonske.",
  },
  {
    q: "Mogu li staviti dekorativnu žbuku na postojeću fasadu bez nove izolacije?",
    a: "Ako je postojeća podloga ravna, čvrsta i bez vlage, u nekim je slučajevima moguće nanijeti novi sloj žbuke preko postojeće. Stanje podloge uvijek provjeravamo na terenu prije nego damo konačnu ponudu.",
  },
  {
    q: "Koja je veličina zrna žbuke najčešća?",
    a: "Najčešće radimo sa zrnom 1,5 mm i 2,0 mm, ovisno o željenom izgledu i vrsti podloge — sitnije zrno daje gladi izgled, krupnije bolje prikriva manje nepravilnosti podloge.",
  },
  {
    q: "Koliko traje nanošenje dekorativne žbuke na fasadu kuće?",
    a: "Za prosječnu obiteljsku kuću nanošenje završne žbuke, uključujući pripremu podloge i sušenje između slojeva, traje otprilike tjedan dana, ovisno o vremenskim uvjetima i veličini objekta.",
  },
];

export default function DekorativnaZbukaZagrebPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-[68px]">
      <FaqJsonLd items={FAQ} />
      <SeoPageHeader />
      <Breadcrumb current="Dekorativna žbuka Zagreb" path="/dekorativna-zbuka-zagreb" />

      <Section className="text-center">
        <h1 className="text-3xl md:text-5xl font-black text-[#0B1F3D] mb-5 leading-tight">
          Dekorativna žbuka i silikonska fasada Zagreb
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Nanosimo silikonsku, akrilnu i dekorativnu žbuku na nove i postojeće fasade u Zagrebu i okolici,
          u širokom izboru boja i struktura zrna.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6">Vrste žbuke koje nanosimo</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Završni sloj žbuke određuje izgled i trajnost fasade. Ovisno o željama i proračunu, nudimo:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Silikonsku žbuku — paropropusna i vodoodbojna, dugotrajno zadržava svjež izgled",
            "Akrilnu žbuku — povoljnija varijanta s dobrom elastičnošću",
            "Dekorativnu žbuku u strukturama zrna 1,5 i 2,0 mm, u širokom izboru boja",
            "Cokl žbuku (kulir ili mozaik) otpornu na vlagu i mehanička oštećenja uz temelje",
            "Pripremu podloge — armiranje s mrežicom i nanošenje temeljnog premaza prije završnog sloja",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle className="size-5 text-[#0B1F3D] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-600 leading-relaxed">
          Žbuku nanosimo i kao dio kompletne{" "}
          <Link href="/fasade-zagreb" className="text-[#0B1F3D] font-bold hover:underline">
            izrade fasade s novom izolacijom
          </Link>
          , i samostalno na postojeću fasadu gdje stanje podloge to dopušta. Dostupni smo na cijelom
          području grada Zagreba i okolnim naseljima, uključujući {ZAGREB_AREAS}.
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-black text-[#0B1F3D] mb-6 text-center">Najčešća pitanja o dekorativnoj žbuci</h2>
        <FaqList items={FAQ} />
      </Section>

      <CtaBand heading="Zatražite procjenu za žbuku na vašoj fasadi" />
      <SeoPageFooter />
    </main>
  );
}
