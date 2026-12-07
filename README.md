# Evening Bags

The task is described in [OVERVIEW.md](OVERVIEW.md).

## Getting started

Requires Node.js 22.5 or newer.

```
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:3000. The database (`data/dev.sqlite`) is created and seeded on first run. Node prints an `ExperimentalWarning` for SQLite. It is harmless.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the app in dev mode |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run test` | Vitest |
| `npm run dev:check` | Lint, typecheck and tests |
| `npm run db:reset` | Delete the database and seed it again |
