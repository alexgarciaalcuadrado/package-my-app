export type DeploymentStatus =
  "pending" | "in_progress" | "succeeded" | "failed" | "rolled_back";

export interface Service {
  uuid: string;
  name: string;
  repo_url: string;
  environment: string;
  current_version: string | null;
}

export interface Deployment {
  uuid: string;
  service_uuid: string;
  service_name: string;
  version: string;
  status: DeploymentStatus;
  commit_sha: string;
  triggered_by: string;
  started_at: string;
  finished_at: string | null;
}

export interface BackendHealth {
  status: string;
  database: string;
  version: string;
  uptime_seconds: number;
}
