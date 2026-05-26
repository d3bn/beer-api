# Beer API

A progressive [NestJS](https://nestjs.com/) REST API for the Booking application. Built with TypeScript, PostgreSQL, TypeORM, and Docker.

---

## 🚀 Quick Start (Immediate Run)

The entire stack is containerized. To get it running immediately, follow these steps:

1.  **Environment Setup**:
    ```bash
    cp .env.example .env
    ```
    *(Optional: Update `JWT_SECRET` in `.env` for security)*

2.  **Start the Containers**:
    ```bash
    docker compose up --build
    ```
    This starts:
    - **PostgreSQL 15**: Database on port `5432`
    - **NestJS App**: API on port `3000`
    - **Caddy**: Reverse proxy handling HTTPS on ports `80` and `443`

3.  **Initialize Database**:
    In a new terminal, run migrations and seed initial data:
    ```bash
    # Apply database schema
    docker compose exec app npm run migration:run

    # Seed default user and sample data
    docker compose exec app npm run seed:run
    ```

4.  **Access the API**:
    - **Base URL**: `https://localhost` (or `http://localhost`)
    - **Swagger Docs**: `https://localhost/api`
    - **Default User**: `user@booking.api` / `password123`

---

## 📦 Tech Stack & Packages

### Core Framework
- **[NestJS](https://nestjs.com/)**: A progressive Node.js framework for scalable server-side applications.
- **[TypeScript](https://www.typescriptlang.org/)**: For static type checking and modern JS features.

### Database & Persistence
- **[PostgreSQL](https://www.postgresql.org/)**: Primary relational database.
- **[TypeORM](https://typeorm.io/)**: Object-Relational Mapper for TypeScript.
- **[typeorm-extension](https://github.com/tada5hi/typeorm-extension)**: Used for robust database seeding and factories.

### Security & Auth
- **[Passport.js](https://www.passportjs.org/)**: Authentication middleware.
- **[JWT (JSON Web Tokens)](https://jwt.io/)**: Stateless authentication.
- **[bcrypt](https://github.com/kelektiv/node.bcrypt.js)**: For secure password hashing.

### Infrastructure
- **[Docker](https://www.docker.com/)**: Containerization for consistent environments.
- **[Caddy](https://caddyserver.com/)**: Modern web server with automatic HTTPS.
- **[class-validator](https://github.com/typestack/class-validator)**: Decorator-based property validation.

---

## 📂 Folder Structure

```
booking-api/
├── src/
│   ├── modules/           # Business Logic Modules
│   │   ├── auth/          # Authentication, JWT, and Passport strategies
│   │   ├── beers/         # Beer management and catalog
│   │   ├── bookmarks/     # User beer bookmarks/favorites
│   │   └── users/         # User profile and account management
│   ├── entities/          # TypeORM Database Entities (User, Beer, Bookmark)
│   ├── database/          # Database configuration and lifecycle
│   │   ├── factories/     # Data factories for testing/seeding
│   │   ├── migrations/    # Version-controlled schema changes
│   │   ├── seeders/       # Initial/Sample data population scripts
│   │   └── data-source.ts # TypeORM configuration
│   ├── app.module.ts      # Root application module
│   └── main.ts            # Application entry point
├── test/                  # E2E and unit test suites
├── docker-compose.yml     # Orchestration for local development
├── Caddyfile              # Configuration for the Caddy reverse proxy
└── .env                   # Local environment variables (do not commit)
```

---

## 🛠 Operational Workflows

### Database Management
- **Generate Migration**: `docker compose exec app npm run migration:generate --name=Name`
- **Apply Migrations**: `docker compose exec app npm run migration:run`
- **Seed Data**: `docker compose exec app npm run seed:run`
- **Fresh Database**: `docker compose exec app npm run migration:fresh --seed=true`

### Testing
- **Unit Tests**: `docker compose exec app npm run test`
- **Coverage**: `docker compose exec app npm run test:cov`
- **E2E Tests**: `docker compose exec app npm run test:e2e`
