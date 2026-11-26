import { PageHeading } from "@/components/page-heading";
import { DeploymentTable } from "@/components/deployment-table";
import { deployments } from "@/mocks/deployments";

export default function DeploymentsPage() {
  return (
    <>
      <PageHeading
        eyebrow="History"
        title="Deployments"
        description="Review deployment activity across all services. Filters and live backend data will be connected in a later step."
      />
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-sm font-bold">All deployments</h2>
            <p className="mt-1 text-xs text-slate-500">
              {deployments.length} sample records · newest first
            </p>
          </div>
          <span className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-500">
            Preview data
          </span>
        </div>
        <DeploymentTable items={deployments} />
      </section>
    </>
  );
}
