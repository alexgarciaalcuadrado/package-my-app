from datetime import datetime, timezone
from time import monotonic
from contextlib import asynccontextmanager
from sqlalchemy import select, text, insert
import uuid
from fastapi import Depends, FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session, joinedload

from app.db import get_db
from app import models, schemas
from app.db import Base, engine


@asynccontextmanager
# Create db tables on startup
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield

app = FastAPI(title="Package My App API", version="0.1.1", lifespan=lifespan)
started_at = monotonic()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health(db: Session = Depends(get_db)):
    try:
        # TODO: implement query to check database health
        db.execute(text("select 1"))
        return {"status": "ok", "database": "ok"}
    except Exception:
        raise HTTPException(
            503, detail={"status": "degraded", "database": "down"})


@app.get("/api/services", response_model=list[schemas.ServiceOut])
def list_services(db: Session = Depends(get_db)):
    return db.scalars(select(models.Service).order_by(models.Service.name)).all()


@app.get("/api/deployments", response_model=list[schemas.DeploymentOut])
def list_deployments(service_uuid: str | None = None, status: str | None = None,
                     limit: int = 50, db: Session = Depends(get_db)):
    q = select(models.Deployment).options(joinedload(models.Deployment.service)).order_by(
        models.Deployment.started_at.desc()).limit(limit)
    if service_uuid:
        q = q.where(models.Deployment.service_uuid == service_uuid)
    if status:
        q = q.where(models.Deployment.status == status)
    return db.scalars(q).all()


@app.post(
    "/api/deployments",
    response_model=schemas.DeploymentOut,
    status_code=status.HTTP_201_CREATED,
)
def create_deployment(payload: schemas.DeploymentCreate, db: Session = Depends(get_db)) -> models.Deployment:
    service = db.scalars(select(models.Service).where(
        models.Service.uuid == payload.service_uuid)).first()

    if service is None:
        raise HTTPException(status_code=404, detail="Service not found")

    now = datetime.now(timezone.utc)
    finished = payload.status in ("succeeded", "failed", "rolled_back")
    deployment = models.Deployment(
        uuid=uuid.uuid4(),
        service_uuid=service.uuid,
        version=payload.version,
        status=payload.status,
        commit_sha=payload.commit_sha,
        triggered_by=payload.triggered_by,
        started_at=now,
        finished_at=now if finished else None,
    )
    db.add(deployment)
    db.commit()
    db.refresh(deployment)
    return deployment


@app.get("/api/deployments/{deployment_uuid}", response_model=schemas.DeploymentOut)
def get_deployment(deployment_uuid: str, db: Session = Depends(get_db)) -> models.Deployment:
    deployment = db.scalars(
        select(models.Deployment)
        .options(joinedload(models.Deployment.service))
        .where(models.Deployment.uuid == deployment_uuid)
    ).first()
    if deployment is None:
        raise HTTPException(status_code=404, detail="Deployment not found")
    return deployment
