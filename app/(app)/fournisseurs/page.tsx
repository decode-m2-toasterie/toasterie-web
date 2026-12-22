import { Mockup } from "@/components/mockup";
import { fournisseurs } from "@/lib/mockups";

export const metadata = { title: "Fournisseurs" };

export default function FournisseursPage() {
  return <Mockup page={fournisseurs} />;
}
