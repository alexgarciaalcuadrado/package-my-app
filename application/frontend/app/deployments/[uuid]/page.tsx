"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense } from "react";
import { ApiFeedback } from "@/components/api-feedback";
import { PageHeading } from "@/components/page-heading";
import { StatusBadge } from "@/components/status-badge";
import { formatDate } from "@/lib/format";
import { useApiData } from "@/lib/use-api-data";
import type { Deployment } from "@/lib/types";

export default function DeploymentDetailPage() {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-sm text-slate-500">
          Loading deployment…
        </p>
      }
    >
      <DeploymentDetailContent />
    </Suspense>
  );
}

function DeploymentDetailContent() {
  const { uuid } = useParams<{ uuid: string }>();
  const {
    data: deployment,
    loading,
    error,
  } = useApiData<Deployment>(`/api/deployments/${uuid}`);

  return (
    <>
      <Link
        href="/deployments"
        className="mb-6 inline-flex text-sm font-medium text-indigo-600 hover:text-indigo-800"
      >
        <span aria-hidden="true" className="mr-2">
          ←
        </span>
        Back to deployments
      </Link>
      <PageHeading
        eyebrow="Deployment details"
        title={deployment?.service_name ?? `Deployment ${uuid}`}
        description="Details returned by the deployment API."
      />
      <ApiFeedback loading={loading} error={error} />
      {deployment && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Version</p>
              <p className="mt-1 font-mono text-lg font-bold text-slate-800">
                {deployment.version}
              </p>
            </div>
            <StatusBadge status={deployment.status} />
          </div>
          <dl className="grid gap-x-8 gap-y-6 pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Commit
              </dt>
              <dd className="mt-1 break-all font-mono text-sm text-slate-700">
                {deployment.commit_sha}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Triggered by
              </dt>
              <dd className="mt-1 text-sm text-slate-700">
                {deployment.triggered_by}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Started
              </dt>
              <dd className="mt-1 text-sm text-slate-700">
                {formatDate(deployment.started_at)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Finished
              </dt>
              <dd className="mt-1 text-sm text-slate-700">
                {formatDate(deployment.finished_at)}
              </dd>
            </div>
          </dl>
        </section>
      )}
    </>
  );
}
