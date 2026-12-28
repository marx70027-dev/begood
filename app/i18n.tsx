"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "hr" | "en";

export interface Dict {
  nav: {
    "sto-radimo": string;
    galerija: string;
    cjenik: string;
    faq: string;
    kontakt: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleAnd: string;
    titleHighlight: string;
    descPre: string;
    descStrong: string;
    typewriterPre: string;
    typewriterPost: string;
    typewriterWords: string[];
    ctaQuote: string;
    ctaGallery: string;
    trust: string[];
    scrollDown: string;
  };
  marquee: string[];
  services: {
    kicker: string;
    title: string;
    descPre: string;
    descHighlight: string;
    descPost: string;
    cards: { title: string; items: string[] }[];
    specializationsKicker: string;
    displayCards: { title: string; description: string; date: string }[];
  };
  stats: { value: number; suffix: string; label: string }[];
  process: {
    kicker: string;
    title: string;
    steps: { num: string; title: string; desc: string }[];
  };
  beforeAfter: {
    kicker: string;
    title: string;
    subtitle: string;
    before: string;
    after: string;
    labels: string[];
  };
  why: {
    kicker: string;
    title: string;
    subtitle: string;
    items: { title: string; desc: string }[];
  };
  testimonials: {
    kicker: string;
    title: string;
    items: { name: string; text: string }[];
  };
  faq: {
    kicker: string;
    title: string;
    subtitlePre: string;
    subtitleHighlight: string;
    subtitlePost: string;
    items: { q: string; a: string }[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    cards: { label: string; val: string }[];
    copyAria: string;
    toast: string;
    form: {
      name: string;
      phone: string;
      location: string;
      service: string;
      services: string[];
      area: string;
      message: string;
      submit: string;
    };
  };
  footer: {
    availability: string;
    copyright: string;
    tagline: string;
    privacy: string;
    impressum: string;
  };
  backToTop: string;
  gallery: {
    back: string;
    filters: Record<string, string>;
    close: string;
    prev: string;
    next: string;
  };
  cookie: {
    text: string;
    more: string;
    ok: string;
  };
}

const dict: Record<Lang, Dict> = {
  hr: {
    nav: {
      "sto-radimo": "Što radimo",
      galerija: "Galerija",
      cjenik: "Cjenik",
      faq: "FAQ",
      kontakt: "Kontakt",
      callNow: "Nazovite nas",
      openMenu: "Otvori izbornik",
      closeMenu: "Zatvori izbornik",
    },
    hero: {
      badge: "Zagreb & okolica",
      titleLine1: "Fasade, moleraj",
      titleAnd: "i",
      titleHighlight: "keramika",
      descPre: "Kvalitetna izvedba, pouzdani majstori i besprijekoran završni izgled. Procjena je",
      descStrong: "besplatna",
      typewriterPre: "Trebate",
      typewriterPost: "— javite se!",
      typewriterWords: ["fasade", "moleraj", "keramiku", "obnovu"],
      ctaQuote: "Zatražite ponudu",
      ctaGallery: "Pogledaj radove",
      trust: ["Vrhunska kvaliteta", "Stručna izvedba", "Moderan dizajn", "Brzi rokovi"],
      scrollDown: "Scroli dolje",
    },
    marquee: ["Fasade", "Moleraj", "Keramika", "Besplatna procjena", "Zagreb i okolica", "Pouzdani majstori"],
    services: {
      kicker: "Naše usluge",
      title: "Što radimo",
      descPre: "Specijalizirani smo za",
      descHighlight: "tri ključna područja",
      descPost: "— od temelja do savršenog završnog izgleda.",
      cards: [
        { title: "Fasade", items: ["Toplinska izolacija — ETICS", "Silikonske i akrilne žbuke", "Dekorativne fasade", "Obnova starih fasada", "Mozaik i kamene fasade"] },
        { title: "Moleraj", items: ["Gletanje i izravnanje zidova", "Bojanje zidova i stropova", "Dekorativne žbuke i efekti", "Postavljanje tapeta", "Ličenje drva i metala"] },
        { title: "Keramika", items: ["Podne i zidne pločice", "Kupaonice i kuhinje", "Terasa i vanjski prostori", "Prirodni kamen", "Fugiranje i brtvljenje"] },
      ],
      specializationsKicker: "Naše specijalizacije",
      displayCards: [
        { title: "Fasade", description: "Toplinska izolacija, žbuke", date: "ETICS · Silikonske · Akrilne" },
        { title: "Moleraj", description: "Gletanje, bojanje zidova", date: "Unutarnji · Vanjski · Dekorativni" },
        { title: "Keramika", description: "Pločice, mozaik, kamen", date: "Kupaonice · Podovi · Terase" },
      ],
    },
    stats: [
      { value: 150, suffix: "+", label: "Projekata" },
      { value: 5, suffix: "+", label: "Godina iskustva" },
      { value: 100, suffix: "%", label: "Zadovoljnih klijenata" },
      { value: 24, suffix: "h", label: "Odgovor na upit" },
    ],
    process: {
      kicker: "Kako radimo",
      title: "Jednostavan proces",
      steps: [
        { num: "01", title: "Poziv", desc: "Nazovite ili pošaljite poruku — dogovaramo termin." },
        { num: "02", title: "Procjena", desc: "Dolazimo na teren, mjerimo i dajemo besplatnu ponudu." },
        { num: "03", title: "Izvedba", desc: "Naši majstori kreću s radom po dogovorenom planu." },
        { num: "04", title: "Predaja", desc: "Pregled s vama, popravci ako treba — posao gotov." },
      ],
    },
    beforeAfter: {
      kicker: "Naši radovi",
      title: "Prije i nakon",
      subtitle: "Povuci klizač i usporedi.",
      before: "Prije",
      after: "Nakon",
      labels: ["Prednja fasada", "Bočna fasada"],
    },
    why: {
      kicker: "Zašto baš mi",
      title: "Zašto BeGood?",
      subtitle: "Ono što nas razlikuje od ostalih — kvaliteta, brzina i transparentnost.",
      items: [
        { title: "Brzina", desc: "Držimo se dogovorenih rokova — bez iznenađenja." },
        { title: "Iskustvo", desc: "5+ godina na tržištu i 150+ završenih projekata." },
        { title: "Fer cijena", desc: "Transparentne ponude bez skrivenih troškova." },
      ],
    },
    testimonials: {
      kicker: "Recenzije",
      title: "Što kažu klijenti",
      items: [
        { name: "Marko P.", text: "Brzi i uredni, fasada izgleda odlično. Preporučam!" },
        { name: "Ana K.", text: "Moleraj stan u centru — sve gotovo za 3 dana, savršeno čisto." },
        { name: "Ivan S.", text: "Keramika u kupaonici — top kvaliteta i korektna cijena." },
      ],
    },
    faq: {
      kicker: "Česta pitanja",
      title: "Imate pitanje?",
      subtitlePre: "Pogledajte",
      subtitleHighlight: "cjenik usluga",
      subtitlePost: "ili odgovore na najčešća pitanja ispod.",
      items: [
        { q: "Koliko traje besplatna procjena?", a: "Dolazimo na teren u dogovoreno vrijeme, izmjerimo prostor i odmah damo okvirnu usmenu procjenu. Pisanu ponudu dobivate u pravilu unutar 24h." },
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
      ],
    },
    contact: {
      kicker: "Kontakt",
      title: "Besplatna procjena",
      subtitle: "Javljamo se u roku 24h. Dolazimo na pregled i mjerenje — bez naknade.",
      cards: [
        { label: "Telefon / WhatsApp", val: "099 2263774" },
        { label: "Područje rada", val: "Zagreb i okolica" },
        { label: "Radno vrijeme", val: "Pon–Sub 7:00–19:00" },
      ],
      copyAria: "Kopiraj broj",
      toast: "Broj kopiran!",
      form: {
        name: "Ime i prezime",
        phone: "Broj telefona",
        location: "Lokacija / kvart",
        service: "Usluga",
        services: ["Fasada", "Moleraj", "Keramika"],
        area: "Okvirna kvadratura (m²)",
        message: "Poruka",
        submit: "Pošalji upit",
      },
    },
    footer: {
      availability: "Trenutno primamo nove projekte",
      copyright: "— Fasade, Moleraj, Keramika · Zagreb ·",
      tagline: "Kvaliteta koja se vidi, usluga kojoj vjerujete.",
      privacy: "Politika privatnosti",
      impressum: "Impresum",
    },
    backToTop: "Natrag na vrh",
    gallery: {
      back: "Natrag",
      filters: { Sve: "Sve", Fasade: "Fasade", Moleraj: "Moleraj", Keramika: "Keramika" } as Record<string, string>,
      close: "Zatvori",
      prev: "Prethodna",
      next: "Sljedeća",
    },
    cookie: {
      text: "Ova stranica ne koristi kolačiće za praćenje niti analitiku. Nužni podaci (npr. odabir jezika) spremaju se lokalno u vašem pregledniku.",
      more: "Više u Politici privatnosti",
      ok: "Razumijem",
    },
  },
  en: {
    nav: {
      "sto-radimo": "Services",
      galerija: "Gallery",
      cjenik: "Pricing",
      faq: "FAQ",
      kontakt: "Contact",
      callNow: "Call us",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      badge: "Zagreb & surrounding area",
      titleLine1: "Facades, painting",
      titleAnd: "and",
      titleHighlight: "tiling",
      descPre: "Quality workmanship, reliable craftsmen and a flawless finish. The estimate is",
      descStrong: "free",
      typewriterPre: "Need",
      typewriterPost: "— get in touch!",
      typewriterWords: ["facades", "painting", "tiling", "renovation"],
      ctaQuote: "Get a quote",
      ctaGallery: "See our work",
      trust: ["Top quality", "Expert craftsmanship", "Modern design", "Fast turnaround"],
      scrollDown: "Scroll down",
    },
    marquee: ["Facades", "Painting", "Tiling", "Free estimate", "Zagreb area", "Trusted craftsmen"],
    services: {
      kicker: "Our services",
      title: "What we do",
      descPre: "We specialize in",
      descHighlight: "three key areas",
      descPost: "— from the foundation to a flawless finish.",
      cards: [
        { title: "Facades", items: ["Thermal insulation — ETICS", "Silicone and acrylic renders", "Decorative facades", "Renovation of old facades", "Mosaic and stone facades"] },
        { title: "Painting", items: ["Wall filling and levelling", "Wall and ceiling painting", "Decorative renders and effects", "Wallpaper installation", "Wood and metal painting"] },
        { title: "Tiling", items: ["Floor and wall tiles", "Bathrooms and kitchens", "Terraces and outdoor areas", "Natural stone", "Grouting and sealing"] },
      ],
      specializationsKicker: "Our specialties",
      displayCards: [
        { title: "Facades", description: "Thermal insulation, renders", date: "ETICS · Silicone · Acrylic" },
        { title: "Painting", description: "Filling, wall painting", date: "Interior · Exterior · Decorative" },
        { title: "Tiling", description: "Tiles, mosaic, stone", date: "Bathrooms · Floors · Terraces" },
      ],
    },
    stats: [
      { value: 150, suffix: "+", label: "Projects" },
      { value: 5, suffix: "+", label: "Years of experience" },
      { value: 100, suffix: "%", label: "Satisfied clients" },
      { value: 24, suffix: "h", label: "Response time" },
    ],
    process: {
      kicker: "How we work",
      title: "A simple process",
      steps: [
        { num: "01", title: "Call", desc: "Call or send a message — we arrange a time." },
        { num: "02", title: "Estimate", desc: "We visit the site, measure and give a free quote." },
        { num: "03", title: "Execution", desc: "Our craftsmen start work according to the agreed plan." },
        { num: "04", title: "Handover", desc: "A walkthrough with you, touch-ups if needed — job done." },
      ],
    },
    beforeAfter: {
      kicker: "Our work",
      title: "Before and after",
      subtitle: "Drag the slider to compare.",
      before: "Before",
      after: "After",
      labels: ["Front facade", "Side facade"],
    },
    why: {
      kicker: "Why choose us",
      title: "Why BeGood?",
      subtitle: "What sets us apart — quality, speed and transparency.",
      items: [
        { title: "Speed", desc: "We stick to agreed deadlines — no surprises." },
        { title: "Experience", desc: "5+ years in business and 150+ completed projects." },
        { title: "Fair price", desc: "Transparent quotes with no hidden costs." },
      ],
    },
    testimonials: {
      kicker: "Reviews",
      title: "What clients say",
      items: [
        { name: "Marko P.", text: "Fast and tidy, the facade looks great. Highly recommend!" },
        { name: "Ana K.", text: "Painted an apartment downtown — all done in 3 days, spotless." },
        { name: "Ivan S.", text: "Bathroom tiling — top quality and a fair price." },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Got a question?",
      subtitlePre: "Check our",
      subtitleHighlight: "price list",
      subtitlePost: "or the answers to the most common questions below.",
      items: [
        { q: "How long does the free estimate take?", a: "We visit the site at the agreed time, measure the space and give you a rough verbal estimate on the spot. You usually receive a written quote within 24h." },
        { q: "Which area do you cover?", a: "Zagreb and the entire surrounding area — Novi Zagreb, Sesvete, Dubrava, Trešnjevka, Črnomerec, Velika Gorica, Samobor and Zaprešić. For other locations, contact us and we'll arrange it separately." },
        { q: "How long does it take to build a facade on a family house?", a: "For an average house, an ETICS facade (EPS, graphite EPS or stone wool) takes 2 to 4 weeks, depending on weather and the size of the building." },
        { q: "Do you repair old or damp facades?", a: "Yes, we remove damaged render, repair cracks and damp, and apply new insulation and finishing render on older buildings." },
        { q: "What's the difference between white EPS, graphite EPS and stone wool?", a: "White EPS is the most affordable option, graphite EPS gives better insulation at the same thickness, and stone wool is non-flammable and vapor-permeable — recommended where fire safety requirements are higher." },
        { q: "Do walls always need skim coating before painting?", a: "Not necessarily — if the walls are already flat, two coats of paint are enough. We recommend skim coating when there are uneven surfaces or cracks." },
        { q: "How long does painting an apartment take?", a: "For a 60–70 m² apartment (skim coating, sanding, painting), work usually takes 4 to 7 working days." },
        { q: "Do you also do small repairs, not just big projects?", a: "Yes — we take on smaller repairs (e.g. patching a facade, painting a single room) as well as larger, complete projects." },
        { q: "Do you do a full bathroom renovation?", a: "Yes, including removing old tiles, waterproofing, leveling the base, and installing new tiles, stone or mosaic." },
        { q: "Is waterproofing required in a bathroom?", a: "Yes, waterproofing the walls and floor in wet areas is required by trade standards and prevents moisture from penetrating the structure." },
        { q: "Do you tile terraces and balconies?", a: "Yes, we cover terraces, balconies and outdoor steps with anti-slip tiles or natural stone, with the correct slope for drainage." },
        { q: "Can new tiles be installed over old ones?", a: "In some cases, if the existing base is flat and solid, but in most cases we recommend removing the old tiles first." },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Free estimate",
      subtitle: "We respond within 24h. We come for an inspection and measurement — free of charge.",
      cards: [
        { label: "Phone / WhatsApp", val: "099 2263774" },
        { label: "Service area", val: "Zagreb and surrounding area" },
        { label: "Working hours", val: "Mon–Sat 7:00–19:00" },
      ],
      copyAria: "Copy number",
      toast: "Number copied!",
      form: {
        name: "Full name",
        phone: "Phone number",
        location: "Location / neighborhood",
        service: "Service",
        services: ["Facade", "Painting", "Tiling"],
        area: "Approx. area (m²)",
        message: "Message",
        submit: "Send inquiry",
      },
    },
    footer: {
      availability: "Currently accepting new projects",
      copyright: "— Facades, Painting, Tiling · Zagreb ·",
      tagline: "Quality you can see, service you can trust.",
      privacy: "Privacy Policy",
      impressum: "Legal Notice",
    },
    backToTop: "Back to top",
    gallery: {
      back: "Back",
      filters: { Sve: "All", Fasade: "Facades", Moleraj: "Painting", Keramika: "Tiling" } as Record<string, string>,
      close: "Close",
      prev: "Previous",
      next: "Next",
    },
    cookie: {
      text: "This site does not use tracking or analytics cookies. Essential data (e.g. your language choice) is stored locally in your browser only.",
      more: "More in our Privacy Policy",
      ok: "Got it",
    },
  },
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict } | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("hr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("begood-lang");
      if (saved === "hr" || saved === "en") setLangState(saved);
      else if (navigator.language && !navigator.language.toLowerCase().startsWith("hr")) setLangState("en");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(l: Lang) {
    setLangState(l);
    try { localStorage.setItem("begood-lang", l); } catch {}
  }

  return <LangContext.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}

export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "hr" ? "en" : "hr")}
      aria-label="Switch language"
      className={className}
    >
      {lang === "hr" ? "EN" : "HR"}
    </button>
  );
}
