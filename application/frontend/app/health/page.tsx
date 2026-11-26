import { PageHeading } from "@/components/page-heading";
import { formatDuration } from "@/lib/format";
import type { BackendHealth } from "@/lib/types";

const previewHealth: BackendHealth = {
  status: "ok",
  database: "connected",
  version: "0.1.0",
  uptime_seconds: 3_720,
};

function HealthCard({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-2">
        <span className="size-2 rounded-full bg-emerald-500" />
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
  return (
    <>
      <PageHeading
        eyebrow="System"
        title="Health"
        description="Backend and database health will be read from the Phase 1 health endpoint."
      />
      <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Preview values only. Live health checks are not connected yet.
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <HealthCard
          label="Backend"
          value={previewHealth.status}
          description="Preview response"
        />
        <HealthCard
          label="Database"
          value={previewHealth.database}
          description="Preview response"
        />
        <HealthCard
          label="API version"
          value={previewHealth.version}
          description="Sample backend version"
        />
        <HealthCard
          label="Uptime"
          value={formatDuration(previewHealth.uptime_seconds)}
          description="Sample process uptime"
        />
      </div>
    </>
  );
}
