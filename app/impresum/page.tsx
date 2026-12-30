import type { Metadata } from "next";
import ImpressumView from "./impressum-view";

export const metadata: Metadata = {
  title: "Impresum | BeGood d.o.o.",
  description: "Impresum tvrtke BeGood d.o.o. — OIB, MBS, adresa sjedišta, kontakt podaci i djelatnost. Fasaderski, molerski i keramičarski radovi u Zagrebu.",
};

export default function ImpressumPage() {
  return <ImpressumView />;
}
