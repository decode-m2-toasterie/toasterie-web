import { Mockup } from "@/components/mockup";
import { depenses } from "@/lib/mockups";

export const metadata = { title: "Dépenses par période" };

export default function DepensesPage() {
  return <Mockup page={depenses} />;
}
