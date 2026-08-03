"use client";

import { useState } from "react";
import LogoutButton from "@/components/auth/logout-button";
import MobileSidebar from "./mobile-sidebar";
import MobileMenuButton from "./mobile-menu-button";

type DashboardHeaderProps = {
  name: string;
  role: "JOB_SEEKER" | "EMPLOYER" | "ADMIN";
};

export default function DashboardHeader({
  name,
  role,
}: DashboardHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="mb-6 flex items-center justify-between rounded-lg bg-white p-4 shadow md:mb-8 md:p-6">
        <div className="flex items-center gap-3">
          <MobileMenuButton
            onClick={() => setOpen(true)}
          />

          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {name} 👋
            </h1>

            <p className="text-gray-500">
              {role}
            </p>
          </div>
        </div>

        <LogoutButton />
      </header>

      <MobileSidebar
        open={open}
        onClose={() => setOpen(false)}
        role={role}
      />
    </>
  );
}