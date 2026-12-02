import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DeploymentTable } from "@/components/deployment-table";
import { StatusBadge } from "@/components/status-badge";
import type { Deployment, DeploymentStatus } from "@/lib/types";

const make = (over: Partial<Deployment> = {}): Deployment => ({
  uuid: "d-1",
  service_uuid: "s-1",
  service_name: "alpha",
  version: "1.2.3",
  status: "succeeded",
  commit_sha: "abc",
  triggered_by: "alex",
  started_at: "2026-03-05T12:00:00Z",
  finished_at: null,
  ...over,
});

describe("StatusBadge", () => {
  it.each<[DeploymentStatus, string]>([
    ["pending", "Pending"],
    ["in_progress", "In progress"],
    ["succeeded", "Succeeded"],
    ["failed", "Failed"],
    ["rolled_back", "Rolled back"],
  ])("renders %s as %s", (status, label) => {
    render(<StatusBadge status={status} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });
});

describe("DeploymentTable", () => {
  it("shows an empty state without a history link", () => {
    render(<DeploymentTable items={[]} compact />);
    expect(screen.getByText("No deployments found.")).toBeInTheDocument();
    expect(screen.queryByText(/View deployment history/)).toBeNull();
  });

  it("renders a row per deployment with a detail link", () => {
    render(
      <DeploymentTable
        items={[
          make(),
          make({ uuid: "d-2", version: "2.0.0", service_name: "beta" }),
        ]}
      />,
    );
    expect(screen.getAllByRole("row")).toHaveLength(3); // header + 2
    expect(screen.getByRole("link", { name: "1.2.3" })).toHaveAttribute(
      "href",
      "/deployments/d-1",
    );
    const row = screen.getByText("beta").closest("tr")!;
    expect(within(row).getByText("2.0.0")).toBeInTheDocument();
    expect(within(row).getByText("alex")).toBeInTheDocument();
  });

  it("shows the history link only in compact mode", () => {
    const { rerender } = render(<DeploymentTable items={[make()]} />);
    expect(screen.queryByText(/View deployment history/)).toBeNull();
    rerender(<DeploymentTable items={[make()]} compact />);
    expect(
      screen.getByRole("link", { name: /View deployment history/ }),
    ).toHaveAttribute("href", "/deployments");
  });
});
