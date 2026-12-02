import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useApiData } from "@/lib/use-api-data";

const ok = (body: unknown) => ({ ok: true, json: async () => body });

beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("useApiData", () => {
  it("loads data then stops loading", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(ok({ a: 1 })));
    const { result } = renderHook(() => useApiData<{ a: number }>("/x"));

    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current).toEqual({
      data: { a: 1 },
      error: null,
      loading: false,
    });
  });

  it("reports HTTP errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500 }),
    );
    const { result } = renderHook(() => useApiData("/x"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe("Request failed with status 500");
    expect(result.current.data).toBeNull();
  });

  it("polls every 15 seconds and stops after unmount", async () => {
    const fetchMock = vi.fn().mockResolvedValue(ok([]));
    vi.stubGlobal("fetch", fetchMock);
    const { unmount } = renderHook(() => useApiData("/x"));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    await act(() => vi.advanceTimersByTimeAsync(15_000));
    expect(fetchMock).toHaveBeenCalledTimes(2);

    unmount();
    await act(() => vi.advanceTimersByTimeAsync(30_000));
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
