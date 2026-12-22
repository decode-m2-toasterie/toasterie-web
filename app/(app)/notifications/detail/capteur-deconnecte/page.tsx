import { Mockup } from "@/components/mockup";
import { alerteDeconnecte } from "@/lib/mockups";

export const metadata = { title: "Capteur déconnecté" };

export default function AlerteDeconnectePage() {
  return <Mockup page={alerteDeconnecte} />;
}
