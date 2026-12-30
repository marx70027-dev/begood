import type { Metadata } from "next";
import PrivacyView from "./privacy-view";

export const metadata: Metadata = {
  title: "Politika privatnosti | BeGood",
  description: "Politika privatnosti BeGood d.o.o. — obrada osobnih podataka, kolačići i lokalna pohrana, prava ispitanika prema GDPR-u (Uredba (EU) 2016/679).",
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
