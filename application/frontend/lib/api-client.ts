// Requests go through the `/backend` rewrite in next.config.ts, which forwards
// to the `backend_service` env var.
export const apiBaseUrl = "/backend";

export async function getJson<T>(
  path: string,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export const FALLBACK_ERROR =
  "An unexpected error occurred while contacting the API.";
