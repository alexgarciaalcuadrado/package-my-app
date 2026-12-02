# Package My App Backend

FastAPI service for the Package My App deployment dashboard. It stores
services and deployments in PostgreSQL using SQLAlchemy, with Alembic for
migrations.

## Requirements

- Python 3.13 or newer
- [uv](https://docs.astral.sh/uv/)
- A PostgreSQL database (the Docker setup provides one)

## Configuration

The app reads `DATABASE_URL` from the environment or from a `.env` file in
this directory:

```text
DATABASE_URL=postgresql+psycopg://user:password@localhost:5432/db_name
```

`.env.example` lists the `POSTGRES_*` values used to create the database. Use
the same credentials in `DATABASE_URL`.

## Run locally

```powershell
uv sync
uv run python -m scripts.seed      # optional: load sample services and deployments
uv run fastapi dev main.py
```

The API is at [http://localhost:8000](http://localhost:8000) and the
interactive docs are at [http://localhost:8000/docs](http://localhost:8000/docs).
Tables are created automatically on startup.

## Run with Docker

From the repository root, see "Run with Docker" in the main
[README](../../README.md). The container runs the seed script and then starts
the API on port 8000.

## Endpoints

| Method | Path                              | Description                                     |
| ------ | --------------------------------- | ----------------------------------------------- |
| GET    | `/health`                         | API and database health (503 if DB is down)     |
| GET    | `/api/services`                   | List services, ordered by name                  |
| GET    | `/api/deployments`                | List deployments, newest first                  |
| POST   | `/api/deployments`                | Create a deployment (404 if service is unknown) |
| GET    | `/api/deployments/{uuid}`         | Get one deployment (404 if not found)           |

`GET /api/deployments` accepts the optional query parameters `service_uuid`,
`status`, and `limit` (default 50).

CORS allows requests from `http://localhost:3000` and `http://127.0.0.1:3000`.

## Migrations

When the models in `app/models.py` change:

```powershell
uv run alembic revision --autogenerate -m "describe the change"
uv run alembic upgrade head
```

## Layout

```text
main.py       FastAPI app and routes
app/          config, database session, models, schemas
alembic/      migration environment and versions
scripts/      seed.py sample data loader
```
