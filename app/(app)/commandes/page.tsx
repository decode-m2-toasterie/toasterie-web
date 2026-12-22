import { Mockup } from "@/components/mockup";
import { commandes } from "@/lib/mockups";

export const metadata = { title: "Suivi des commandes" };

export default function CommandesPage() {
  return <Mockup page={commandes} />;
}
