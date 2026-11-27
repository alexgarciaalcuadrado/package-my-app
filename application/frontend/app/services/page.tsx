"use client";

import { PageHeading } from "@/components/page-heading";
import { ApiFeedback } from "@/components/api-feedback";
import { useServices } from "@/lib/store";

export default function ServicesPage() {
  const { data: services, loading, error } = useServices();

  return (
    <>
      <PageHeading
        eyebrow="Inventory"
        title="Services"
        description="Repositories currently registered with the deployment API."
      />
      <ApiFeedback loading={loading} error={error} />
      <div className="grid gap-4 xl:grid-cols-2">
        {(services ?? []).map((service) => (
          <article
            key={service.uuid}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-indigo-50 text-lg text-indigo-700">
                ◈
              </span>
              <div>
                <h2 className="text-sm font-bold text-slate-800">
                  {service.name}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {service.environment} environment
                </p>
              </div>
            </div>
            <dl className="mt-5 grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Current version
                </dt>
                <dd className="mt-1 font-mono text-sm text-slate-700">
                  {service.current_version ?? "Not deployed"}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Repository
                </dt>
                <dd className="mt-1 truncate text-sm">
                  <a
                    href={service.repo_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:text-indigo-800"
                  >
                    View repository <span aria-hidden="true">↗</span>
                  </a>
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}
