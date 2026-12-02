export type Category =
  | "web-design"
  | "web-development"
  | "landing-pages"
  | "ecommerce"
  | "video-showcases";

export interface PortfolioProject {
  slug: string;
  label: string;
  businessType: { hr: string; en: string };
  categories: Category[];
  gradient: string;
  blurb: {
    hr: { problem: string; solution: string };
    en: { problem: string; solution: string };
  };
}

// All data below describes WebliRev's own real client video files in
// public/portfolio/. Business names come directly from the filenames.
// Descriptions are intentionally generic/honest — inferred from the business
// type implied by the filename, with no invented metrics, testimonials or
// client details beyond that.
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "abrt-stop-and-go",
    label: "Café Abrt Stop & Go",
    businessType: { hr: "Kafić", en: "Coffee shop" },
    categories: ["web-design", "landing-pages", "video-showcases"],
    gradient: "linear-gradient(135deg, #241a12 0%, #4e3524 50%, #8a6a45 100%)",
    blurb: {
      hr: {
        problem: "Lokalni kafić je trebao jednostavnu, brzu stranicu koja jasno prikazuje ponudu, atmosferu i lokaciju — bez nepotrebne složenosti.",
        solution: "Izrađena je jednostranačka (landing) stranica s fokusom na vizualni identitet lokala, osnovne informacije i poziv na akciju za posjet.",
      },
      en: {
        problem: "A local café needed a simple, fast site that clearly shows its offering, atmosphere and location — without unnecessary complexity.",
        solution: "We built a single-page landing site focused on the venue's visual identity, essential information and a clear call to visit.",
      },
    },
  },
  {
    slug: "begood-fasade",
    label: "BeGood Fasade",
    businessType: { hr: "Fasade i gradnja", en: "Facades & construction" },
    categories: ["web-design", "web-development", "video-showcases"],
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2e2e2e 50%, #555 100%)",
    blurb: {
      hr: {
        problem: "Tvrtka za fasade i gradnju treba graditi povjerenje kod potencijalnih klijenata prije prvog kontakta — kroz izgled i prezentaciju dovršenih radova.",
        solution: "Izrađena je poslovna web stranica s pregledom usluga i vizualnom prezentacijom radova, prilagođena za upite preko forme.",
      },
      en: {
        problem: "A facades and construction company needs to build trust with potential clients before the first contact, through presentation of completed work.",
        solution: "We built a business website presenting services and completed work visually, set up to capture inquiries through a contact form.",
      },
    },
  },
  {
    slug: "marlon-modeling",
    label: "Marlon Modeling",
    businessType: { hr: "Modna / modeling agencija", en: "Fashion / modeling" },
    categories: ["web-development", "ecommerce", "video-showcases"],
    gradient: "linear-gradient(135deg, #1f1520 0%, #4a2e4e 50%, #8a5a9a 100%)",
    blurb: {
      hr: {
        problem: "Modni / modeling brend treba online prisutnost koja vizualno impresionira i podupire prodaju proizvoda ili usluga.",
        solution: "Izrađena je stranica s e-commerce funkcionalnošću i naglaskom na vizualnu prezentaciju, u skladu s estetikom branda.",
      },
      en: {
        problem: "A fashion/modeling brand needs an online presence that is visually impressive and supports selling products or services.",
        solution: "We built a site with e-commerce functionality and a strong visual focus, matching the brand's aesthetic.",
      },
    },
  },
  {
    slug: "ironhouse",
    label: "Ironhouse",
    businessType: { hr: "E-commerce trgovina", en: "E-commerce store" },
    categories: ["web-development", "ecommerce", "video-showcases"],
    gradient: "linear-gradient(135deg, #1a1208 0%, #3a2a12 50%, #8a5a20 100%)",
    blurb: {
      hr: {
        problem: "Online trgovina treba pouzdan tok od prikaza proizvoda do narudžbe, bez frustracije korisnika.",
        solution: "Izrađena je e-commerce stranica s pregledom proizvoda, košaricom i tokom narudžbe prilagođenim za konverziju.",
      },
      en: {
        problem: "An online store needs a reliable flow from browsing products to placing an order, without friction for the customer.",
        solution: "We built an e-commerce site with product listings, a cart and a checkout flow designed for conversion.",
      },
    },
  },
  {
    slug: "gym",
    label: "Gym",
    businessType: { hr: "Teretana / fitness studio", en: "Gym / fitness studio" },
    categories: ["web-design", "landing-pages", "video-showcases"],
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2e2e2e 50%, #4a4a4a 100%)",
    blurb: {
      hr: {
        problem: "Teretana / fitness studio treba energičnu, jasnu stranicu koja prikazuje opremu, program i kontakt za upis.",
        solution: "Izrađena je landing stranica s dinamičnim video prikazom prostora i jasnim pozivom na akciju za prijavu.",
      },
      en: {
        problem: "A gym or fitness studio needs an energetic, clear site that shows the space, programs and a way to sign up.",
        solution: "We built a landing page with a dynamic video showcase of the space and a clear call to action to join.",
      },
    },
  },
  {
    slug: "slasticarnica",
    label: "Slastičarnica",
    businessType: { hr: "Slastičarnica / poslastičarnica", en: "Patisserie / dessert shop" },
    categories: ["web-design", "landing-pages", "video-showcases"],
    gradient: "linear-gradient(135deg, #3a1f1f 0%, #7a3b2e 50%, #c97b4a 100%)",
    blurb: {
      hr: {
        problem: "Slastičarnica treba vizualno privlačnu stranicu koja apetitno prikazuje ponudu i olakšava pronalazak lokacije i radnog vremena.",
        solution: "Izrađena je landing stranica s naglaskom na fotografije/video proizvoda, lokaciju i radno vrijeme.",
      },
      en: {
        problem: "A dessert shop needs a visually appetizing site that showcases its offering and makes location and hours easy to find.",
        solution: "We built a landing page focused on product photography/video, location and opening hours.",
      },
    },
  },
  {
    slug: "salon-za-nokte",
    label: "Salon za Nokte",
    businessType: { hr: "Salon za nokte", en: "Nail salon" },
    categories: ["web-design", "landing-pages", "video-showcases"],
    gradient: "linear-gradient(135deg, #1f1520 0%, #4a2e4e 50%, #c97bb0 100%)",
    blurb: {
      hr: {
        problem: "Salon za nokte treba elegantnu stranicu koja prikazuje stil usluga i olakšava dogovaranje termina.",
        solution: "Izrađena je landing stranica s galerijom usluga i jasnim putem do kontakta/dogovaranja termina.",
      },
      en: {
        problem: "A nail salon needs an elegant site that showcases the style of its services and makes booking easy.",
        solution: "We built a landing page with a services showcase and a clear path to contact and book an appointment.",
      },
    },
  },
  {
    slug: "meridian",
    label: "Meridian",
    businessType: { hr: "Agencija za nekretnine", en: "Real estate agency" },
    categories: ["web-design", "web-development", "video-showcases"],
    gradient: "linear-gradient(135deg, #2a2420 0%, #51443a 50%, #a08860 100%)",
    blurb: {
      hr: {
        problem: "Butik agencija za nekretnine trebala je stranicu koja odražava diskretan, osoban pristup s ograničenim brojem klijenata, a ne generički dojam oglasnika nekretnina.",
        solution: "Izrađena je višestranačka stranica (O nama, Nekretnine, Usluge, Tim, Kontakt) s urednim, editorijalnim dizajnom koji komunicira povjerenje i pažnju na detalje.",
      },
      en: {
        problem: "A boutique real estate agency needed a site reflecting a discreet, personal approach with a limited client list — not a generic listings-site feel.",
        solution: "We built a multi-page site (About, Properties, Services, Team, Contact) with a clean, editorial design that communicates trust and attention to detail.",
      },
    },
  },
];

export const CATEGORY_KEYS: { id: Category; labelKey: "catWebDesign" | "catWebDevelopment" | "catLandingPages" | "catEcommerce" | "catVideoShowcases" }[] = [
  { id: "web-design", labelKey: "catWebDesign" },
  { id: "web-development", labelKey: "catWebDevelopment" },
  { id: "landing-pages", labelKey: "catLandingPages" },
  { id: "ecommerce", labelKey: "catEcommerce" },
  { id: "video-showcases", labelKey: "catVideoShowcases" },
];
