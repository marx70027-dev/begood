import type { Metadata } from "next";
import GalleryView from "./gallery-view";

export const metadata: Metadata = {
  title: "Galerija radova — fasade, moleraj, keramika Zagreb | BeGood",
  description: "Pogledajte fotografije stvarno izvedenih fasadnih, molerskih i keramičarskih radova BeGood u Zagrebu i okolici, podijeljene po kategorijama Fasade, Moleraj i Keramika.",
};

export default function GalerijaPage() {
  return <GalleryView />;
}
