"use client";

import { useMemo, useReducer } from "react";
import { PageHeading } from "@/components/page-heading";
import { DeploymentTable } from "@/components/deployment-table";
import { ApiFeedback } from "@/components/api-feedback";
import { useDeployments, useServices } from "@/lib/store";
import type { DeploymentStatus } from "@/lib/types";

const statusOptions: { value: DeploymentStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "succeeded", label: "Succeeded" },
  { value: "failed", label: "Failed" },
  { value: "rolled_back", label: "Rolled back" },
];

interface FilterState {
  serviceUuid: string;
  deploymentStatus: DeploymentStatus | "";
}

type FilterAction =
  | { type: "setService"; serviceUuid: string }
  | { type: "setStatus"; deploymentStatus: DeploymentStatus | "" };

function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case "setService":
      return { ...state, serviceUuid: action.serviceUuid };
    case "setStatus":
      return { ...state, deploymentStatus: action.deploymentStatus };
  }
}

export default function DeploymentsPage() {
  const [{ serviceUuid, deploymentStatus }, dispatch] = useReducer(
    filterReducer,
    { serviceUuid: "", deploymentStatus: "" },
  );
  const { data: allDeployments, loading, error } = useDeployments();
  const { data: services } = useServices();

  const deployments = useMemo(
    () =>
      (allDeployments ?? []).filter(
        (item) =>
          (!serviceUuid || item.service_uuid === serviceUuid) &&
          (!deploymentStatus || item.status === deploymentStatus),
      ),
    [allDeployments, serviceUuid, deploymentStatus],
  );

  return (
    <>
      <PageHeading
        eyebrow="History"
        title="Deployments"
        description="Review and filter live deployment activity across your services."
      />
      <ApiFeedback loading={loading} error={error} />
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold">All deployments</h2>
            <p className="mt-1 text-xs text-slate-500">
              {deployments.length} records · newest first
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <label className="sr-only" htmlFor="service-filter">
              Filter by service
            </label>
            <select
              id="service-filter"
              value={serviceUuid}
              onChange={(event) =>
                dispatch({ type: "setService", serviceUuid: event.target.value })
              }
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
            >
              <option value="">All services</option>
              {(services ?? []).map((service) => (
                <option key={service.uuid} value={service.uuid}>
                  {service.name}
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor="status-filter">
              Filter by status
            </label>
            <select
              id="status-filter"
              value={deploymentStatus}
              onChange={(event) => {
                const value = event.target.value;
                dispatch({
                  type: "setStatus",
                  deploymentStatus:
                    statusOptions.find((option) => option.value === value)
                      ?.value ?? "",
                });
              }}
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700"
            >
              <option value="">All statuses</option>
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <DeploymentTable items={deployments} />
      </section>
    </>
  );
}
