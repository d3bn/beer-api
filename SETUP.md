# Booking API

A NestJS REST API backend with JWT authentication, PostgreSQL via TypeORM, and Caddy as a reverse proxy — all containerised with Docker.

---

## Prerequisites

| Tool | Minimum version | Purpose |
|---|---|---|
| [Docker](https://docs.docker.com/get-docker/) | 24+ | Run all services |
| [Docker Compose](https://docs.docker.com/compose/) | v2 (bundled with Docker Desktop) | Orchestrate containers |
| [Node.js](https://nodejs.org/) | 20+ | Local development only (optional) |
| [npm](https://www.npmjs.com/) | 10+ | Local development only (optional) |

---

## Environment setup

Copy the example file and fill in your values before starting any service:

```bash
cp .env.example .env
```

### `.env` reference

```dotenv
# ── Application ───────────────────────────────────────────────
PORT=3000
NODE_ENV=development          # development | production
DOMAIN_NAME=localhost         # public domain (used by Caddy for TLS)
ADMIN_EMAIL=you@example.com   # Caddy ACME / Let's Encrypt contact email

# ── Database ──────────────────────────────────────────────────
DB_HOST=db                    # service name from docker-compose (leave as-is)
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres          # change in production
DB_DATABASE=booking_db

# ── TypeORM ───────────────────────────────────────────────────
TYPEORM_SYNCHRONIZE=false     # never true in production
TYPEORM_LOGGING=true          # set false to silence query logs

# ── JWT ───────────────────────────────────────────────────────
JWT_SECRET=change-me          # use a long random string in production
JWT_EXPIRES_IN=7d             # e.g. 15m, 1h, 7d
```

> **Production checklist:** change `DB_PASSWORD`, set a strong `JWT_SECRET`, set `NODE_ENV=production`, and point `DOMAIN_NAME` to your real domain.

---

## Running with Docker

### Development

Starts the app in watch mode (hot-reload), Postgres, and Caddy.

```bash
docker compose up --build
```

The stack comes up in this order:

```
db (postgres:15)  →  healthy
app (NestJS)      →  starts only after db is healthy
caddy             →  reverse-proxies :80 / :443 → app:3000
```

Once running:

| Endpoint | URL |
|---|---|
| API (HTTP → redirects to HTTPS) | http://localhost |
| API (HTTPS) | https://localhost |
| Swagger / OpenAPI | https://localhost/api |

> Caddy issues a self-signed certificate for `localhost` in dev — your browser will warn you. Use `-k` / `--insecure` with `curl`.

### Production

```bash
docker compose -f docker-compose.prod.yml up --build -d
```

Production differences vs dev:
- No volume-mounted source (image is self-contained)
- Runs compiled `dist/main` directly, no watch mode
- Caddy obtains a real Let's Encrypt certificate for `DOMAIN_NAME`
- `restart: always` on every service

---

## Database setup

These commands run **inside the app container** against the running Postgres service.

### Run migrations

Creates (or updates) the database schema:

```bash
docker compose exec app npm run migration:run
```

### Seed the database

Seeds the default user and 5 random factory users:

```bash
docker compose exec app npm run seed:run
```

> The seeder is **idempotent** — running it multiple times will not create duplicate default users.

### Other database commands

```bash
# Generate a new migration after changing an entity
docker compose exec app npm run migration:generate --name=YourMigrationName

# Revert the last migration
docker compose exec app npm run migration:revert

# Drop and recreate the database, run all migrations, and optionally seed
docker compose exec app npm run migration:fresh
docker compose exec app npm run migration:fresh --seed=true
```

---

## Default user

Created by the seeder (`npm run seed:run`):

| Field | Value |
|---|---|
| Email | `user@booking.api` |
| Password | `password123` |
| Role | `user` |

### Logging in

```bash
curl -X POST https://localhost/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"user@booking.api","password":"password123"}' \
  -k
```

Response:

```json
{ "access_token": "<jwt>" }
```

### Using the token

Pass it as a Bearer token on every protected request:

```bash
curl https://localhost/some-protected-route \
  -H 'Authorization: Bearer <access_token>' \
  -k
```

Tokens are signed with `JWT_SECRET` and expire after `JWT_EXPIRES_IN` (default `7d`). The payload contains `sub` (user UUID), `email`, and `role`.

---

## Local development (without Docker)

Only needed if you want to run the app outside of Docker (e.g. for debugging).

```bash
npm install
npm run start:dev
```

Make sure a Postgres instance is reachable and `DB_HOST` in `.env` points to it (use `localhost` instead of `db`).

### Available scripts

```bash
npm run start:dev        # watch mode
npm run build            # compile TypeScript → dist/
npm run start:prod       # run compiled output

npm run migration:run    # apply pending migrations
npm run migration:revert # roll back the last migration
npm run seed:run         # seed the database

npm run test             # unit tests
npm run test:e2e         # end-to-end tests
npm run test:cov         # coverage report

npm run lint             # ESLint
npm run format           # Prettier
```

---

## Project structure

```
src/
├── auth/                  # JWT + Passport auth module
│   ├── dto/               # LoginDto
│   ├── guards/            # JwtAuthGuard, LocalAuthGuard
│   └── strategies/        # local (password) and jwt strategies
├── database/
│   ├── factories/         # typeorm-extension user factory
│   ├── migrations/        # TypeORM migrations
│   ├── seeders/           # database seeders
│   └── data-source.ts     # TypeORM DataSource (used by CLI)
├── entities/              # TypeORM entities
├── modules/
│   └── users/             # UsersModule + UsersService
├── app.module.ts
└── main.ts
```
