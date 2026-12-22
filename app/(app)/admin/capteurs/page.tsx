import { Mockup } from "@/components/mockup";
import { adminCapteurs } from "@/lib/mockups";

export const metadata = { title: "Gestion des capteurs" };

export default function AdminCapteursPage() {
  return <Mockup page={adminCapteurs} />;
}
