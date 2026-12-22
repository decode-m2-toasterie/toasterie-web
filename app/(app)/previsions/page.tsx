import { Mockup } from "@/components/mockup";
import { previsions } from "@/lib/mockups";

export const metadata = { title: "Demande et réapprovisionnement" };

export default function PrevisionsPage() {
  return <Mockup page={previsions} />;
}
