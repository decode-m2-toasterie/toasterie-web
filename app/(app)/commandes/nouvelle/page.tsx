import { Mockup } from "@/components/mockup";
import { commandeNouvelle } from "@/lib/mockups";

export const metadata = { title: "Création et validation" };

export default function CommandeNouvellePage() {
  return <Mockup page={commandeNouvelle} />;
}
