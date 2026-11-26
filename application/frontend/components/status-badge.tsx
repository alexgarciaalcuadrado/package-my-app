import type { DeploymentStatus } from "@/lib/types";

const statusStyles: Record<DeploymentStatus, string> = {
  pending: "bg-slate-100 text-slate-600 ring-slate-200",
  in_progress: "bg-blue-50 text-blue-700 ring-blue-200",
  succeeded: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  failed: "bg-rose-50 text-rose-700 ring-rose-200",
  rolled_back: "bg-amber-50 text-amber-800 ring-amber-200",
};

const statusLabels: Record<DeploymentStatus, string> = {
  pending: "Pending",
  in_progress: "In progress",
  succeeded: "Succeeded",
  failed: "Failed",
  rolled_back: "Rolled back",
};

export function StatusBadge({ status }: { status: DeploymentStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[status]}`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {statusLabels[status]}
    </span>
  );
}
