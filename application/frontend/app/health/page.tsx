"use client";

import { PageHeading } from "@/components/page-heading";
import { ApiFeedback } from "@/components/api-feedback";
import { formatDuration } from "@/lib/format";
import { useHealth } from "@/lib/store";

function HealthCard({
  label,
  value,
  description,
  healthy,
}: {
  label: string;
  value: string;
  description: string;
  healthy: boolean;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-2">
        <span
          className={`size-2 rounded-full ${
            healthy ? "bg-emerald-500" : "bg-amber-400"
          }`}
        />
        <p className="text-xs font-medium text-slate-500">{label}</p>
      </div>
      <p className="mt-4 text-xl font-bold capitalize tracking-tight">
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

export default function HealthPage() {
  const { data: health, loading, error } = useHealth();

  return (
    <>
      <PageHeading
        eyebrow="System"
        title="Health"
        description="Live backend and database configuration status."
      />
      <ApiFeedback loading={loading} error={error} />
      {health && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <HealthCard
            label="Backend"
            value={health.status}
            description="Live API status"
            healthy={health.status === "ok"}
          />
          <HealthCard
            label="Database"
            value={health.database.replaceAll("_", " ")}
            description="Backend database configuration"
            healthy={health.database === "connected"}
          />
          <HealthCard
            label="API version"
            value={health.version}
            description="Running backend version"
            healthy
          />
          <HealthCard
            label="Uptime"
            value={formatDuration(health.uptime_seconds)}
            description="Backend process uptime"
            healthy
          />
        </div>
      )}
    </>
  );
}
