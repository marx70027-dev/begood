import type { Metadata } from "next";
import JsonLd from "@/components/ui/json-ld";
import ServicesContent from "@/components/ui/services-content";
import ScopeEstimator from "@/components/ui/scope-estimator";
import { breadcrumbSchema, jsonLdGraph } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Usluge — izrada web stranica i SEO | WebliRev",
  description:
    "Izrada novih i redizajn starih web stranica u Zagrebu, s tehničkim SEO uključenim u svaku izradu. Isprobaj procjenu opsega projekta.",
  alternates: { canonical: "https://weblirev.com/services" },
  openGraph: {
    title: "Usluge — izrada web stranica i SEO | WebliRev",
    description: "Izrada novih i redizajn starih web stranica, s tehničkim SEO uključenim u svaku izradu.",
    url: "https://weblirev.com/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Usluge — izrada web stranica i SEO | WebliRev",
    description: "Izrada novih i redizajn starih web stranica, s tehničkim SEO uključenim u svaku izradu.",
  },
};

const pageJsonLd = jsonLdGraph([
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]),
]);

export default function ServicesPage() {
  return (
    <div className="flex-1">
      <JsonLd data={pageJsonLd} />
      <ServicesContent />
      <ScopeEstimator />
    </div>
  );
}
