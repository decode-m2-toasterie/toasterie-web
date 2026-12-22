import { Mockup } from "@/components/mockup";
import { produitDetail } from "@/lib/mockups";

export const metadata = { title: "Farine de blé T65" };

export default function ProduitDetailPage() {
  return <Mockup page={produitDetail} />;
}
