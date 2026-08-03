import { requireRole } from "@/lib/role-guard";
import CompanyForm from "@/components/dashboard/company-form";
import { getMyCompany } from "@/app/actions/company";

export default async function CompanyPage() {
  await requireRole(["EMPLOYER"]);

  const company = await getMyCompany();

  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <h1 className="mb-2 text-3xl font-bold">
        {company ? "Edit Company" : "Create Company"}
        </h1>
      <p className="mb-8 text-gray-600">
        {company
          ? "Update your company information."
          : "Create your company profile before posting jobs."}
      </p>

      <CompanyForm company={company} />
    </div>
  );
}