import type { UnknownAction } from "@reduxjs/toolkit";
import { afterEach, describe, expect, it, vi } from "vitest";
import { makeStore } from "@/lib/store";
import { fetchDeployments } from "@/lib/store/deployments-slice";
import { fetchHealth } from "@/lib/store/health-slice";
import { fetchServices } from "@/lib/store/services-slice";

afterEach(() => vi.unstubAllGlobals());

const ok = (body: unknown) => ({ ok: true, json: async () => body });

function mockFetch(impl: () => unknown) {
  const fn = vi.fn().mockImplementation(async () => impl());
  vi.stubGlobal("fetch", fn);
  return fn;
}

describe("store", () => {
  it("starts loading with no data", () => {
    const s = makeStore().getState();
    for (const slice of [s.deployments, s.services, s.health]) {
      expect(slice).toEqual({ data: null, error: null, loading: true });
    }
  });

  it("creates independent stores", () => {
    expect(makeStore()).not.toBe(makeStore());
  });
});

describe.each([
  ["deployments", fetchDeployments, "/api/deployments?limit=100"],
  ["services", fetchServices, "/api/services"],
  ["health", fetchHealth, "/health"],
] as const)("%s slice", (key, thunkCreator, path) => {
  const thunk = () => thunkCreator() as unknown as UnknownAction;
  it("stores data on success and calls the right endpoint", async () => {
    const fetchMock = mockFetch(() => ok([{ id: 1 }]));
    const store = makeStore();
    await store.dispatch(thunk());

    expect(fetchMock.mock.calls[0][0]).toBe(`/backend${path}`);
    expect(store.getState()[key]).toEqual({
      data: [{ id: 1 }],
      error: null,
      loading: false,
    });
  });

  it("stores the error message on failure", async () => {
    mockFetch(() => ({ ok: false, status: 500 }));
    const store = makeStore();
    await store.dispatch(thunk());

    expect(store.getState()[key]).toMatchObject({
      data: null,
      error: "Request failed with status 500",
      loading: false,
    });
  });

  it("ignores aborted requests", async () => {
    mockFetch(() => new Promise(() => {}));
    const store = makeStore();
    const promise = store.dispatch(thunk()) as unknown as Promise<unknown> & {
      abort: () => void;
    };
    promise.abort();
    await promise;

    expect(store.getState()[key]).toEqual({
      data: null,
      error: null,
      loading: true,
    });
  });

  it("clears a previous error after a later success", async () => {
    const store = makeStore();
    mockFetch(() => ({ ok: false, status: 500 }));
    await store.dispatch(thunk());
    mockFetch(() => ok([]));
    await store.dispatch(thunk());
    expect(store.getState()[key].error).toBeNull();
  });
});
