import { buildOgImage, ogImageSize, ogImageContentType } from "@/lib/og-image";

export const alt = "WebliRev — o nama, filozofija i standardi";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return buildOgImage(
    "O nama",
    "Filozofija rada i inženjerski standardi iza svake stranice."
  );
}
