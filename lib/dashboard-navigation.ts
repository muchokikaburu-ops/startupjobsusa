export type NavigationItem = {
  label: string;
  href: string;
  icon: string;
};

export const dashboardNavigation = {
  JOB_SEEKER: [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: "🏠",
    },
    {
      label: "Browse Jobs",
      href: "/jobs",
      icon: "💼",
    },
    {
      label: "Saved Jobs",
      href: "/dashboard/saved",
      icon: "⭐",
    },
    {
      label: "Applications",
      href: "/dashboard/applications",
      icon: "📄",
    },
    {
      label: "Profile",
      href: "/dashboard/profile",
      icon: "👤",
    },
  ],

  EMPLOYER: [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: "🏠",
    },
    {
      label: "Company",
      href: "/dashboard/company",
      icon: "🏢",
    },
    {
      label: "Post Job",
      href: "/dashboard/jobs/new",
      icon: "➕",
    },
    {
      label: "Manage Jobs",
      href: "/dashboard/jobs",
      icon: "💼",
    },
    {
      label: "Applicants",
      href: "/dashboard/applicants",
      icon: "👥",
    },
    {
      label: "Billing",
      href: "/dashboard/billing",
      icon: "💳",
    },
  ],

  ADMIN: [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: "🏠",
    },
    {
      label: "Users",
      href: "/dashboard/users",
      icon: "👥",
    },
    {
      label: "Companies",
      href: "/dashboard/companies",
      icon: "🏢",
    },
    {
      label: "Jobs",
      href: "/dashboard/jobs",
      icon: "💼",
    },
    {
      label: "Payments",
      href: "/dashboard/payments",
      icon: "💰",
    },
    {
      label: "Analytics",
      href: "/dashboard/analytics",
      icon: "📊",
    },
  ],
} as const;