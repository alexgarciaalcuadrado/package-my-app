"use client";

import { useEffect, useReducer } from "react";
import { apiBaseUrl } from "@/lib/api-client";

interface ApiState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

type ApiAction<T> =
  | { type: "success"; data: T }
  | { type: "failure"; error: string }
  | { type: "settled" };

function apiReducer<T>(state: ApiState<T>, action: ApiAction<T>): ApiState<T> {
  switch (action.type) {
    case "success":
      return { ...state, data: action.data, error: null };
    case "failure":
      return { ...state, error: action.error };
    case "settled":
      return { ...state, loading: false };
  }
}

export function useApiData<T>(path: string) {
  const [{ data, error, loading }, dispatch] = useReducer(apiReducer<T>, {
    data: null,
    error: null,
    loading: true,
  });

  useEffect(() => {
    let disposed = false;
    let timeout: ReturnType<typeof setTimeout>;
    let controller: AbortController | undefined;

    async function refresh() {
      controller = new AbortController();

      try {
        const response = await fetch(`${apiBaseUrl}${path}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const result = (await response.json()) as T;
        if (!disposed) {
          dispatch({ type: "success", data: result });
        }
      } catch (reason) {
        if (!disposed && !controller?.signal.aborted) {
          dispatch({
            type: "failure",
            error:
              reason instanceof Error
                ? reason.message
                : "An unexpected error occurred while contacting the API.",
          });
        }
      } finally {
        if (!disposed) {
          dispatch({ type: "settled" });
          timeout = setTimeout(refresh, 15_000);
        }
      }
    }

    void refresh();

    return () => {
      disposed = true;
      clearTimeout(timeout);
      controller?.abort();
    };
  }, [path]);

  return { data, error, loading };
}
