# Package My App

Package My App is a deployment-monitoring dashboard backed by a Next.js
frontend and a FastAPI service.
test approval
## Current status

- The frontend has Overview, Deployments, Services, and Health pages.
- Frontend data currently comes from local samples in `frontend/mocks/`. It
  does not call the backend yet; status badges and history are for preview.
- The backend is an initial FastAPI scaffold. It currently exposes `GET /` and
  `GET /items/{item_id}` only.
- The Phase 1 health, services, and deployments endpoints, database
  integration, auto-refresh, filters, and deployment detail pages are not yet
  implemented.
- There is no authentication or pipeline control.

## Requirements

- Node.js and npm for the frontend.
- Python 3.10 or newer for the backend.

## Run the frontend

In PowerShell, from the project directory:

```powershell
cd frontend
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

## Run the backend

In a separate PowerShell terminal, from the project directory:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install fastapi uvicorn
python -m uvicorn main:app --reload
```

The API is available at [http://localhost:8000](http://localhost:8000).
FastAPI's interactive API documentation is at
[http://localhost:8000/docs](http://localhost:8000/docs).

The current backend does not use a database or provide the dashboard's
expected API endpoints yet. Once the Phase 1 API is implemented, frontend
configuration and API integration will need to be added.

## Project layout

```text
backend/   FastAPI application
frontend/  Next.js App Router application
```
