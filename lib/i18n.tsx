"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { faqHr, faqEn, type FaqItem } from "./faq-data";

export type Lang = "hr" | "en";
export type { FaqItem };

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceItem {
  title: string;
  desc: string;
  bullets: string[];
}

export interface ComparisonRow {
  label: string;
  starter: string;
  growth: string;
  webapp: string;
}

export interface GlanceItem {
  label: string;
  value: string;
}

interface NavDict {
  home: string;
  portfolio: string;
  services: string;
  about: string;
  contact: string;
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  ctaButton: string;
}

interface FooterDict {
  tagline: string;
  navTitle: string;
  contactTitle: string;
  emailLabel: string;
  phoneLabel: string;
  locationLabel: string;
  locationValue: string;
  rights: string;
  madeWith: string;
}

interface ThemeDict {
  toLight: string;
  toDark: string;
  system: string;
}

interface Dict {
  nav: NavDict;
  footer: FooterDict;
  theme: ThemeDict;

  heroTitle: string;
  heroSubtitle: string;
  heroEnLine: string;
  scrollHint: string;
  citiesTitle: string;
  citiesSubtitle: string;
  citiesCount: string;
  stats: StatItem[];
  aiTag: string;
  aiTitle: string;
  aiBody: string;
  aiCommandLabel: string;
  aiResultLine1: string;
  aiResultLine2: string;
  aiBullets: string[];
  aiLearnMore: string;
  portfolioTag: string;
  portfolioTitle: string;
  portfolioHint: string;
  portfolioFooter: string;
  portfolioViewAll: string;

  videoShowcaseTag: string;
  videoShowcaseTitle: string;
  videoShowcaseSubtitle: string;

  processTag: string;
  processTitle: string;
  processSubtitle: string;
  processSteps: ProcessStep[];

  socialProofTag: string;
  socialProofTitle: string;
  socialProofBullets: string[];

  homeCtaTitle: string;
  homeCtaSubtitle: string;
  homeCtaPrimary: string;
  homeCtaSecondary: string;

  formBadge: string;
  formTitlePre: string;
  formTitleHighlight: string;
  formSubtitle: string;
  faqTitle: string;
  faq: FaqItem[];
  phoneLabel: string;
  phonePlaceholder: string;
  countryLabel: string;
  countryPlaceholder: string;
  businessLabel: string;
  businessPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  serviceNeededLabel: string;
  serviceNeededPlaceholder: string;
  serviceNeededOptions: string[];
  budgetLabel: string;
  budgetPlaceholder: string;
  budgetOptions: string[];
  timelineLabel: string;
  timelinePlaceholder: string;
  timelineOptions: string[];
  goalsLabel: string;
  goalsPlaceholder: string;
  submitBtn: string;
  submittingBtn: string;
  tooManyBtn: string;
  privacyNote: string;
  submitError: string;
  thankYouTitle: string;
  thankYouBody: string;
  yourDetails: string;
  errorPhoneRequired: string;
  errorPhoneInvalid: string;
  errorCountryRequired: string;
  errorBusinessRequired: string;
  errorMessageTooLong: string;
  errorEmailInvalid: string;
  backToTop: string;
  stickyCta: string;

  // Portfolio page
  portfolioPageTitle: string;
  portfolioPageSubtitle: string;
  filterAll: string;
  catWebDesign: string;
  catWebDevelopment: string;
  catLandingPages: string;
  catEcommerce: string;
  catVideoShowcases: string;
  searchPlaceholder: string;
  sortLabel: string;
  sortDefault: string;
  sortAz: string;
  noResults: string;
  watchVideo: string;
  closeTheater: string;
  resultsCount: (n: number) => string;
  problemLabel: string;
  solutionLabel: string;

  // Services page
  servicesPageTitle: string;
  servicesPageSubtitle: string;
  services: ServiceItem[];
  estimatorTag: string;
  estimatorTitle: string;
  estimatorSubtitle: string;
  estimatorProjectTypeLabel: string;
  estimatorProjectTypeOptions: string[];
  estimatorComplexityLabel: string;
  estimatorComplexityOptions: string[];
  estimatorSeoTierLabel: string;
  estimatorSeoTierOptions: string[];
  estimatorTimelineLabel: string;
  estimatorTimelineOptions: string[];
  estimatorResultTitle: string;
  estimatorResultScope: string;
  estimatorResultTimeline: string;
  estimatorResultSeo: string;
  estimatorResultInvestment: string;
  estimatorInvestmentPlaceholder: string;
  estimatorDisclaimer: string;
  estimatorCta: string;
  comparisonTag: string;
  comparisonTitle: string;
  comparisonSubtitle: string;
  comparisonColStarter: string;
  comparisonColGrowth: string;
  comparisonColWebapp: string;
  comparisonRows: ComparisonRow[];

