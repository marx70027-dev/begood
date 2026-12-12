import type { Metadata } from "next";
import JsonLd from "@/components/ui/json-ld";
import AboutContent from "@/components/ui/about-content";
import { breadcrumbSchema, jsonLdGraph } from "@/lib/schema";

export const metadata: Metadata = {
  title: "O nama — filozofija i standardi | WebliRev",
  description:
    "Upoznaj WebliRev: filozofija rada, inženjerski standardi (Core Web Vitals, pristupačnost) i kako gradimo stranice vidljive AI alatima.",
  alternates: { canonical: "https://weblirev.com/about" },
  openGraph: {
    title: "O nama — filozofija i standardi | WebliRev",
    description: "Filozofija rada, inženjerski standardi i AI/SEO pristup agencije WebliRev.",
    url: "https://weblirev.com/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "O nama — filozofija i standardi | WebliRev",
    description: "Filozofija rada, inženjerski standardi i AI/SEO pristup agencije WebliRev.",
  },
};

const pageJsonLd = jsonLdGraph([
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]),
]);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageJsonLd} />
      <AboutContent />
    </>
  );
}
