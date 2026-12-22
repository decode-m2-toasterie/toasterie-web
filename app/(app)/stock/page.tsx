import { Mockup } from "@/components/mockup";
import { stock } from "@/lib/mockups";

export const metadata = { title: "Stock en temps réel" };

export default function StockPage() {
  return <Mockup page={stock} />;
}