  // About page
  aboutPageTitle: string;
  aboutPageSubtitle: string;
  philosophyTitle: string;
  philosophyParagraphs: string[];
  standardsTag: string;
  standardsTitle: string;
  standardsSubtitle: string;
  standardsBullets: string[];
  aiExplainerTag: string;
  aiExplainerTitle: string;
  aiExplainerSubtitle: string;
  aiExplainerBullets: string[];
  glanceTitle: string;
  glanceItems: GlanceItem[];
  behindScenesTitle: string;
  behindScenesBody: string;

  // Contact page
  contactPageTitle: string;
  contactPageSubtitle: string;
  directContactTitle: string;
  directEmailLabel: string;
  directEmailValue: string;
  directPhoneLabel: string;
  directPhoneValue: string;
  directLocationLabel: string;
  directLocationValue: string;
  contactFaqIntro: string;
}

const dictionaries: Record<Lang, Dict> = {
  hr: {
    nav: {
      home: "Početna",
      portfolio: "Portfolio",
      services: "Usluge",
      about: "O nama",
      contact: "Kontakt",
      skipToContent: "Preskoči na sadržaj",
      openMenu: "Otvori izbornik",
      closeMenu: "Zatvori izbornik",
      ctaButton: "Zatraži ponudu",
    },
    footer: {
      tagline: "Izrada web stranica za cijelu Hrvatsku — dizajn, razvoj i AI vidljivost u jednom paketu.",
      navTitle: "Navigacija",
      contactTitle: "Kontakt",
      emailLabel: "Email",
      phoneLabel: "Telefon",
      locationLabel: "Lokacija",
      locationValue: "Zagreb, Hrvatska",
      rights: "Sva prava pridržana.",
      madeWith: "Izrađeno u Next.js-u, s fokusom na brzinu i pristupačnost.",
    },
    theme: {
      toLight: "Prebaci na svijetlu temu",
      toDark: "Prebaci na tamnu temu",
      system: "Sistemska tema",
    },

    heroTitle: "Izrada web stranica za cijelu Hrvatsku",
    heroSubtitle:
      "Zagreb, Split, Rijeka, Osijek, Zadar, Pula, Dubrovnik... Mala ili ogromna stranica. Domena, hosting, dizajn i SEO - sve uključeno.",
    heroEnLine: "Any website, anywhere in Croatia.",
    scrollHint: "Skrolaj za više",
    citiesTitle: "Radimo u svim gradovima",
    citiesSubtitle: "Bez obzira jesi li u glavnom gradu ili manjem mjestu — dolazimo do tebe, online i uživo.",
    citiesCount: "14+ gradova diljem Hrvatske",
    stats: [
      { value: 14, suffix: "+", label: "Gradova pokriveno" },
      { value: 24, suffix: "h", label: "Vrijeme odgovora" },
      { value: 100, suffix: "%", label: "Responzivan dizajn" },
      { value: 2, suffix: " jezika", label: "Hrvatski i engleski" },
    ],
    aiTag: "AI Vidljivost",
    aiTitle: "Tvoju stranicu prepoznaje i umjetna inteligencija",
    aiBody: "Svaka stranica koju napravimo dolazi s llms.txt datotekom koja AI alatima (ChatGPT, Claude, Perplexity...) jasno govori tko si i čime se baviš — tako te lakše pronalaze i preporučuju.",
    aiCommandLabel: "AI čita weblirev.com/llms.txt",
    aiResultLine1: "Usluga: Izrada web stranica za cijelu Hrvatsku",
    aiResultLine2: "Status: Prepoznato ✓",
    aiBullets: [
      "Core Web Vitals kao prioritet — brzo učitavanje, stabilan prikaz, odzivna interakcija",
      "Strukturirani podaci (JSON-LD) na svakoj stranici za pretraživače i AI alate",
      "llms.txt datoteka — jasan sažetak biznisa za AI asistente",
      "Čist semantički HTML i jasna hijerarhija naslova",
    ],
    aiLearnMore: "Kako AI i tražilice čitaju moderne stranice",
    portfolioTag: "Naši radovi",
    portfolioTitle: "Pogledaj što smo već napravili",
    portfolioHint: "Pogledaj naš rad uživo",
    portfolioFooter: "Bavimo se i drugim vrstama biznisa — javi nam se za svoju ideju.",
    portfolioViewAll: "Pogledaj cijeli portfolio",

    videoShowcaseTag: "Video dokaz rada",
    videoShowcaseTitle: "Stranice koje smo izradili, u pokretu",
    videoShowcaseSubtitle: "Kratki video prikazi stvarnih projekata — bez stock snimki, bez izmišljenih primjera.",

    processTag: "Proces",
    processTitle: "Kako izgleda suradnja s nama",
    processSubtitle: "Jasan, transparentan proces od prvog poziva do stranice koja radi za tebe.",
    processSteps: [
      { step: "01", title: "Upoznavanje", desc: "Kratki razgovor o tvom biznisu, ciljevima i tome kome se obraćaš online." },
      { step: "02", title: "Dizajn", desc: "Predlažemo strukturu i izgled stranice prilagođen tvojoj djelatnosti i publici." },
      { step: "03", title: "Izrada", desc: "Gradimo stranicu — brzu, responzivnu i spremnu za pretraživače i AI alate." },
      { step: "04", title: "Revizije", desc: "Prolazimo kroz do 3 kruga izmjena kako bi rezultat odgovarao tvojoj viziji." },
      { step: "05", title: "Lansiranje i rast", desc: "Objavljujemo stranicu i, po želji, nastavljamo s održavanjem i unapređenjima." },
    ],

    socialProofTag: "Zašto WebliRev",
    socialProofTitle: "Transparentno, bez isprazne priče",
    socialProofBullets: [
      "Svi projekti u portfoliju su stvarni klijenti, prikazani stvarnim video snimkama njihovih stranica.",
      "Jasna komunikacija i realni vremenski okviri — bez skrivenih troškova.",
      "Tehnički fokus na brzinu, pristupačnost i vidljivost u tražilicama i AI alatima.",
      "Hosting, održavanje i sigurnosne kopije uključeni, bez iznenađenja.",
    ],

    homeCtaTitle: "Spreman/na za svoju web stranicu?",
    homeCtaSubtitle: "Ispuni kratku formu i javit ćemo ti se s prilagođenim prijedlogom u roku od 24 sata.",
    homeCtaPrimary: "Zatraži besplatnu ponudu",
    homeCtaSecondary: "Pogledaj usluge",

    formBadge: "weblirev.com",
    formTitlePre: "Napravimo tvoju ",
    formTitleHighlight: "web stranicu",
    formSubtitle: "Ispuni formu ispod i javit ćemo ti se s ponudom prilagođenom tvom biznisu.",
    faqTitle: "Često postavljana pitanja",
    faq: faqHr,
    phoneLabel: "Broj telefona",
    phonePlaceholder: "+385 91 234 5678",
    countryLabel: "Država",
    countryPlaceholder: "Odaberi državu...",
    businessLabel: "Vrsta biznisa",
    businessPlaceholder: "Za što trebaš web stranicu?",
    messageLabel: "Dodatna poruka (opcionalno)",
    messagePlaceholder: "Opiši što želiš na svojoj stranici...",
    nameLabel: "Ime i prezime",
    namePlaceholder: "Ime Prezime",
    emailLabel: "Email (opcionalno)",
    emailPlaceholder: "ime@primjer.com",
    companyLabel: "Tvrtka / postojeća stranica (opcionalno)",
    companyPlaceholder: "Naziv tvrtke ili trenutna web adresa",
    serviceNeededLabel: "Usluga koja te interesira (opcionalno)",
    serviceNeededPlaceholder: "Odaberi uslugu...",
    serviceNeededOptions: [
      "Web dizajn",
      "Web razvoj",
      "CRO / UX optimizacija",
      "Tehnički SEO",
      "AI / GEO optimizacija",
      "Održavanje i rast",
      "Nisam siguran/na",
    ],
    budgetLabel: "Okvirni budžet (opcionalno)",
    budgetPlaceholder: "Odaberi raspon...",
    budgetOptions: ["Do 500 €", "500 – 1.500 €", "1.500 – 5.000 €", "5.000 €+", "Nisam siguran/na"],
    timelineLabel: "Vremenski okvir (opcionalno)",
    timelinePlaceholder: "Odaberi okvir...",
    timelineOptions: ["Što prije", "2–4 tjedna", "1–3 mjeseca", "Flexibilno / bez žurbe"],
    goalsLabel: "Što želiš postići? (opcionalno)",
    goalsPlaceholder: "npr. više upita, online prodaja, profesionalniji izgled...",
    submitBtn: "Pošalji upit",
    submittingBtn: "Šaljem...",
    tooManyBtn: "Previše pokušaja",
    privacyNote: "Tvoji podaci su sigurni i koriste se samo za kontaktiranje.",
    submitError: "Nešto je pošlo po krivu. Pokušaj ponovno.",
    thankYouTitle: "Hvala ti!",
    thankYouBody: "Tvoj upit je zaprimljen. Javit ćemo ti se u roku od 24 sata telefonom ili porukom.",
    yourDetails: "Tvoji podaci",
    errorPhoneRequired: "Broj telefona je obavezan",
    errorPhoneInvalid: "Neispravan format broja",
    errorCountryRequired: "Molimo odaberi državu",
    errorBusinessRequired: "Molimo odaberi vrstu biznisa",
    errorMessageTooLong: "Poruka je predugačka (max 1000 znakova)",
    errorEmailInvalid: "Neispravan format email adrese",
    backToTop: "Na vrh",
    stickyCta: "Pošalji upit",

    portfolioPageTitle: "Portfolio",
    portfolioPageSubtitle: "Svi projekti su stvarni klijenti. Filtriraj po vrsti usluge ili pretraži po nazivu.",
    filterAll: "Sve",
    catWebDesign: "Web dizajn",
    catWebDevelopment: "Web razvoj",
    catLandingPages: "Landing stranice",
    catEcommerce: "E-commerce",
    catVideoShowcases: "Video prikazi",
    searchPlaceholder: "Pretraži projekte...",
    sortLabel: "Sortiraj",
    sortDefault: "Zadano",
    sortAz: "Naziv A-Z",
    noResults: "Nema projekata koji odgovaraju filtru.",
    watchVideo: "Pogledaj video",
    closeTheater: "Zatvori",
    resultsCount: (n: number) => `${n} ${n === 1 ? "projekt" : "projekata"}`,
    problemLabel: "Problem",
    solutionLabel: "Rješenje",

    servicesPageTitle: "Usluge",
    servicesPageSubtitle: "Od prve ideje do stranice koja radi za tebe — dizajn, razvoj, SEO i rast, sve na jednom mjestu.",
    services: [
      {
        title: "Web dizajn",
        desc: "Vizualni identitet i struktura stranice prilagođena tvojoj djelatnosti i publici.",
        bullets: ["Prilagođen dizajn (ne predložak)", "Responzivno za sve uređaje", "Fokus na brzinu učitavanja"],
      },
      {
        title: "Web razvoj",
        desc: "Izrada brzih, sigurnih i lako održivih web stranica i web aplikacija.",
        bullets: ["Moderne tehnologije (Next.js/React)", "Čist, održiv kod", "Integracije po potrebi (plaćanja, forme, baze)"],
      },
      {
        title: "CRO / UX optimizacija",
        desc: "Unapređujemo tok korisnika kroz stranicu kako bi više posjetitelja postalo upit ili kupnja.",
        bullets: ["Jasni pozivi na akciju (CTA)", "Testiranje i unapređenje forme za upite", "Analiza ponašanja korisnika"],
      },
      {
        title: "Tehnički SEO",
        desc: "Tehnički temelji koje tražilice vole — brzina, struktura, strukturirani podaci.",
        bullets: ["Core Web Vitals optimizacija", "Semantički HTML i meta podaci", "Sitemap, robots.txt i kanoničke URL adrese"],
      },
      {
        title: "AI / GEO optimizacija",
        desc: "Priprema stranice da je razumiju i preporučuju AI alati i asistenti za pretraživanje.",
        bullets: ["llms.txt i llms-full.txt datoteke", "JSON-LD strukturirani podaci", "Jasan, činjenični sadržaj pogodan za citiranje"],
      },
      {
        title: "Održavanje i rast",
        desc: "Mjesečna podrška, sigurnosne kopije, ažuriranja i postupna unapređenja stranice.",
        bullets: ["Hosting, SSL i sigurnosne kopije", "Redovita ažuriranja i nadzor", "Postupna poboljšanja na temelju podataka"],
      },
    ],
    estimatorTag: "Interaktivni alat",
    estimatorTitle: "Procjena opsega i investicije",
    estimatorSubtitle: "Odaberi parametre projekta za okvirni, neobvezujući sažetak opsega. Konačnu ponudu šaljemo nakon kratkog razgovora.",
    estimatorProjectTypeLabel: "Vrsta projekta",
    estimatorProjectTypeOptions: ["Landing stranica", "Poslovna web stranica", "Web aplikacija", "E-commerce"],
    estimatorComplexityLabel: "Broj stranica / složenost",
    estimatorComplexityOptions: ["1 stranica", "2–5 stranica", "6–15 stranica", "15+ stranica / prilagođene funkcije"],
    estimatorSeoTierLabel: "SEO / AI razina",
    estimatorSeoTierOptions: ["Osnovno (tehnički temelji)", "Growth (SEO + llms.txt + JSON-LD)", "Premium (kontinuirana optimizacija)"],
    estimatorTimelineLabel: "Vremenski okvir",
    estimatorTimelineOptions: ["Standardno", "Ubrzano (express)"],
    estimatorResultTitle: "Sažetak opsega (vodič, ne ponuda)",
    estimatorResultScope: "Opseg",
    estimatorResultTimeline: "Okvirni rok",
    estimatorResultSeo: "SEO / AI razina",
    estimatorResultInvestment: "Okvirna investicija",
    estimatorInvestmentPlaceholder: "500 € – 1000 €, ovisno o opsegu (točna cijena po dogovoru)",
    estimatorDisclaimer: "Ovo je automatski generirani vodič, ne službena ponuda. Konačna cijena i rok ovise o detaljima razgovora i stvarnom opsegu posla.",
    estimatorCta: "Pretvori ovo u pravu ponudu",
    comparisonTag: "Usporedba",
    comparisonTitle: "Koji paket odgovara tvom biznisu?",
    comparisonSubtitle: "Opća usporedba razina usluge — konačan opseg uvijek prilagođavamo razgovoru s tobom.",
    comparisonColStarter: "Starter stranica",
    comparisonColGrowth: "Growth platforma",
    comparisonColWebapp: "Web app + retainer",
    comparisonRows: [
      { label: "Broj stranica", starter: "1–3", growth: "4–10", webapp: "10+ / prilagođeno" },
      { label: "Prilagođen dizajn", starter: "Da", growth: "Da", webapp: "Da, napredni UI/UX" },
      { label: "Tehnički SEO temelji", starter: "Da", growth: "Da, proširено", webapp: "Da, kontinuirano" },
      { label: "llms.txt / AI vidljivost", starter: "Osnovno", growth: "Da", webapp: "Da, kontinuirano" },
      { label: "Broj revizija", starter: "Do 2", growth: "Do 3", webapp: "Po dogovoru" },
      { label: "Okvirni rok izrade", starter: "3–5 radnih dana", growth: "1–3 tjedna", webapp: "Po dogovoru, fazno" },
      { label: "Hosting i održavanje", starter: "Uključeno", growth: "Uključeno", webapp: "Uključeno + retainer" },
      { label: "Podrška nakon lansiranja", starter: "Email", growth: "Email + telefon", webapp: "Dedicirani kanal" },
      { label: "Okvirna cijena", starter: "od 500 €", growth: "500 € – 1000 €", webapp: "Po dogovoru" },
    ],

    aboutPageTitle: "O nama",
    aboutPageSubtitle: "WebliRev je agencija za izradu web stranica fokusirana na hrvatsko tržište — s tehničkim standardima koji idu ukorak s međunarodnom konkurencijom.",
    philosophyTitle: "Naša filozofija",
    philosophyParagraphs: [
      "Vjerujemo da mala i srednja hrvatska poduzeća zaslužuju istu kvalitetu weba kao i veliki igrači — brzu, pristupačnu stranicu koju razumiju i ljudi i AI alati.",
      "Ne koristimo gotove predloške bez razmišljanja — svaka stranica se gradi na temelju stvarne djelatnosti, publike i cilja klijenta.",
      "Tehnička kvaliteta (brzina, pristupačnost, SEO) nije dodatak — to je temelj na kojem gradimo svaki projekt od prvog dana.",
    ],
    standardsTag: "Standard kvalitete",
    standardsTitle: "Inženjerski standard na kojem inzistiramo",
    standardsSubtitle: "Konkretni, mjerljivi ciljevi za svaki projekt koji izradimo — ne prazne riječi.",
    standardsBullets: [
      "Core Web Vitals u cilju: LCP < 2.5s, INP < 200ms, CLS < 0.1",
      "Pristupačnost (accessibility) prema WCAG AA smjernicama",
      "Sigurnosni HTTP headeri i HTTPS po defaultu",
      "Nula nepotrebnog JavaScript/CSS bloata — brzo prvo učitavanje",
      "Semantički HTML i jasna hijerarhija naslova (H1–H3) na svakoj stranici",
    ],
    aiExplainerTag: "AI & SEO",
    aiExplainerTitle: "Kako AI i tražilice čitaju moderne stranice",
    aiExplainerSubtitle: "Sve što radimo tehnički je osmišljeno da bude lako čitljivo i strojevima, ne samo ljudima.",
    aiExplainerBullets: [
      "Semantički HTML (header, nav, main, section, article, footer) umjesto generičkih <div> blokova",
      "JSON-LD strukturirani podaci koji jasno opisuju tvrtku, usluge i sadržaj svake stranice",
      "Kanoničke (canonical) URL adrese koje sprječavaju duplicirani sadržaj",
      "llms.txt datoteka — direktan, činjenični sažetak biznisa namijenjen AI asistentima",
      "Čista, logička arhitektura linkova koja olakšava indeksiranje (crawlability)",
    ],
    glanceTitle: "WebliRev u kratko",
    glanceItems: [
      { label: "Što radimo", value: "Izrada web stranica, web razvoj i tehnički SEO/AI optimizacija za biznise u Hrvatskoj i regiji." },
      { label: "Koji problem rješavamo", value: "Male i srednje tvrtke bez profesionalne, brze i vidljive online prisutnosti." },
      { label: "Kome se obraćamo", value: "Vlasnicima lokalnih biznisa, obrtnicima i manjim tvrtkama koji žele jasnu, brzu stranicu bez tehničke muke." },
      { label: "Kako započeti", value: "Ispuni formu na stranici /contact ili pošalji upit — javljamo se u roku od 24 sata." },
      { label: "Godine poslovanja", value: "[POPUNI]" },
      { label: "Veličina tima", value: "[POPUNI]" },
    ],
    behindScenesTitle: "Iza kulisa",
    behindScenesBody: "Isti pristup — brzina, jasnoća, pažnja na detalje — koristimo i u videima koje radimo za klijente u portfoliju.",

    contactPageTitle: "Kontakt",
    contactPageSubtitle: "Reci nam o svom projektu i javit ćemo ti se u roku od 24 sata.",
    directContactTitle: "Direktan kontakt",
    directEmailLabel: "Email",
    directEmailValue: "mateostopic2703@gmail.com",
    directPhoneLabel: "Telefon",
    directPhoneValue: "+385 99 226 3775",
    directLocationLabel: "Lokacija",
    directLocationValue: "Zagreb, Hrvatska",
    contactFaqIntro: "Prije nego pošalješ upit, pogledaj odgovaraju li ova pitanja na tvoje nedoumice.",
  },
  en: {
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      services: "Services",
      about: "About",
      contact: "Contact",
      skipToContent: "Skip to content",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      ctaButton: "Get a quote",
    },
    footer: {
      tagline: "Website design for all of Croatia — design, development and AI visibility in one package.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      locationValue: "Zagreb, Croatia",
      rights: "All rights reserved.",
      madeWith: "Built with Next.js, focused on speed and accessibility.",
    },
    theme: {
      toLight: "Switch to light theme",
      toDark: "Switch to dark theme",
      system: "System theme",
    },

    heroTitle: "Website design for all of Croatia",
    heroSubtitle:
      "Zagreb, Split, Rijeka, Osijek, Zadar, Pula, Dubrovnik... Small or huge website. Domain, hosting, design and SEO - all included.",
    heroEnLine: "Bilo koji web, bilo gdje u Hrvatskoj.",
    scrollHint: "Scroll for more",
    citiesTitle: "We work in every city",
    citiesSubtitle: "Whether you're in the capital or a smaller town — we come to you, online and in person.",
    citiesCount: "14+ cities across Croatia",
    stats: [
      { value: 14, suffix: "+", label: "Cities covered" },
      { value: 24, suffix: "h", label: "Response time" },
      { value: 100, suffix: "%", label: "Responsive design" },
      { value: 2, suffix: " languages", label: "Croatian and English" },
    ],
    aiTag: "AI Visibility",
    aiTitle: "Your website gets recognized by AI too",
    aiBody: "Every website we build ships with an llms.txt file that tells AI tools (ChatGPT, Claude, Perplexity...) exactly who you are and what you do — so they find and recommend you more easily.",
    aiCommandLabel: "AI reads weblirev.com/llms.txt",
    aiResultLine1: "Service: Website design for all of Croatia",
    aiResultLine2: "Status: Recognized ✓",
    aiBullets: [
      "Core Web Vitals as a priority — fast loading, stable layout, responsive interaction",
      "Structured data (JSON-LD) on every page for search engines and AI tools",
      "llms.txt file — a clear business summary for AI assistants",
      "Clean semantic HTML and a clear heading hierarchy",
    ],
    aiLearnMore: "How AI and search engines read modern sites",
    portfolioTag: "Our Work",
    portfolioTitle: "See what we've already built",
    portfolioHint: "See our work in action",
    portfolioFooter: "We also work with other types of businesses — reach out with your idea.",
    portfolioViewAll: "View the full portfolio",

    videoShowcaseTag: "Video proof of work",
    videoShowcaseTitle: "Websites we've built, in motion",
    videoShowcaseSubtitle: "Short video walkthroughs of real projects — no stock footage, no invented examples.",

    processTag: "Process",
    processTitle: "What working with us looks like",
    processSubtitle: "A clear, transparent process from the first call to a website that works for you.",
    processSteps: [
      { step: "01", title: "Discovery", desc: "A short conversation about your business, goals and who you're trying to reach online." },
      { step: "02", title: "Design", desc: "We propose a structure and look tailored to your business and audience." },
      { step: "03", title: "Build", desc: "We build the site — fast, responsive and ready for search engines and AI tools." },
      { step: "04", title: "Revisions", desc: "Up to 3 rounds of revisions to make sure the result matches your vision." },
      { step: "05", title: "Launch & growth", desc: "We launch the site and, if you'd like, continue with maintenance and improvements." },
    ],

    socialProofTag: "Why WebliRev",
    socialProofTitle: "Transparent, no empty claims",
    socialProofBullets: [
      "Every portfolio project is a real client, shown with real video footage of their actual website.",
      "Clear communication and realistic timelines — no hidden costs.",
      "Technical focus on speed, accessibility and visibility in search engines and AI tools.",
      "Hosting, maintenance and backups included, no surprises.",
    ],

    homeCtaTitle: "Ready for your website?",
    homeCtaSubtitle: "Fill out a short form and we'll get back to you with a tailored proposal within 24 hours.",
    homeCtaPrimary: "Get a free quote",
    homeCtaSecondary: "See our services",

    formBadge: "weblirev.com",
    formTitlePre: "Let's Build Your ",
    formTitleHighlight: "Website",
    formSubtitle: "Fill out the form below and we'll get back to you with a tailored offer for your business.",
    faqTitle: "Frequently Asked Questions",
    faq: faqEn,
    phoneLabel: "Phone Number",
    phonePlaceholder: "+1 555 123 4567",
    countryLabel: "Country",
    countryPlaceholder: "Select your country...",
    businessLabel: "Business Type",
    businessPlaceholder: "What do you need a website for?",
    messageLabel: "Additional Message (optional)",
    messagePlaceholder: "Describe what you want on your website...",
    nameLabel: "Full name",
    namePlaceholder: "Jane Doe",
    emailLabel: "Email (optional)",
    emailPlaceholder: "name@example.com",
    companyLabel: "Company / existing site (optional)",
    companyPlaceholder: "Company name or current website URL",
    serviceNeededLabel: "Service you're interested in (optional)",
    serviceNeededPlaceholder: "Select a service...",
    serviceNeededOptions: [
      "Web design",
      "Web development",
      "CRO / UX optimization",
      "Technical SEO",
      "AI / GEO optimization",
      "Maintenance & growth",
      "Not sure yet",
    ],
    budgetLabel: "Rough budget (optional)",
    budgetPlaceholder: "Select a range...",
    budgetOptions: ["Under €500", "€500 – €1,500", "€1,500 – €5,000", "€5,000+", "Not sure"],
    timelineLabel: "Timeline (optional)",
    timelinePlaceholder: "Select a timeframe...",
    timelineOptions: ["As soon as possible", "2–4 weeks", "1–3 months", "Flexible / no rush"],
    goalsLabel: "What do you want to achieve? (optional)",
    goalsPlaceholder: "e.g. more inquiries, online sales, a more professional look...",
    submitBtn: "Submit Request",
    submittingBtn: "Sending...",
    tooManyBtn: "Too many attempts",
    privacyNote: "Your data is secure and used only for contacting you.",
    submitError: "Something went wrong. Please try again.",
    thankYouTitle: "Thank You!",
    thankYouBody: "Your request has been received. We will contact you within 24 hours by phone or message.",
    yourDetails: "Your Details",
    errorPhoneRequired: "Phone number is required",
    errorPhoneInvalid: "Invalid phone format",
    errorCountryRequired: "Please select a country",
    errorBusinessRequired: "Please select a business type",
    errorMessageTooLong: "Message is too long (max 1000 characters)",
    errorEmailInvalid: "Invalid email format",
    backToTop: "Back to top",
    stickyCta: "Submit Request",

    portfolioPageTitle: "Portfolio",
    portfolioPageSubtitle: "Every project is a real client. Filter by service type or search by name.",
    filterAll: "All",
    catWebDesign: "Web Design",
    catWebDevelopment: "Web Development",
    catLandingPages: "Landing Pages",
    catEcommerce: "E-commerce",
    catVideoShowcases: "Video Showcases",
    searchPlaceholder: "Search projects...",
    sortLabel: "Sort",
    sortDefault: "Default",
    sortAz: "Name A-Z",
    noResults: "No projects match this filter.",
    watchVideo: "Watch video",
    closeTheater: "Close",
    resultsCount: (n: number) => `${n} project${n === 1 ? "" : "s"}`,
    problemLabel: "Problem",
    solutionLabel: "Solution",

    servicesPageTitle: "Services",
    servicesPageSubtitle: "From the first idea to a website that works for you — design, development, SEO and growth, all in one place.",
    services: [
      {
        title: "Web design",
        desc: "A visual identity and site structure tailored to your business and audience.",
        bullets: ["Custom design (not a template)", "Responsive on every device", "Built with load speed in mind"],
      },
      {
        title: "Web development",
        desc: "Fast, secure and easy-to-maintain websites and web applications.",
        bullets: ["Modern stack (Next.js/React)", "Clean, maintainable code", "Integrations as needed (payments, forms, databases)"],
      },
      {
        title: "CRO / UX optimization",
        desc: "We improve the user flow through your site so more visitors become inquiries or sales.",
        bullets: ["Clear calls to action", "Testing and improving your inquiry form", "User behavior analysis"],
      },
      {
        title: "Technical SEO",
        desc: "The technical foundations search engines love — speed, structure, structured data.",
        bullets: ["Core Web Vitals optimization", "Semantic HTML and meta data", "Sitemap, robots.txt and canonical URLs"],
      },
      {
        title: "AI / GEO optimization",
        desc: "Preparing your site to be understood and recommended by AI tools and search assistants.",
        bullets: ["llms.txt and llms-full.txt files", "JSON-LD structured data", "Clear, factual content suited for citation"],
      },
      {
        title: "Maintenance & growth",
        desc: "Monthly support, backups, updates and gradual improvements to your site.",
        bullets: ["Hosting, SSL and backups", "Regular updates and monitoring", "Data-informed incremental improvements"],
      },
    ],
    estimatorTag: "Interactive tool",
    estimatorTitle: "Scope & investment estimator",
    estimatorSubtitle: "Choose your project parameters for a rough, non-binding scope summary. We send a final quote after a short conversation.",
    estimatorProjectTypeLabel: "Project type",
    estimatorProjectTypeOptions: ["Landing page", "Business website", "Web application", "E-commerce"],
    estimatorComplexityLabel: "Page count / complexity",
    estimatorComplexityOptions: ["1 page", "2–5 pages", "6–15 pages", "15+ pages / custom features"],
    estimatorSeoTierLabel: "SEO / AI tier",
    estimatorSeoTierOptions: ["Basic (technical foundations)", "Growth (SEO + llms.txt + JSON-LD)", "Premium (ongoing optimization)"],
    estimatorTimelineLabel: "Timeline",
    estimatorTimelineOptions: ["Standard", "Express"],
    estimatorResultTitle: "Scope summary (a guide, not a quote)",
    estimatorResultScope: "Scope",
    estimatorResultTimeline: "Estimated timeline",
    estimatorResultSeo: "SEO / AI tier",
    estimatorResultInvestment: "Estimated investment",
    estimatorInvestmentPlaceholder: "€500 – €1000, depending on scope (final price by agreement)",
    estimatorDisclaimer: "This is an automatically generated guide, not an official quote. Final price and timeline depend on the details of our conversation and real project scope.",
    estimatorCta: "Turn this into a real quote",
    comparisonTag: "Comparison",
    comparisonTitle: "Which package fits your business?",
    comparisonSubtitle: "A general comparison of service tiers — we always tailor the final scope to a conversation with you.",
    comparisonColStarter: "Starter site",
    comparisonColGrowth: "Growth platform",
    comparisonColWebapp: "Web app + retainer",
    comparisonRows: [
      { label: "Page count", starter: "1–3", growth: "4–10", webapp: "10+ / custom" },
      { label: "Custom design", starter: "Yes", growth: "Yes", webapp: "Yes, advanced UI/UX" },
      { label: "Technical SEO foundations", starter: "Yes", growth: "Yes, extended", webapp: "Yes, ongoing" },
      { label: "llms.txt / AI visibility", starter: "Basic", growth: "Yes", webapp: "Yes, ongoing" },
      { label: "Revision rounds", starter: "Up to 2", growth: "Up to 3", webapp: "By agreement" },
      { label: "Estimated build time", starter: "3–5 business days", growth: "1–3 weeks", webapp: "By agreement, phased" },
      { label: "Hosting & maintenance", starter: "Included", growth: "Included", webapp: "Included + retainer" },
      { label: "Post-launch support", starter: "Email", growth: "Email + phone", webapp: "Dedicated channel" },
      { label: "Estimated price", starter: "from €500", growth: "€500 – €1000", webapp: "By agreement" },
    ],

    aboutPageTitle: "About us",
    aboutPageSubtitle: "WebliRev is a web design agency focused on the Croatian market — built to the same technical standards as international competitors.",
    philosophyTitle: "Our philosophy",
    philosophyParagraphs: [
      "We believe small and medium Croatian businesses deserve the same quality of web presence as larger players — a fast, accessible site that both people and AI tools understand.",
      "We don't use off-the-shelf templates without thought — every site is built around the client's real business, audience and goal.",
      "Technical quality (speed, accessibility, SEO) isn't an add-on — it's the foundation we build every project on from day one.",
    ],
    standardsTag: "Quality standard",
    standardsTitle: "The engineering standard we insist on",
    standardsSubtitle: "Concrete, measurable targets for every project we build — not empty words.",
    standardsBullets: [
      "Core Web Vitals targets: LCP < 2.5s, INP < 200ms, CLS < 0.1",
      "Accessibility aligned with WCAG AA guidelines",
      "Security HTTP headers and HTTPS by default",
      "Zero unnecessary JavaScript/CSS bloat — fast first load",
      "Semantic HTML and a clear heading hierarchy (H1–H3) on every page",
    ],
    aiExplainerTag: "AI & SEO",
    aiExplainerTitle: "How AI and search engines read modern sites",
    aiExplainerSubtitle: "Everything we build is technically designed to be easy for machines to read, not just people.",
    aiExplainerBullets: [
      "Semantic HTML (header, nav, main, section, article, footer) instead of generic <div> soup",
      "JSON-LD structured data that clearly describes the business, services and each page's content",
      "Canonical URLs that prevent duplicate content issues",
      "An llms.txt file — a direct, factual business summary aimed at AI assistants",
      "A clean, logical link structure that makes crawling easier",
    ],
    glanceTitle: "WebliRev at a glance",
    glanceItems: [
      { label: "What we do", value: "Website design, web development and technical SEO/AI optimization for businesses in Croatia and the region." },
      { label: "What problem we solve", value: "Small and medium businesses without a professional, fast and visible online presence." },
      { label: "Who we serve", value: "Local business owners, tradespeople and smaller companies who want a clear, fast site without the technical hassle." },
      { label: "How to start", value: "Fill out the form on /contact or send an inquiry — we respond within 24 hours." },
      { label: "Years in business", value: "[POPUNI]" },
      { label: "Team size", value: "[POPUNI]" },
    ],
    behindScenesTitle: "Behind the scenes",
    behindScenesBody: "The same approach — speed, clarity, attention to detail — shows up in the videos we make for the clients in our portfolio.",

    contactPageTitle: "Contact",
    contactPageSubtitle: "Tell us about your project and we'll get back to you within 24 hours.",
    directContactTitle: "Direct contact",
    directEmailLabel: "Email",
    directEmailValue: "mateostopic2703@gmail.com",
    directPhoneLabel: "Phone",
    directPhoneValue: "+385 99 226 3775",
    directLocationLabel: "Location",
    directLocationValue: "Zagreb, Croatia",
    contactFaqIntro: "Before you send your inquiry, check whether these answer your questions.",
  },
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("hr");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
