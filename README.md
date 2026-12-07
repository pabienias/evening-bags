# Evening Bags

The task is described in [OVERVIEW.md](OVERVIEW.md).

## Getting started

Requires Node.js 22.5 or newer.

1. Install dependencies:
   ```
   npm install
   ```
2. Create your `.env` file from the example. It holds local settings such as the database path and the Notification Gateway URL. Do not commit it.
   ```
   cp .env.example .env
   ```
3. Start the app:
   ```
   npm run dev
   ```

Open http://localhost:8080. To use another port, run `npm run dev -- -p <port>` and update `NOTIFICATION_GATEWAY_URL` in `.env` to match. The database (`data/dev.sqlite`) is created and seeded on first run. Node prints an `ExperimentalWarning` for SQLite. It is harmless.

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
