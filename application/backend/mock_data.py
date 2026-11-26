from datetime import datetime, timedelta, timezone

from schemas import Deployment, DeploymentStatus, Service

services = [
    Service(
        id=1,
        name="packagemyapp-backend",
        repo_url="https://github.com/acme/packagemyapp-backend",
        environment="dev",
        current_version="a1b2c3d",
    ),
    Service(
        id=2,
        name="packagemyapp-frontend",
        repo_url="https://github.com/acme/packagemyapp-frontend",
        environment="dev",
        current_version="f4e5d6c",
    ),
    Service(
        id=3,
        name="packagemyapp-worker",
        repo_url="https://github.com/acme/packagemyapp-worker",
        environment="dev",
        current_version=None,
    ),
]
services_by_id = {service.id: service for service in services}


def minutes_ago(minutes: int) -> datetime:
    return datetime.now(timezone.utc) - timedelta(minutes=minutes)


def seed_deployment(
    deployment_id: int,
    service_id: int,
    version: str,
    deployment_status: DeploymentStatus,
    commit_sha: str,
    triggered_by: str,
    started_minutes_ago: int,
    finished_minutes_ago: int | None,
) -> Deployment:
    return Deployment(
        id=deployment_id,
        service_id=service_id,
        service_name=services_by_id[service_id].name,
        version=version,
        status=deployment_status,
        commit_sha=commit_sha,
        triggered_by=triggered_by,
        started_at=minutes_ago(started_minutes_ago),
        finished_at=(
            minutes_ago(finished_minutes_ago)
            if finished_minutes_ago is not None
            else None
        ),
    )


deployments = [
    seed_deployment(
        15, 1, "a1b2c3d", "succeeded", "a1b2c3d9e8f7", "jenkins", 12, 9
    ),
    seed_deployment(
        14, 2, "f4e5d6c", "in_progress", "f4e5d6c7b8a9", "jenkins", 7, None
    ),
    seed_deployment(
        13, 3, "e7d8c9b", "failed", "e7d8c9b0a1f2", "alex", 35, 31
    ),
    seed_deployment(
        12, 1, "9f8e7d6", "rolled_back", "9f8e7d6c5b4a", "jenkins", 70, 63
    ),
    seed_deployment(
        11, 2, "d3c2b1a", "succeeded", "d3c2b1a0f9e8", "jenkins", 120, 115
    ),
    seed_deployment(
        10, 3, "c2b1a0f", "pending", "c2b1a0f9e8d7", "alex", 145, None
    ),
    seed_deployment(
        9, 1, "b1a0f9e", "succeeded", "b1a0f9e8d7c6", "jenkins", 230, 225
    ),
    seed_deployment(
        8, 2, "a0f9e8d", "failed", "a0f9e8d7c6b5", "jenkins", 300, 294
    ),
    seed_deployment(
        7, 3, "f9e8d7c", "succeeded", "f9e8d7c6b5a4", "jenkins", 420, 416
    ),
    seed_deployment(
        6, 1, "e8d7c6b", "in_progress", "e8d7c6b5a4f3", "alex", 510, None
    ),
    seed_deployment(
        5, 2, "d7c6b5a", "rolled_back", "d7c6b5a4f3e2", "jenkins", 630, 622
    ),
    seed_deployment(
        4, 3, "c6b5a4f", "failed", "c6b5a4f3e2d1", "jenkins", 780, 774
    ),
    seed_deployment(
        3, 1, "b5a4f3e", "succeeded", "b5a4f3e2d1c0", "jenkins", 900, 895
    ),
    seed_deployment(
        2, 2, "a4f3e2d", "pending", "a4f3e2d1c0b9", "alex", 1080, None
    ),
    seed_deployment(
        1, 3, "f3e2d1c", "succeeded", "f3e2d1c0b9a8", "jenkins", 1320, 1316
    ),
]
