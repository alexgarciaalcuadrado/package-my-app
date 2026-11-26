# Package My App deployment monitor

A small Next.js dashboard for checking service deployment status and browsing
deployment history. The current UI uses local sample data; it does not yet call
the FastAPI backend.

## Development

```bash
npm install
npm run dev
```

## Validation and formatting

```bash
npm run lint
npm run typecheck
npm run build
npm run format
npm run format:check
```

TypeScript strict mode and Tailwind CSS are enabled. Route pages live under
`app/`, shared UI under `components/`, API types/formatters under `lib/`, and
preview data under `mocks/`.
