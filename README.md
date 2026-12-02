# Package My App

Package My App is a deployment-monitoring dashboard backed by a Next.js
frontend and a FastAPI service.
test approval
## Current status

- The frontend has Overview, Deployments, Services, and Health pages.
- The backend is a FastAPI service backed by PostgreSQL (SQLAlchemy). It
  exposes `GET /health`, `GET /api/services`, `GET /api/deployments`,
  `POST /api/deployments`, and `GET /api/deployments/{deployment_uuid}`.
  Tables are created on startup and sample data is loaded by
  `scripts/seed.py` when running in Docker.
- Auto-refresh, filters, and deployment detail pages are not yet implemented.
- There is no authentication or pipeline control yet.

## Requirements

- Docker with Docker Compose (to run the whole stack), or
- Node.js and npm for the frontend, and Python 3.13 or newer for the backend
  (to run them locally), plus a PostgreSQL database reachable through
  `DATABASE_URL`.

## Run with Docker (recommended)

This starts the frontend, backend, and a PostgreSQL 16 database together.

1. Create the Docker environment file from the example and set the database
   credentials:

   ```powershell
   cd application/docker
   Copy-Item .env.example .env
   ```

   `.env` defines `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB`. It is
   git-ignored; only `.env.example` is committed.

2. Build and start the containers (still in `application/docker`):

   ```powershell
   docker compose up --build
   ```

   Add `-d` to run in the background. Omit `--build` on later runs if the code
   has not changed.

| Service  | URL                                                      | Notes                                  |
| -------- | -------------------------------------------------------- | -------------------------------------- |
| Frontend | [http://localhost:3000](http://localhost:3000)           | Proxies `/backend/*` to the backend    |
| Backend  | [http://localhost:8000/docs](http://localhost:8000/docs) | Seeds sample data on container start   |
| Database | internal only (`database:5432`)                          | Data persists in the `pgdata` volume   |

Useful commands, run from `application/docker`:

```powershell
docker compose logs -f backend   # follow backend logs
docker compose down              # stop and remove containers (keeps data)
docker compose down -v           # also delete the database volume
```

Notes:

- The backend waits for the database healthcheck before starting.
- The frontend image is built with `output: "standalone"`. The backend URL used
  by the `/backend/*` rewrite is read when the image is built and defaults to
  `http://backend:8000`, which matches the Compose service name. Rebuild
  (`--build`) after changing it.
- If you change the Postgres credentials after the first run, run
  `docker compose down -v` so the database is re-initialised with the new
  values.

## Run the frontend locally

In PowerShell, from the `application` directory:

```powershell
cd frontend
Copy-Item .env.example .env.local   # sets backend_service; use http://localhost:8000 locally
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Useful frontend checks:

```powershell
npm run lint
npm run typecheck
npm run build
npm run format:check
```

## Run the backend locally

The backend needs a PostgreSQL database. Copy `backend/.env.example` to
`backend/.env` and set `DATABASE_URL` (for example
`postgresql+psycopg://user:password@localhost:5432/db_name`).

In a separate PowerShell terminal, from the `application` directory:

```powershell
cd backend
uv sync
uv run python -m scripts.seed          # optional: load sample data
uv run fastapi dev main.py
```

Tables are created automatically on startup. When the models change, create
and apply an Alembic migration:

```powershell
uv run alembic revision --autogenerate -m "describe the change"
uv run alembic upgrade head
```

The API is available at [http://localhost:8000](http://localhost:8000).
FastAPI's interactive API documentation is at
[http://localhost:8000/docs](http://localhost:8000/docs).

## Project layout

```text
application/
  backend/   FastAPI application (SQLAlchemy, Alembic, seed script)
  frontend/  Next.js App Router application
  docker/    docker-compose.yml, Dockerfiles, and .env.example
```
