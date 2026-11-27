"use client";

import Link from "next/link";
import { ApiFeedback } from "@/components/api-feedback";
import { DeploymentTable } from "@/components/deployment-table";
import { PageHeading } from "@/components/page-heading";
import { StatusBadge } from "@/components/status-badge";
import { useDeployments, useServices } from "@/lib/store";

export default function DashboardPage() {
  const serviceRequest = useServices();
  const deploymentRequest = useDeployments();
  const services = serviceRequest.data ?? [];
  const deployments = deploymentRequest.data ?? [];
  const latest = deployments[0];
  const errors = [serviceRequest.error, deploymentRequest.error]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <PageHeading
        eyebrow="Deployment overview"
        title="Good morning, Alex"
        description="A quick read on what's running and how your latest deployments are doing."
      />
      <ApiFeedback
        loading={serviceRequest.loading || deploymentRequest.loading}
        error={errors || null}
      />

      <section
        aria-label="Deployment summary"
        className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Tracked services</p>
          <p className="mt-3 text-3xl font-bold tracking-tight">
            {serviceRequest.data ? services.length : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-400">Across all environments</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Successful deployments
          </p>
          <p className="mt-3 text-3xl font-bold tracking-tight">
            {deploymentRequest.data
              ? deployments.filter(
                  (deployment) => deployment.status === "succeeded",
                ).length
              : "—"}
          </p>
          <p className="mt-1 text-xs text-slate-400">In recent history</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Latest activity</p>
          <p className="mt-3 truncate text-lg font-bold tracking-tight">
            {latest?.service_name ?? "No deployments"}
          </p>
          {latest && (
            <div className="mt-2">
              <StatusBadge status={latest.status} />
            </div>
          )}
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Data source</p>
          <p className="mt-3 text-lg font-bold tracking-tight">FastAPI</p>
          <p className="mt-1 text-xs text-slate-400">
            Refreshes every 15 seconds
          </p>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="mb-8">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2
              id="services-heading"
              className="text-base font-bold tracking-tight"
            >
              Services
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Latest known deployment for each repository
            </p>
          </div>
          <Link
            href="/services"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
          >
            All services <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          {services.map((service) => {
            const deployment = deployments.find(
              (item) => item.service_uuid === service.uuid,
            );

            return (
              <article
                key={service.uuid}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-800">
                      {service.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {service.environment} environment
                    </p>
                  </div>
                  {deployment ? (
                    <StatusBadge status={deployment.status} />
                  ) : (
                    <span className="text-xs text-slate-400">
                      No deployment
                    </span>
                  )}
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Current version
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-slate-700">
                    {service.current_version ?? "Not deployed"}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="activity-heading"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white"
      >
        <div className="border-b border-slate-100 px-5 py-4">
          <h2
            id="activity-heading"
            className="text-base font-bold tracking-tight"
          >
            Recent deployments
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Latest deployment activity across your services
          </p>
        </div>
        <DeploymentTable items={deployments.slice(0, 5)} compact />
      </section>
    </>
  );
}
