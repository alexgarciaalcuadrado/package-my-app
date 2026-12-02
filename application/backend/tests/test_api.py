from sqlalchemy.exc import OperationalError

from app import models
from app.db import get_db
from main import app

from .conftest import SERVICE_UUID

PAYLOAD = {
    "service_uuid": SERVICE_UUID,
    "version": "1.2.3",
    "commit_sha": "abc1234",
    "triggered_by": "alex",
}


def test_health_ok(client):
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok", "database": "ok"}


def test_health_db_down(client):
    class BrokenDb:
        def execute(self, *a, **k):
            raise OperationalError("select 1", {}, Exception("down"))

    app.dependency_overrides[get_db] = lambda: BrokenDb()
    r = client.get("/health")
    assert r.status_code == 503
    assert r.json()["detail"] == {"status": "degraded", "database": "down"}


def test_list_services_sorted_by_name(client, session, service):
    session.add(models.Service(uuid="u-2", name="aaa", repo_url="x", environment="dev"))
    session.commit()
    r = client.get("/api/services")
    assert r.status_code == 200
    assert [s["name"] for s in r.json()] == ["aaa", "alpha"]


def test_list_services_empty(client):
    assert client.get("/api/services").json() == []


def test_create_deployment_pending(client, service):
    r = client.post("/api/deployments", json=PAYLOAD)
    assert r.status_code == 201
    body = r.json()
    assert body["status"] == "pending"
    assert body["service_name"] == "alpha"
    assert body["finished_at"] is None
    assert body["uuid"]


def test_create_deployment_finished_status_sets_finished_at(client, service):
    for st in ("succeeded", "failed", "rolled_back"):
        r = client.post("/api/deployments", json={**PAYLOAD, "status": st})
        assert r.status_code == 201
        assert r.json()["finished_at"] is not None


def test_create_deployment_in_progress_not_finished(client, service):
    r = client.post("/api/deployments", json={**PAYLOAD, "status": "in_progress"})
    assert r.json()["finished_at"] is None


def test_create_deployment_unknown_service(client):
    r = client.post("/api/deployments", json=PAYLOAD)
    assert r.status_code == 404
    assert r.json()["detail"] == "Service not found"


def test_create_deployment_validation_error(client, service):
    r = client.post("/api/deployments", json={"service_uuid": SERVICE_UUID})
    assert r.status_code == 422


def test_get_deployment(client, service):
    created = client.post("/api/deployments", json=PAYLOAD).json()
    r = client.get(f"/api/deployments/{created['uuid']}")
    assert r.status_code == 200
    assert r.json()["uuid"] == created["uuid"]


def test_get_deployment_not_found(client):
    r = client.get("/api/deployments/does-not-exist")
    assert r.status_code == 404
    assert r.json()["detail"] == "Deployment not found"


def test_list_deployments_filters_and_limit(client, session, service):
    other = models.Service(uuid="u-2", name="beta", repo_url="x", environment="dev")
    session.add(other)
    session.commit()
    client.post("/api/deployments", json={**PAYLOAD, "status": "failed"})
    client.post("/api/deployments", json={**PAYLOAD, "status": "succeeded"})
    client.post("/api/deployments", json={**PAYLOAD, "service_uuid": "u-2"})

    assert len(client.get("/api/deployments").json()) == 3
    assert len(client.get("/api/deployments?limit=2").json()) == 2

    by_service = client.get(f"/api/deployments?service_uuid={SERVICE_UUID}").json()
    assert len(by_service) == 2
    assert {d["service_name"] for d in by_service} == {"alpha"}

    failed = client.get("/api/deployments?status=failed").json()
    assert [d["status"] for d in failed] == ["failed"]


def test_cors_allows_frontend_origin(client):
    r = client.get("/health", headers={"Origin": "http://localhost:3000"})
    assert r.headers["access-control-allow-origin"] == "http://localhost:3000"
