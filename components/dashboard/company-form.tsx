"use client";
import { useState } from "react";
import type { CompanyInput } from "@/lib/validations/company";
import { useRouter } from "next/navigation";
import type { Company } from "@prisma/client";
import {
  createCompany,
  updateCompany,
} from "@/app/actions/company";
type CompanyFormProps = {
  company: Company | null;
};

export default function CompanyForm({
  company,
}: CompanyFormProps) {
 const [formData, setFormData] = useState({
  name: company?.name ?? "",
  website: company?.website ?? "",
  industry: company?.industry ?? "",
  headquarters: company?.headquarters ?? "",
  description: company?.description ?? "",
});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const router = useRouter();

    const editing = company !== null;

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(
  e: React.FormEvent<HTMLFormElement>
) {
  e.preventDefault();
  console.log("Submitting form:", formData);

  setLoading(true);
  setError("");
  setSuccess("");

  try {
    const result = editing
  ? await updateCompany(formData)
  : await createCompany(formData);

    if (!result.success) {
      setError(result.error ?? "Failed.");
      return;
    }

    setSuccess(result.message ?? "Company created.");

    setTimeout(() => {
      router.refresh();
    }, 1000);

  } catch (error) {
    console.error(error);

    setError(
      "Unexpected error occurred."
    );
  } finally {
    setLoading(false);
  }
}

  return (
    <form
    onSubmit={handleSubmit}
    className="space-y-6"
    >
        {error && (
        <div className="rounded bg-red-100 p-3 text-red-700">
            {error}
        </div>
        )}

        {success && (
        <div className="rounded bg-green-100 p-3 text-green-700">
            {success}
        </div>
        )}

      {/* Company Name */}

      <div>
        <label className="mb-2 block font-medium">
          Company Name
        </label>

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Website */}

      <div>
        <label className="mb-2 block font-medium">
          Website
        </label>

        <input
          name="website"
          value={formData.website}
          onChange={handleChange}
          placeholder="https://example.com"
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Industry */}

      <div>
        <label className="mb-2 block font-medium">
          Industry
        </label>

        <input
          name="industry"
          value={formData.industry}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Headquarters */}

      <div>
        <label className="mb-2 block font-medium">
          Headquarters
        </label>

        <input
          name="headquarters"
          value={formData.headquarters}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Description */}

      <div>
        <label className="mb-2 block font-medium">
          Description
        </label>

        <textarea
          rows={5}
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        />
      </div>

      <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >{loading
                ? "Saving..."
                : editing
                ? "Update Company"
                : "Create Company"}
        </button>

    </form>
  );
}