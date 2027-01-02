import { buildOgImage, ogImageSize, ogImageContentType } from "@/lib/og-image";

export const alt = "WebliRev — kontakt i zatraži ponudu";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return buildOgImage(
    "Zatraži ponudu",
    "Javljamo se u roku od 24 sata."
  );
}
