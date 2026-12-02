import type { Metadata } from "next";
import JsonLd from "@/components/ui/json-ld";
import ServicesContent from "@/components/ui/services-content";
import ScopeEstimator from "@/components/ui/scope-estimator";
import ComparisonMatrix from "@/components/ui/comparison-matrix";
import { breadcrumbSchema, jsonLdGraph } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Usluge — web dizajn, razvoj i SEO | WebliRev",
  description:
    "Web dizajn, web razvoj, CRO/UX, tehnički SEO i AI optimizacija. Isprobaj interaktivni alat za procjenu opsega projekta.",
  alternates: { canonical: "https://weblirev.com/services" },
  openGraph: {
    title: "Usluge — web dizajn, razvoj i SEO | WebliRev",
    description: "Web dizajn, web razvoj, CRO/UX, tehnički SEO i AI optimizacija za biznise u Hrvatskoj.",
    url: "https://weblirev.com/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Usluge — web dizajn, razvoj i SEO | WebliRev",
    description: "Web dizajn, web razvoj, CRO/UX, tehnički SEO i AI optimizacija za biznise u Hrvatskoj.",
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
      <ComparisonMatrix />
    </div>
  );
}
