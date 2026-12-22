import { Mockup } from "@/components/mockup";
import { mouvements } from "@/lib/mockups";

export const metadata = { title: "Historique des mouvements" };

export default function MouvementsPage() {
  return <Mockup page={mouvements} />;
}
