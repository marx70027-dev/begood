import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import ScrollProgress from "@/components/ui/scroll-progress";
import { HexagonPattern } from "@/components/ui/hexagon-pattern";
import CursorGlow from "@/components/ui/cursor-glow";
import BackToTop from "@/components/ui/back-to-top";
import StickyCta from "@/components/ui/sticky-cta";
import JsonLd from "@/components/ui/json-ld";
import { organizationSchema, websiteSchema, jsonLdGraph } from "@/lib/schema";
import { themeInitScript } from "@/lib/theme-script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://weblirev.com"),
  title: "WebliRev - Izrada web stranica diljem svijeta | Web Design Worldwide",
  description:
    "Izrada web stranica za klijente diljem svijeta, sa sjedištem u Zagrebu. Website design for clients worldwide, based in Zagreb, Croatia.",
  alternates: {
    canonical: "https://weblirev.com/",
    languages: {
      hr: "https://weblirev.com/",
      en: "https://weblirev.com/",
      "x-default": "https://weblirev.com/",
    },
  },
  robots: "index, follow",
  verification: {
    other: {
      "msvalidate.01": "3E05E3045FAD2EA530B4859A1D6A75FC",
    },
  },
  openGraph: {
    type: "website",
    siteName: "WebliRev",
    title: "WebliRev - Izrada web stranica diljem svijeta | Web Design Worldwide",
    description:
      "Izrada web stranica za klijente diljem svijeta. Dizajn, razvoj, SEO i AI vidljivost u jednom paketu.",
    url: "https://weblirev.com/",
    locale: "hr_HR",
  },
  twitter: {
    card: "summary_large_image",
    title: "WebliRev - Izrada web stranica diljem svijeta",
    description: "Izrada web stranica za klijente diljem svijeta. Website design for clients worldwide.",
  },
};

const rootJsonLd = jsonLdGraph([organizationSchema(), websiteSchema()]);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Site-wide subtle hexagon texture so pages never feel flat/empty
            white — fixed so it stays consistent behind every page while
            scrolling, well below all real content (-z-10), decorative. */}
        <HexagonPattern
          radius={36}
          gap={6}
          aria-hidden="true"
          className="fixed inset-0 -z-10 fill-foreground/[0.05] stroke-foreground/[0.05]"
        />
        <CursorGlow />
        <JsonLd data={rootJsonLd} />
        <Providers>
          <ScrollProgress />
          <Navbar />
          <main id="main-content" className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
          <StickyCta />
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
