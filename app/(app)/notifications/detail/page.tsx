import { Mockup } from "@/components/mockup";
import { alerteSeuil } from "@/lib/mockups";

export const metadata = { title: "Stock sous le seuil" };

export default function AlerteSeuilPage() {
  return <Mockup page={alerteSeuil} />;
}
