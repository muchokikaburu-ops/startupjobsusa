"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardNavigation } from "@/lib/dashboard-navigation";
import { useRef, useEffect } from "react";

type MobileSidebarProps = {
  open: boolean;
  onClose: () => void;
  role: "JOB_SEEKER" | "EMPLOYER" | "ADMIN";
};

export default function MobileSidebar({
  open,
  onClose,
  role,
}: MobileSidebarProps) {
  const pathname = usePathname();

  // Close when navigating
  
const previousPath = useRef(pathname);

useEffect(() => {
  if (previousPath.current !== pathname) {
    onClose();
    previousPath.current = pathname;
  }
}, [pathname, onClose]);

  const navigation = dashboardNavigation[role];

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-64 transform bg-slate-900 text-white shadow-xl transition-transform duration-300 md:hidden ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <div className="border-b border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">
              StartupJobsUSA
            </h1>

            <button
              onClick={onClose}
              className="text-2xl"
            >
              ×
            </button>
          </div>

          <p className="mt-2 text-sm text-slate-400">
            {role === "JOB_SEEKER"
              ? "Job Seeker"
              : role === "EMPLOYER"
              ? "Employer"
              : "Administrator"}
          </p>
        </div>

        <nav className="space-y-2 p-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-4 py-3 transition ${
                pathname === item.href
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`}
            >
              <span className="mr-3">
                {item.icon}
              </span>

              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}