import type { Metadata } from "next";
import JsonLd from "@/components/ui/json-ld";
import ContactContent from "@/components/ui/contact-content";
import { breadcrumbSchema, faqPageSchema, jsonLdGraph } from "@/lib/schema";
import { faqHr } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "Kontakt — zatraži ponudu | WebliRev",
  description:
    "Zatraži besplatnu ponudu za izradu web stranice. Ispuni formu ili nas kontaktiraj direktno — javljamo se u roku od 24 sata.",
  alternates: { canonical: "https://weblirev.com/contact" },
  openGraph: {
    title: "Kontakt — zatraži ponudu | WebliRev",
    description: "Zatraži besplatnu ponudu za izradu web stranice od WebliRev agencije.",
    url: "https://weblirev.com/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontakt — zatraži ponudu | WebliRev",
    description: "Zatraži besplatnu ponudu za izradu web stranice od WebliRev agencije.",
  },
};

const pageJsonLd = jsonLdGraph([
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]),
  faqPageSchema(faqHr),
]);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageJsonLd} />
      <ContactContent />
    </>
  );
}
