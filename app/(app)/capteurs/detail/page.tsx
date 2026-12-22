import { Mockup } from "@/components/mockup";
import { capteurDetail } from "@/lib/mockups";

export const metadata = { title: "CAP-04 · Balance farine" };

export default function CapteurDetailPage() {
  return <Mockup page={capteurDetail} />;
}
