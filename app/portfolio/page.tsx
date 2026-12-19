import type { Metadata } from "next";
import JsonLd from "@/components/ui/json-ld";
import PortfolioExplorer from "@/components/ui/portfolio-explorer";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { breadcrumbSchema, jsonLdGraph, videoObjectSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Portfolio — stvarni projekti | WebliRev",
  description:
    "Pogledaj sve web stranice koje je WebliRev izradio — video prikazi stvarnih klijenata, filtrirano po vrsti usluge.",
  alternates: { canonical: "https://weblirev.com/portfolio" },
  openGraph: {
    title: "Portfolio — stvarni projekti | WebliRev",
    description: "Video prikazi stvarnih web stranica koje je WebliRev izradio za klijente u Hrvatskoj.",
    url: "https://weblirev.com/portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio — stvarni projekti | WebliRev",
    description: "Video prikazi stvarnih web stranica koje je WebliRev izradio za klijente u Hrvatskoj.",
  },
};

const pageJsonLd = jsonLdGraph([
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
  ]),
  ...videoObjectSchema(
    PORTFOLIO_PROJECTS.map((p) => ({
      slug: p.slug,
      name: p.label,
      description: `${p.blurb.hr.problem} ${p.blurb.hr.solution}`,
    }))
  ),
]);

export default function PortfolioPage() {
  return (
    <div className="flex-1 py-16 px-4 sm:px-6">
      <JsonLd data={pageJsonLd} />
      <div className="max-w-6xl mx-auto">
        <PortfolioExplorer />
      </div>
    </div>
  );
}
