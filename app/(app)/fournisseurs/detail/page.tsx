import { Mockup } from "@/components/mockup";
import { fournisseurDetail } from "@/lib/mockups";

export const metadata = { title: "Moulin de la Brie" };

export default function FournisseurDetailPage() {
  return <Mockup page={fournisseurDetail} />;
}
