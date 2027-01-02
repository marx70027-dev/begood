import { buildOgImage, ogImageSize, ogImageContentType } from "@/lib/og-image";

export const alt = "WebliRev — portfolio stvarnih projekata";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return buildOgImage(
    "Portfolio — stvarni projekti",
    "Video prikazi web stranica izrađenih za stvarne klijente."
  );
}
