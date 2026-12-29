import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerija radova — fasade, moleraj, keramika Zagreb | BeGood",
  description: "Fotografije radova tvrtke BeGood: fasade, moleraj i keramika u Zagrebu i okolici.",
};

export default function GalerijaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h1 className="sr-only">Galerija radova — fasade, moleraj i keramika u Zagrebu</h1>
      {children}
    </>
  );
}
