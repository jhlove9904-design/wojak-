# wojak

**Wojak Feels Tracker** — a small full-stack demo app used to bootstrap and
validate the development environment for this repository.

- **Frontend:** React 18 + Vite + TypeScript
- **Backend:** Express + TypeScript (run with `tsx`)
- **Storage:** in-memory (resets on restart)

The app lets you log a "feel" (a mood plus a note) and see the running feed.
Adding a feel performs a real end-to-end request cycle: the React client
`POST`s to the Express API, which validates and stores the record and returns
it to the client.

## Prerequisites

- Node.js >= 20 (developed against Node 22)
- npm

## Getting started

```bash
npm install
npm run dev
```

- Client (Vite dev server): http://localhost:5173
- API (Express): http://localhost:3001

The Vite dev server proxies `/api/*` to the Express backend, so the frontend
uses same-origin requests.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Run the API and client together (via `concurrently`). |
| `npm run dev:server` | Run only the Express API with watch/reload. |
| `npm run dev:client` | Run only the Vite dev server. |
| `npm run build` | Type-safe production build of the client. |
| `npm start` | Serve the built client + API in production mode. |
| `npm run typecheck` | Type-check client and server. |
| `npm run lint` | Lint the codebase with ESLint. |
| `npm test` | Run the API tests with Vitest. |

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check. |
| `GET` | `/api/feels` | List feels, newest first. |
| `POST` | `/api/feels` | Create a feel: `{ "mood": Mood, "note": string }`. |

Valid moods: `comfy`, `stonks`, `not-stonks`, `doomer`, `based`.

## Project layout

```
server/          Express API (app, routes, in-memory store, tests)
src/             React client (components, styles, API client)
shared/          Types shared between client and server
public/          Static assets
.cursor/         Cloud Agent environment configuration
```
