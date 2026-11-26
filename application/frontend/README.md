# Package My App dashboard

The Next.js dashboard reads service, deployment, and health data from the
FastAPI backend. It refreshes API data every 15 seconds.

## Run

Start the backend first (see the project-level README), then from this
directory:

```powershell
npm install
npm run dev
```

By default the frontend requests `http://localhost:8000`. Set
`NEXT_PUBLIC_API_BASE_URL` before starting Next.js to use a different backend
URL.

## Checks

```powershell
npm run lint
npm run typecheck
npm run build
npm run format:check
```
