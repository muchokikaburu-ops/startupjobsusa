import { auth } from "@/auth";
import { getEmployerDashboard } from "@/app/actions/dashboard";
import Link from "next/link";
import DashboardCard from "@/components/dashboard/dashboard-card";

export default async function DashboardPage() {
  const session = await auth();
  const dashboard = await getEmployerDashboard();

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl font-bold">
          Welcome back, {session?.user?.name} 👋
        </h1>

        <p className="mt-2 text-gray-600">
          Here&apos;s what&apos;s happening with your account.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-3">

        <DashboardCard title="Company">
          {dashboard?.company ? (
            <>
              <p className="text-lg font-semibold">
                {dashboard.company.name}
              </p>

              <div className="mt-3 space-y-1 text-sm">
                <p className="text-green-600">
                  ✓ Profile Complete
                </p>

                <p className="text-gray-500">
                  Ready to publish jobs
                </p>
              </div>
            </>
          ) : (
            <>
              <p>No company created.</p>

              <Link
                href="/dashboard/company"
                className="mt-4 inline-block text-blue-600 hover:underline"
              >
                Create Company →
              </Link>
            </>
          )}
        </DashboardCard>

        <DashboardCard title="Jobs">
          <p>
            Published:
            <strong className="ml-2">
              {dashboard?.publishedJobs}
            </strong>
          </p>

          <p className="mt-2">
            Drafts:
            <strong className="ml-2">
              {dashboard?.draftJobs}
            </strong>
          </p>
        </DashboardCard>

        <DashboardCard title="Applications">
          <p>
            Received:
            <strong className="ml-2">
              {dashboard?.applications}
            </strong>
          </p>

          <p className="mt-2 text-gray-500">
            Coming soon...
          </p>
        </DashboardCard>

      </div>

      {/* Quick Actions */}

    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold">
        Quick Actions
      </h2>

      <div className="flex flex-wrap gap-4">

        {dashboard?.company ? (
          <>
            <Link
              href="/dashboard/jobs/new"
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
            >
              Create Job
            </Link>

            <Link
              href="/dashboard/company"
              className="rounded-lg border px-5 py-3 hover:bg-gray-50"
            >
              Edit Company
            </Link>
          </>
        ) : (
          <>
            <Link
              href="/dashboard/company"
              className="rounded-lg bg-green-600 px-5 py-3 font-medium text-white hover:bg-green-700"
            >
              Create Company
            </Link>

            <button
              disabled
              className="cursor-not-allowed rounded-lg bg-gray-300 px-5 py-3 font-medium text-gray-600"
            >
              Create Job
            </button>
          </>
        )}

      </div>
    </div>
    {!dashboard?.company && (
  <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-6">
    <h3 className="text-lg font-semibold text-yellow-800">
      You&apos;re almost ready!
    </h3>

    <p className="mt-2 text-yellow-700">
      Before posting jobs, you need to create your company profile.
      This helps job seekers learn more about your organization.
    </p>

    <Link
      href="/dashboard/company"
      className="mt-4 inline-block font-medium text-blue-600 hover:underline"
    >
      Create your company →
    </Link>
  </div>
)}
    </div>
  );
}