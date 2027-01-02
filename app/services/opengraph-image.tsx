import { buildOgImage, ogImageSize, ogImageContentType } from "@/lib/og-image";

export const alt = "WebliRev — usluge izrade web stranica i SEO";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return buildOgImage(
    "Usluge — izrada weba i SEO",
    "Tehnički SEO uključen u svaku izradu, bez skrivenih paketa."
  );
}
