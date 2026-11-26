import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import deploymentsReducer from "./deployments-slice";
import healthReducer from "./health-slice";
import servicesReducer from "./services-slice";

// A new store per provider instance keeps state out of the server module scope.
export const makeStore = () =>
  configureStore({
    reducer: {
      deployments: deploymentsReducer,
      services: servicesReducer,
      health: healthReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export const useDeployments = () => useAppSelector((s) => s.deployments);
export const useServices = () => useAppSelector((s) => s.services);
export const useHealth = () => useAppSelector((s) => s.health);
