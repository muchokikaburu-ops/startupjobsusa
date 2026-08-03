"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarLinkProps = {
  href: string;
  icon: string;
  label: string;
};

export default function SidebarLink({
  href,
  icon,
  label,
}: SidebarLinkProps) {
  const pathname = usePathname();

  const active =
  href === "/dashboard"
    ? pathname === "/dashboard"
    : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={`block rounded-lg px-4 py-3 transition ${
        active
          ? "bg-blue-600 text-white"
          : "hover:bg-slate-800"
      }`}
    >
      <span className="mr-3">{icon}</span>
      {label}
    </Link>
  );
}