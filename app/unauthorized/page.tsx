export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="rounded-lg bg-white p-10 shadow">
        <h1 className="mb-4 text-3xl font-bold text-red-600">
          Access Denied
        </h1>

        <p className="text-gray-600">
          You don&apos;t have permission to access this page.
        </p>
      </div>
    </main>
  );
}