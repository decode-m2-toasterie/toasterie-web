import { Mockup } from "@/components/mockup";
import { referentiels } from "@/lib/mockups";

export const metadata = { title: "Référentiels" };

export default function ReferentielsPage() {
  return <Mockup page={referentiels} />;
}
