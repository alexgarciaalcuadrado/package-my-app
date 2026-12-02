import { afterEach, describe, expect, it, vi } from "vitest";
import { apiBaseUrl, getJson } from "@/lib/api-client";

afterEach(() => vi.unstubAllGlobals());

describe("getJson", () => {
  it("fetches from the /backend prefix without caching and returns JSON", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ hello: "world" }),
    });
    vi.stubGlobal("fetch", fetchMock);
    const signal = new AbortController().signal;

    await expect(getJson("/health", signal)).resolves.toEqual({
      hello: "world",
    });
    expect(fetchMock).toHaveBeenCalledWith(`${apiBaseUrl}/health`, {
      cache: "no-store",
      signal,
    });
  });

  it("throws with the status on non-2xx responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 503 }),
    );
    await expect(getJson("/health")).rejects.toThrow(
      "Request failed with status 503",
    );
  });
});
