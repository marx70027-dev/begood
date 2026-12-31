import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import SmoothScroll from "@/components/ui/smooth-scroll";
import CookieConsent from "@/components/ui/cookie-consent";
import { LanguageProvider } from "./i18n";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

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
  metadataBase: new URL("https://begoodfasade.com"),
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "hr_HR", siteName: "BeGood", images: "/galerija/n01.webp" },
  title: "BeGood — Fasaderi u Zagrebu | Izrada i obnova fasada",
  description: "Iskusni fasaderi u Zagrebu i okolici. Izvodimo izradu i obnovu fasada, toplinsku izolaciju, moleraj i keramičarske radove. Zatražite besplatnu procjenu!",
  verification: { other: { "msvalidate.01": "5AEF9430E14B0BA235E9581F97AB4431" } },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "BeGood",
  telephone: "+385992263774",
  url: "https://begoodfasade.com/",
  email: "info.begood.doo@gmail.com",
  image: "https://begoodfasade.com/galerija/n01.webp",
  priceRange: "€€",
  areaServed: [
    { "@type": "City", name: "Zagreb" },
    { "@type": "City", name: "Sesvete" },
    { "@type": "City", name: "Velika Gorica" },
    { "@type": "City", name: "Samobor" },
    { "@type": "City", name: "Zaprešić" },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ulica Zastavnica 20",
    addressLocality: "Zagreb",
    addressCountry: "HR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "19:00",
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
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
        <LanguageProvider>
          <SmoothScroll />
          {children}
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
