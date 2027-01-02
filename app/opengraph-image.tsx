import { buildOgImage, ogImageSize, ogImageContentType } from "@/lib/og-image";

export const alt = "WebliRev — izrada web stranica diljem svijeta";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return buildOgImage(
    "Izrada web stranica diljem svijeta",
    "Dizajn, razvoj, SEO i AI vidljivost u jednom paketu."
  );
}
