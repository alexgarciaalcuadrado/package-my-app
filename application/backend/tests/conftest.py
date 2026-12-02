import os
import sqlite3
import uuid

# Must be set before importing the app: app.config reads DATABASE_URL at import.
os.environ["DATABASE_URL"] = "sqlite://"

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app import models
from app.db import Base, get_db
from main import app

# The app passes uuid.UUID objects into str columns (fine for psycopg, not sqlite).
sqlite3.register_adapter(uuid.UUID, str)

SERVICE_UUID = "c303282d-f2e6-46ca-a04a-35d3d873712d"


@pytest.fixture()
def session():
    engine = create_engine(
        "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    Base.metadata.create_all(engine)
    db = sessionmaker(bind=engine, autoflush=False)()
    yield db
    db.close()
    engine.dispose()


@pytest.fixture()
def client(session):
    def override_get_db():
        yield session

    app.dependency_overrides[get_db] = override_get_db
    # No context manager: skips the lifespan, which targets the real engine.
    yield TestClient(app)
    app.dependency_overrides.clear()


@pytest.fixture()
def service(session):
    svc = models.Service(
        uuid=SERVICE_UUID,
        name="alpha",
        repo_url="https://github.com/test/alpha",
        environment="dev",
        current_version="1.0.0",
    )
    session.add(svc)
    session.commit()
    return svc
