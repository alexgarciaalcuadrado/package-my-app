"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { fetchDeployments } from "./deployments-slice";
import { fetchHealth } from "./health-slice";
import { fetchServices } from "./services-slice";
import { makeStore } from "./index";

const REFRESH_INTERVAL_MS = 15_000;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);

  useEffect(() => {
    const refresh = () => {
      const requests = [
        store.dispatch(fetchDeployments()),
        store.dispatch(fetchServices()),
        store.dispatch(fetchHealth()),
      ];
      return () => requests.forEach((request) => request.abort());
    };

    let abort = refresh();
    const interval = setInterval(() => {
      abort = refresh();
    }, REFRESH_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      abort();
    };
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
