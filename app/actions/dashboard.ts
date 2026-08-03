"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function getEmployerDashboard() {
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  const company = await prisma.company.findFirst({
    where: {
      ownerId: session.user.id,
    },
    include: {
      jobs: true,
    },
  });

  if (!company) {
    return {
      company: null,
      publishedJobs: 0,
      draftJobs: 0,
      applications: 0,
    };
  }

  const publishedJobs = company.jobs.filter(
    (job) => job.status === "PUBLISHED"
  ).length;

  const draftJobs = company.jobs.filter(
    (job) => job.status === "DRAFT"
  ).length;

  return {
    company,
    publishedJobs,
    draftJobs,
    applications: 0, // We'll replace this once applications are implemented.
  };
}