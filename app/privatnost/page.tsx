"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang, LangToggle } from "../i18n";

const content = {
  hr: {
    title: "Politika privatnosti",
    updated: "Zadnje ažurirano: studeni 2026.",
    intro:
      "Ova stranica (begoodfasade.com) u vlasništvu je obrta BeGood (\"mi\", \"nas\"). Poštujemo vašu privatnost i u skladu smo s Općom uredbom o zaštiti podataka (GDPR, Uredba (EU) 2016/679) i hrvatskim Zakonom o provedbi Opće uredbe o zaštiti podataka.",
    sections: [
      {
        h: "Voditelj obrade podataka",
        p: "Podaci za kontakt voditelja obrade nalaze se na stranici Impresum. Za sva pitanja o privatnosti možete nas kontaktirati telefonom ili putem WhatsAppa navedenim na stranici.",
      },
      {
        h: "Kolačići i lokalna pohrana",
        p: "Ova stranica ne koristi kolačiće za praćenje, analitiku niti oglašavanje. Jedini podatak koji se sprema lokalno u vašem pregledniku je vaš odabir jezika (hrvatski/engleski) i potvrda da ste pročitali obavijest o kolačićima — oboje putem localStorage, bez slanja na naše servere ili treće strane. Te podatke možete obrisati u svakom trenutku brisanjem podataka stranice u postavkama preglednika.",
      },
      {
        h: "Koje podatke prikupljamo",
        p: "Sama stranica ne sadrži obrazac za kontakt i ne prikuplja osobne podatke automatski. Kada kliknete na poveznicu za telefon ili WhatsApp, napuštate našu stranicu i stupate u kontakt izravno s nama putem vašeg uređaja i aplikacije (npr. WhatsApp, u vlasništvu Meta Platforms Ireland Limited). Podaci koje nam tom prilikom pošaljete (ime, broj telefona, sadržaj poruke) obrađuju se u skladu s politikom privatnosti te aplikacije te ih mi koristimo isključivo radi dogovaranja usluge i izrade ponude.",
      },
      {
        h: "Svrha i pravna osnova obrade",
        p: "Podatke koje nam pošaljete putem telefona ili WhatsAppa koristimo radi odgovaranja na upit, dogovaranja termina procjene i izvedbe radova te izdavanja ponude — na temelju vašeg pristanka i poduzimanja koraka prije sklapanja ugovora (čl. 6(1)(a) i (b) GDPR-a).",
      },
      {
        h: "Čuvanje podataka",
        p: "Podatke klijenata čuvamo onoliko dugo koliko je potrebno za izvršenje usluge i ispunjenje zakonskih obveza (npr. knjigovodstvenih), a zatim ih brišemo ili anonimiziramo.",
      },
      {
        h: "Hosting i tehnički podaci",
        p: "Stranica je statička i hostirana putem Cloudflare Pages. Cloudflare kao davatelj infrastrukture može u standardne tehničke zapisnike (logove) bilježiti IP adresu i podatke o zahtjevu radi sigurnosti i funkcioniranja mreže; mi te zapisnike ne obrađujemo niti ih koristimo u marketinške svrhe. Fontovi se učitavaju lokalno sa stranice (bez zahtjeva prema Google serverima u trenutku posjeta).",
      },
      {
        h: "Vaša prava",
        p: "Imate pravo na pristup, ispravak, brisanje i ograničenje obrade vaših podataka, pravo na prigovor te pravo na prigovor nadzornom tijelu — Agenciji za zaštitu osobnih podataka (AZOP), www.azop.hr. Za ostvarivanje prava obratite nam se kontaktom navedenim na stranici Impresum.",
      },
      {
        h: "Izmjene ove politike",
        p: "Ovu politiku privatnosti možemo povremeno ažurirati. Trenutna verzija uvijek je dostupna na ovoj stranici.",
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: "Last updated: November 2026.",
    intro:
      "This website (begoodfasade.com) is owned by the BeGood craft business (\"we\", \"us\"). We respect your privacy and comply with the General Data Protection Regulation (GDPR, Regulation (EU) 2016/679) and applicable Croatian data protection law.",
    sections: [
      {
        h: "Data controller",
        p: "The data controller's contact details are provided on the Legal Notice page. For any privacy questions, you can reach us by phone or WhatsApp as listed on the site.",
      },
      {
        h: "Cookies and local storage",
        p: "This website does not use tracking, analytics, or advertising cookies. The only data stored locally in your browser is your language choice (Croatian/English) and your acknowledgement of the cookie notice — both via localStorage, never sent to our servers or any third party. You can delete this data at any time by clearing the site's browsing data in your browser settings.",
      },
      {
        h: "What data we collect",
        p: "The website itself has no contact form and does not automatically collect personal data. When you click a phone or WhatsApp link, you leave our website and contact us directly via your device and the relevant app (e.g. WhatsApp, operated by Meta Platforms Ireland Limited). Any data you send us then (name, phone number, message content) is processed according to that app's own privacy policy, and we use it solely to arrange our services and prepare a quote.",
      },
      {
        h: "Purpose and legal basis",
        p: "We use the data you send us by phone or WhatsApp to respond to your inquiry, arrange a site visit and the work itself, and issue a quote — based on your consent and on steps taken prior to entering into a contract (Art. 6(1)(a) and (b) GDPR).",
      },
      {
        h: "Data retention",
        p: "We keep client data for as long as necessary to perform the service and meet legal obligations (e.g. accounting), after which it is deleted or anonymised.",
      },
      {
        h: "Hosting and technical data",
        p: "This site is static and hosted via Cloudflare Pages. Cloudflare, as our infrastructure provider, may record standard technical logs (such as IP address and request data) for network security and operation; we do not process these logs or use them for marketing. Fonts are served locally from this site (no request to Google's servers at the time of your visit).",
      },
      {
        h: "Your rights",
        p: "You have the right to access, rectify, erase and restrict the processing of your data, the right to object, and the right to lodge a complaint with the supervisory authority — the Croatian Personal Data Protection Agency (AZOP), www.azop.hr. To exercise your rights, contact us using the details on the Legal Notice page.",
      },
      {
        h: "Changes to this policy",
        p: "We may update this privacy policy from time to time. The current version is always available on this page.",
      },
    ],
  },
};

export default function PrivacyPage() {
  const { lang } = useLang();
  const c = content[lang];
  return (
    <main className="min-h-screen bg-[#FFFBEB] px-[6%] py-10 max-w-3xl mx-auto">
      <header className="flex items-center justify-between mb-10">
        <Link href="/" className="text-2xl font-black text-[#615B00] tracking-tight">
          Be<span className="text-[#FDEE00]">Good</span>
        </Link>
        <div className="flex items-center gap-4">
          <LangToggle className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/15 text-[#615B00]/70 text-xs font-black hover:border-[#FDEE00] hover:text-[#FDEE00] transition-colors cursor-pointer" />
          <Link href="/" className="inline-flex items-center gap-2 text-[#615B00]/70 hover:text-[#FDEE00] transition-colors text-sm font-bold uppercase tracking-wide">
            <ArrowLeft className="size-4" /> {lang === "hr" ? "Natrag" : "Back"}
          </Link>
        </div>
      </header>

      <h1 className="text-3xl md:text-4xl font-black text-[#615B00] mb-2">{c.title}</h1>
      <p className="text-gray-400 text-sm mb-10">{c.updated}</p>
      <p className="text-gray-600 leading-relaxed mb-10">{c.intro}</p>

      <div className="space-y-8">
        {c.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-black text-[#615B00] mb-2">{s.h}</h2>
            <p className="text-gray-600 leading-relaxed">{s.p}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
