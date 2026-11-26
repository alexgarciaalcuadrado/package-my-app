from datetime import datetime
from typing import Literal

from pydantic import BaseModel

DeploymentStatus = Literal[
    "pending", "in_progress", "succeeded", "failed", "rolled_back"
]


class Service(BaseModel):
    id: int
    name: str
    repo_url: str
    environment: str
    current_version: str | None


class Deployment(BaseModel):
    id: int
    service_id: int
    service_name: str
    version: str
    status: DeploymentStatus
    commit_sha: str
    triggered_by: str
    started_at: datetime
    finished_at: datetime | None


class DeploymentCreate(BaseModel):
    service_id: int
    version: str
    status: DeploymentStatus
    commit_sha: str
    triggered_by: str


class Health(BaseModel):
    status: str
    database: str
    version: str
    uptime_seconds: int
