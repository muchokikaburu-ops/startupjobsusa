"use client";
import { useRouter } from "next/navigation";
import type { RegisterInput } from "@/lib/validations/auth";
import { useState } from "react";
import { registerUser } from "@/app/actions/auth";

export default function RegisterForm() {
    const [formData, setFormData] = useState<RegisterInput>({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "JOB_SEEKER",
});

const [error, setError] = useState("");
const [success, setSuccess] = useState("");
const [loading, setLoading] = useState(false);
const router = useRouter();

function handleChange(
  e: React.ChangeEvent<HTMLInputElement>
) {
  const { name, value } = e.target;

 setFormData((prev) => ({
  ...prev,
  [name]:
    name === "role"
      ? (value as RegisterInput["role"])
      : value,
}));
}

async function handleSubmit(
  e: React.FormEvent<HTMLFormElement>
) {
  
  e.preventDefault();

  setLoading(true);
  setError("");
  setSuccess("");

  try {
    const result = await registerUser(formData);

    if (!result.success) {
      setError(result.error ?? "Registration failed.");
      return;
    }

    setSuccess(result.message ?? "Account created.");

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "JOB_SEEKER",
    });

    setTimeout(() => {
      router.push("/login");
    }, 1500);

  } catch (error) {
  console.error("Registration failed:", error);

  setError(
    "An unexpected error occurred. Please try again."
  );
} finally {
    setLoading(false);
  }
}

  return (
    <form
    onSubmit={handleSubmit}
    className="space-y-4"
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
      <div>
        <label className="mb-1 block text-sm font-medium">
          Full Name
        </label>

        <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="John Doe"
        className="w-full rounded-md border p-3"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Email
        </label>

        <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="w-full rounded-md border p-3"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Password
        </label>

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="********"
          className="w-full rounded-md border p-3"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Confirm Password
        </label>

        <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="********"
            className="w-full rounded-md border p-3"
        />
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">
          Account Type
        </p>

        <label className="flex gap-2">
          <input
          type="radio"
          name="role"
          value="JOB_SEEKER"
          checked={formData.role === "JOB_SEEKER"}
          onChange={handleChange}
          />

          Job Seeker
        </label>

        <label className="mt-2 flex gap-2">
          <input
          type="radio"
          name="role"
          value="EMPLOYER"
          checked={formData.role === "EMPLOYER"}
          onChange={handleChange}
          />

          Employer

        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
        {loading ? "Creating Account..." : "Create Account"}
      </button>
      
    </form>
  );
}
