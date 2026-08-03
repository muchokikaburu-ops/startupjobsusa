import { auth } from "@/auth";
import { dashboardNavigation } from "@/lib/dashboard-navigation";
import SidebarLink from "./sidebar-link";

export default async function Sidebar() {
  const session = await auth();

  if (!session) return null;

  const role = session.user.role;
  const navigation = dashboardNavigation[role];

  return (
<aside className="hidden w-64 flex-col bg-slate-900 text-white md:flex">      
  <div className="border-b border-slate-700 p-6">
        <h1 className="text-2xl font-bold">
          StartupJobsUSA
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          {role === "JOB_SEEKER"
            ? "Job Seeker"
            : role === "EMPLOYER"
            ? "Employer"
            : "Administrator"}
        </p>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {navigation.map((item) => (
          <SidebarLink
            key={item.href}
            href={item.href}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </nav>

      <div className="border-t border-slate-700 p-4 text-sm text-slate-400">
        StartupJobsUSA v1.0
      </div>
    </aside>
  );
}