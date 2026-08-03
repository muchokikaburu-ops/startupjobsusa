import RegisterForm from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-2 text-3xl font-bold">
          Create your account
        </h1>

        <p className="mb-6 text-gray-600">
          Join StartupJobsUSA today.
        </p>

        <RegisterForm />

        <p className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <a
            href="/login"
            className="font-semibold text-blue-600"
          >
            Sign In
          </a>
        </p>
      </div>
    </main>
  );
}