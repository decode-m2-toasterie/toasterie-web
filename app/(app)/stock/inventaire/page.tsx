import { Mockup } from "@/components/mockup";
import { inventaire } from "@/lib/mockups";

export const metadata = { title: "Ajustement du stock" };

export default function InventairePage() {
  return <Mockup page={inventaire} />;
}
