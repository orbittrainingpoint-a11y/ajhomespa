# AJ Home Spa Services — PERN Stack App

A full PostgreSQL + Express + React + Node rebuild of the AJ Home Spa Services site: 4 pages
(Home, About Us, Services, Contact), real database-backed content, a live booking request
flow, and a concierge contact form — all served by a real API instead of static mock data.

```
webapp/
├── database/          schema.sql + seed.sql (PostgreSQL)
├── server/             Express REST API (Node, ESM)
└── client/             React + Vite + Tailwind frontend
```

## 1. Get PostgreSQL running

`psql` is not required — the migration/seed scripts below use the `pg` Node package instead.
You just need a running Postgres **server** reachable at a connection string. Pick one:

**Option D — Zero-install embedded Postgres (what this project is running on right now):**
If you have neither Docker nor a local PostgreSQL install, `database/pglite-server/` runs a
real Postgres-wire-protocol server backed by [PGlite](https://pglite.dev) (Postgres compiled
to WASM) — no admin rights, no system install, data persisted to `database/pglite-server/data/`.
```bash
cd webapp/database/pglite-server
npm install
npm start   # listens on 127.0.0.1:5432, same as a normal local Postgres
```
Leave it running in its own terminal, then point `DATABASE_URL` at it exactly like any other
Postgres (`postgresql://postgres:postgres@127.0.0.1:5432/postgres`) and continue with step 2
below as normal.

**Option A — Docker (recommended if you have Docker Desktop):**
```bash
cd webapp
docker compose up -d
```
This starts Postgres 16 on `localhost:5432` with user `postgres` / password `postgres` / database `homemassage`.

**Option B — Install PostgreSQL locally:**
Install from https://www.postgresql.org/download/windows/, then create the database:
```sql
CREATE DATABASE homemassage;
```

**Option C — Free hosted Postgres** (Neon, Supabase, Railway, etc.) — just copy the connection
string it gives you.

## 2. Configure and set up the server

```bash
cd webapp/server
cp .env.example .env
# edit .env if your DATABASE_URL differs from the default
npm install
npm run db:migrate   # creates all tables from database/schema.sql
npm run db:seed      # loads all services, packages, therapists, reviews, areas & FAQs
npm run dev           # starts the API on http://localhost:4000
```

Verify it's alive: `curl http://localhost:4000/api/health` → `{"status":"ok"}`

## 3. Configure and run the client

```bash
cd webapp/client
cp .env.example .env   # defaults to the API above — edit if yours runs elsewhere
npm install
npm run dev             # starts the site on http://localhost:5173
```

Open http://localhost:5173 — Home, About Us, Services and Contact are all live, pulling
real data from the database through the Express API.

## API overview

| Method | Path                      | Purpose                                   |
|--------|---------------------------|--------------------------------------------|
| GET    | /api/services             | List treatments (`?category=` to filter)   |
| GET    | /api/services/:slug       | Single treatment detail                   |
| GET    | /api/packages              | Full pricing menu with 30/60/90/120 tiers  |
| GET    | /api/therapists            | Therapist roster                           |
| GET    | /api/reviews                | Verified reviews                           |
| POST   | /api/reviews/:id/helpful   | Increment a review's helpful count         |
| GET    | /api/areas                  | Dubai coverage areas with ETA              |
| GET    | /api/faqs                   | FAQ entries                                |
| POST   | /api/bookings                | Submit a booking request                   |
| POST   | /api/contact                 | Submit a concierge contact request          |

## Notes

- Both the booking modal and the contact form write real rows into Postgres
  (`bookings` and `contact_requests` tables) — nothing here is a WhatsApp-only mock.
- To reset the database at any point, re-run `npm run db:migrate` (it drops and recreates
  every table) followed by `npm run db:seed`.
- For production, build the client (`npm run build` inside `client/`) and serve the
  resulting `dist/` folder from any static host, pointing `VITE_API_URL` at your deployed
  API's address.
