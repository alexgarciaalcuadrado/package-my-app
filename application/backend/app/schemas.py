from datetime import datetime
from pydantic import BaseModel, ConfigDict


class ServiceOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    uuid: str
    name: str
    repo_url: str
    environment: str
    current_version: str | None


class DeploymentCreate(BaseModel):
    service_uuid: str
    version: str
    commit_sha: str
    triggered_by: str
    status: str = "pending"


class DeploymentOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    uuid: str
    service_uuid: str
    service_name: str
    version: str
    status: str
    commit_sha: str
    triggered_by: str
    started_at: datetime
    finished_at: datetime | None
