# Sevalla NestJS Starter

This project provides a NestJS backend prepared for Sevalla deployments using PostgreSQL via Sequelize. Environment-aware configuration is managed through dedicated `.env` files for development, UAT, and production.

## Environments

- `.env` – developer defaults
- `.env.uat` – user acceptance testing
- `.env.production` – production deployment

Set `NODE_ENV` to select the correct file when starting the application (`NODE_ENV=uat npm run start:dev`).

## Running locally

```powershell
npm install
npm run start:dev
```

## Migrations

- Run pending migrations: `npm run migration:run`
- Revert last migration: `npm run migration:undo`
- Generate a new migration: `npm run migration:generate -- --name describe-change`

Sample migrations live in `database/migrations/` (for example, `20251210000000-create-users-table.js` and `20251210001000-insert-demo-users.js`) to illustrate table creation and inserting demo Sevalla users.

## Configuration

Key variables:

| Variable | Description |
| --- | --- |
| `APP_PORT` | Port for HTTP server |
| `SQL_*` | Configuration for Sequelize SQL connection |
| `SEVALLA_PROJECT_ID`, `SEVALLA_API_KEY` | Sevalla platform identifiers |

Update the UAT and production files with the correct infrastructure values before deploying.
