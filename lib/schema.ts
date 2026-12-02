// Structured data (JSON-LD) helpers shared across pages.
// Honesty note: fields with no verified real-world value (e.g. foundingDate,
// exact employee count, telephone) are intentionally left out rather than
// invented. See the project report for the full list of [POPUNI] gaps.

const SITE_URL = "https://weblirev.com";
const SITE_NAME = "WebliRev";

export function organizationSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "WebliRev Croatia Web Design",
    url: SITE_URL,
    description:
      "Izrada web stranica za cijelu Hrvatsku - Zagreb, Split, Rijeka, Osijek, Zadar, Dubrovnik, Pula, Šibenik. Web design agency for whole Croatia.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Zagreb",
      addressRegion: "Hrvatska",
      addressCountry: "HR",
    },
    areaServed: [
      { "@type": "Country", name: "Croatia" },
      { "@type": "City", name: "Zagreb" },
      { "@type": "City", name: "Split" },
      { "@type": "City", name: "Rijeka" },
      { "@type": "City", name: "Osijek" },
      { "@type": "City", name: "Zadar" },
      { "@type": "City", name: "Pula" },
      { "@type": "City", name: "Dubrovnik" },
      { "@type": "City", name: "Šibenik" },
      { "@type": "Place", name: "Europe" },
    ],
    inLanguage: ["hr", "en"],
    makesOffer: [
      "Web design",
      "Web development",
      "CRO / UX optimization",
      "Technical SEO",
      "AI / GEO optimization",
      "Maintenance & growth retainers",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: ["hr", "en"],
  };
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export function breadcrumbSchema(entries: BreadcrumbEntry[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: entry.name,
      item: `${SITE_URL}${entry.path}`,
    })),
  };
}

export interface VideoEntry {
  slug: string;
  name: string;
  description: string;
}

export function videoObjectSchema(entries: VideoEntry[]) {
  return entries.map((entry) => ({
    "@type": "VideoObject",
    "@id": `${SITE_URL}/portfolio#${entry.slug}`,
    name: entry.name,
    description: entry.description,
    contentUrl: `${SITE_URL}/portfolio/${entry.slug}.mp4`,
    embedUrl: `${SITE_URL}/portfolio#${entry.slug}`,
    isFamilyFriendly: true,
    publisher: { "@id": `${SITE_URL}/#organization` },
  }));
}

export interface FaqEntry {
  q: string;
  a: string;
}

export function faqPageSchema(entries: FaqEntry[]) {
  return {
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.a,
      },
    })),
  };
}

export function jsonLdGraph(nodes: Array<Record<string, unknown>>) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function jsonLdScriptHtml(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
