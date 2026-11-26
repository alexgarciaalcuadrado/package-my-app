from time import monotonic

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from mock_data import deployments, services
from schemas import Deployment, DeploymentStatus, Health, Service

app = FastAPI(title="Package My App API", version="0.1.0")
started_at = monotonic()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", response_model=Health)
def get_health() -> Health:
    return Health(
        status="ok",
        database="not_configured",
        version=app.version,
        uptime_seconds=int(monotonic() - started_at),
    )


@app.get("/api/services", response_model=list[Service])
def get_services() -> list[Service]:
    return services


@app.get("/api/deployments", response_model=list[Deployment])
def get_deployments(
    service_id: int | None = None,
    deployment_status: DeploymentStatus | None = Query(
        default=None, alias="status"
    ),
    limit: int = Query(default=100, ge=1, le=500),
) -> list[Deployment]:
    results = deployments
    if service_id is not None:
        results = [item for item in results if item.service_id == service_id]
    if deployment_status is not None:
        results = [item for item in results if item.status == deployment_status]
    return sorted(results, key=lambda item: item.started_at, reverse=True)[:limit]


@app.get("/api/deployments/{deployment_id}", response_model=Deployment)
def get_deployment(deployment_id: int) -> Deployment:
    for deployment in deployments:
        if deployment.id == deployment_id:
            return deployment
    raise HTTPException(status_code=404, detail="Deployment not found")
