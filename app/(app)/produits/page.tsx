import { Mockup } from "@/components/mockup";
import { produits } from "@/lib/mockups";

export const metadata = { title: "Catalogue produits" };

export default function ProduitsPage() {
  return <Mockup page={produits} />;
}
