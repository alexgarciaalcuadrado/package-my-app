# Package My App

Package My App is a deployment dashboard built with a Next.js frontend and a
FastAPI backend.

## Current status

- Overview, Services, Deployments, and Health pages read from the backend API.
- The backend currently serves the former frontend sample dataset: 3 services
  and 15 deployments covering all deployment statuses.
- Deployments support filtering by service and status, detail lookup, and
  creation for deployment reporters such as Jenkins.
- The dashboard refreshes API data every 15 seconds.
- Backend data is held in memory and resets when the process restarts. A
  database is not configured; `/health` reports `database: "not_configured"`.
- There is no authentication or pipeline-control UI.

## Requirements

- Node.js and npm
- Python 3.10 or newer

## Run the backend

In PowerShell, from the project directory:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

The API is at [http://localhost:8000](http://localhost:8000); interactive
documentation is at [http://localhost:8000/docs](http://localhost:8000/docs).

## Run the frontend

In a separate PowerShell terminal, from the project directory:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The default API base URL
is `http://localhost:8000`; override it with `NEXT_PUBLIC_API_BASE_URL` before
starting Next.js.

Frontend checks: `npm run lint`, `npm run typecheck`, `npm run build`, and
`npm run format:check` (run these from `frontend/`).
