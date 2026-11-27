from datetime import datetime, timedelta, timezone

from sqlalchemy import select
import uuid as python_uuid

from app.db import SessionLocal
from app.models import Service, Deployment

SERVICES = [
    ("packagemyapp-frontend", "https://github.com/test/packagemyapp-frontend",
     "c303282d-f2e6-46ca-a04a-35d3d873712d"),
    ("packagemyapp-backend", "https://github.com/test/packagemyapp-backend",
     "d404282d-f2e6-46ca-a04a-35d3d873712e"),
    ("packagemyapp-worker", "https://github.com/test/packagemyapp-worker",
     "e505282d-f2e6-46ca-a04a-35d3d873712f"),
]

# (service name, version, status, minutes ago, duration in minutes)
DEPLOYMENTS = [
    ("packagemyapp-frontend", "a1b2c3d", "succeeded",
     600, 4, "c303282d-f2e6-46ca-a04a-35d3d873712d"),
    ("packagemyapp-frontend", "b2c3d4e", "failed",
     300, 3, "c303282d-f2e6-46ca-a04a-35d3d873712d"),
    ("packagemyapp-frontend", "c3d4e5f", "succeeded",
     120, 4, "c303282d-f2e6-46ca-a04a-35d3d873712d"),
    ("packagemyapp-backend", "d4e5f6a", "succeeded",
     500, 5, "d404282d-f2e6-46ca-a04a-35d3d873712e"),
    ("packagemyapp-backend", "e5f6a7b", "rolled_back",
     200, 6, "d404282d-f2e6-46ca-a04a-35d3d873712e"),
    ("packagemyapp-backend", "f6a7b8c", "in_progress",
     2, None, "d404282d-f2e6-46ca-a04a-35d3d873712e"),
    ("packagemyapp-worker", "a7b8c9d", "pending", 1,
     None, "e505282d-f2e6-46ca-a04a-35d3d873712f"),
]


def seed() -> None:
    now = datetime.now(timezone.utc)
    with SessionLocal() as db:
        if db.scalar(select(Service).limit(1)):
            print("Database already has data, nothing to do.")
            return

        services = {}
        for name, repo, uuid in SERVICES:
            svc = Service(uuid=uuid, name=name,
                          repo_url=repo, environment="dev")
            db.add(svc)
            services[name] = svc

        for name, version, status, mins_ago, duration, service_uuid in DEPLOYMENTS:
            started = now - timedelta(minutes=mins_ago)
            db.add(Deployment(
                uuid=python_uuid.uuid4(),
                service=services[name],
                service_uuid=service_uuid,
                version=version,
                status=status,
                commit_sha=version,
                triggered_by="seed",
                started_at=started,
                finished_at=started +
                timedelta(minutes=duration) if duration else None,
            ))
            if status == "succeeded":
                services[name].current_version = version

        db.commit()
        print(
            f"Seeded {len(SERVICES)} services and {len(DEPLOYMENTS)} deployments.")


if __name__ == "__main__":
    seed()
