import { Mockup } from "@/components/mockup";
import { capteurs } from "@/lib/mockups";

export const metadata = { title: "Suivi des capteurs" };

export default function CapteursPage() {
  return <Mockup page={capteurs} />;
}
