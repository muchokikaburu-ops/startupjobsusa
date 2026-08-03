import { auth } from "@/auth";
import { redirect } from "next/navigation";

import Sidebar from "@/components/dashboard/sidebar";
import DashboardHeader from "@/components/dashboard/header";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-100 md:flex">
      <Sidebar />
        <main className="flex-1 p-4 md:p-8">
          <DashboardHeader
            name={session.user.name ?? ""}
            role={session.user.role}
          />
          {children}
        </main>
    </div>
  );
}