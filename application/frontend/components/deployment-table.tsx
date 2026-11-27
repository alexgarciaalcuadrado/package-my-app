import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Deployment } from "@/lib/types";
import { StatusBadge } from "./status-badge";

export function DeploymentTable({
  items,
  compact = false,
}: {
  items: Deployment[];
  compact?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            <th className="px-5 py-3">Service</th>
            <th className="px-5 py-3">Version</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3">Triggered by</th>
            <th className="px-5 py-3">Started</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((deployment) => (
            <tr key={deployment.uuid} className="transition hover:bg-slate-50/80">
              <td className="px-5 py-4 font-medium text-slate-800">
                {deployment.service_name}
              </td>
              <td className="px-5 py-4 font-mono text-xs text-slate-600">
                <Link
                  href={`/deployments/${deployment.uuid}`}
                  className="hover:text-indigo-700 hover:underline"
                >
                  {deployment.version}
                </Link>
              </td>
              <td className="px-5 py-4">
                <StatusBadge status={deployment.status} />
              </td>
              <td className="px-5 py-4 text-slate-500">
                {deployment.triggered_by}
              </td>
              <td className="px-5 py-4 text-slate-500">
                {formatDate(deployment.started_at)}
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan={5} className="px-5 py-12 text-center text-slate-500">
                No deployments found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {compact && items.length > 0 && (
        <div className="border-t border-slate-100 px-5 py-3">
          <Link
            href="/deployments"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
          >
            View deployment history <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </div>
  );
}
