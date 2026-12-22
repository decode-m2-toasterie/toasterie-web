import { Mockup } from "@/components/mockup";
import { seuils } from "@/lib/mockups";

export const metadata = { title: "Seuils et réapprovisionnement" };

export default function SeuilsPage() {
  return <Mockup page={seuils} />;
}
