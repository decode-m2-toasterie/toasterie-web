import { Button } from "@/components/ui";
import { UsersTable } from "@/components/users-table";

export const metadata = { title: "Comptes et rôles" };

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-6">
      <UsersTable />
      <div>
        <Button href="/admin/comptes/inviter">Inviter un membre</Button>
      </div>
    </div>
  );
}
