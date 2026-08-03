import { requireRole } from "@/lib/role-guard";

export default async function AdminPage() {
  await requireRole(["ADMIN"]);

  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <h1 className="text-2xl font-bold">
        Admin Dashboard
      </h1>

      <p className="mt-2">
        Only administrators can see this page.
      </p>
    </div>
  );
}