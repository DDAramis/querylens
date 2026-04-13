# QueryLens

Visual PostgreSQL query plan analyzer. Paste the JSON output of
`EXPLAIN (ANALYZE, FORMAT JSON)` and get an interactive tree with
cost heatmap and per-node timing — the kind of view that makes it
obvious which part of a slow query is actually slow.

## Features

- Parse and render EXPLAIN plans as a collapsible tree
- Cost heatmap that highlights the hottest nodes
- Side panel with timing, rows, cost and loop details per node
- Bundled sample queries (seq scan, hash join, nested loop)
- Optional Node backend that runs `EXPLAIN` against a real Postgres
  in a read-only transaction
- Docker Compose setup: web + server + postgres

## Stack

- **Web**: React 18, TypeScript, Vite
- **Tests**: Vitest
- **Backend** *(optional)*: Node, Express, TypeScript, `pg`
- **Infra**: Docker, Docker Compose
- **DB**: PostgreSQL 16

## Run locally (web only)

```bash
npm install
npm run dev
```

Open `http://localhost:5173`, paste an EXPLAIN plan, or pick one
from the "Load sample…" dropdown.

## Run the full stack (web + server + postgres)

```bash
docker compose up --build
```

- Web: `http://localhost:5173`
- API: `http://localhost:4000/health`
- DB:  `localhost:5432` (user/pass: `querylens`)

## Backend API

`POST /explain`

```json
{ "query": "SELECT * FROM users WHERE id = 1" }
```

The server runs `EXPLAIN (ANALYZE, FORMAT JSON)` inside a
`BEGIN READ ONLY` transaction and rolls back. Write statements
(`INSERT`, `UPDATE`, `DELETE`, `DROP`, …) are rejected before
touching the database.

## Tests

```bash
npm test
```

## Project layout

```
querylens/
├── src/
│   ├── components/   PlanTree, PlanNodeRow, NodeDetails
│   ├── lib/          parsePlan, heatmap, tests
│   ├── data/         bundled sample plans
│   ├── App.tsx
│   └── main.tsx
├── server/
│   └── src/          express + pg backend
├── Dockerfile
├── server/Dockerfile
└── docker-compose.yml
```
