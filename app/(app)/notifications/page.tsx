import { Mockup } from "@/components/mockup";
import { notifications } from "@/lib/mockups";

export const metadata = { title: "Centre d’alertes" };

export default function NotificationsPage() {
  return <Mockup page={notifications} />;
}
