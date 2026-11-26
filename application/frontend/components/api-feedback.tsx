export function ApiFeedback({
  loading,
  error,
}: {
  loading: boolean;
  error: string | null;
}) {
  if (error) {
    return (
      <div
        role="alert"
        className="mb-6 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
      >
        Could not load live data from the backend: {error}. Confirm the FastAPI
        server is running and try again.
      </div>
    );
  }

  if (loading) {
    return (
      <p role="status" className="mb-6 text-sm text-slate-500">
        Loading live data…
      </p>
    );
  }

  return null;
}
