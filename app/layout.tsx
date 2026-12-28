import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import SmoothScroll from "@/components/ui/smooth-scroll";
import CookieConsent from "@/components/ui/cookie-consent";
import { LanguageProvider } from "./i18n";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-numbers",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "BeGood – Fasade, Moleraj, Keramika | Zagreb",
  description: "Profesionalne usluge fasada, moleraja i keramike u Zagrebu i okolici. Pozovite 099 2263774.",
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "BeGood",
  telephone: "+385992263774",
  url: "https://begoodfasade.com",
  areaServed: {
    "@type": "City",
    name: "Zagreb",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Zagreb",
    addressCountry: "HR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
        <LanguageProvider>
          <SmoothScroll />
          {children}
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
