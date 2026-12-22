import { Mockup } from "@/components/mockup";
import { capteurAjout } from "@/lib/mockups";

export const metadata = { title: "Ajouter un capteur" };

export default function CapteurAjoutPage() {
  return <Mockup page={capteurAjout} />;
}
