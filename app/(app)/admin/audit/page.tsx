import { Mockup } from "@/components/mockup";
import { audit } from "@/lib/mockups";

export const metadata = { title: "Journal d’audit" };

export default function AuditPage() {
  return <Mockup page={audit} />;
}
