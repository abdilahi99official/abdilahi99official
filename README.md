# Developer OS

Developer OS is a portfolio site and single-administrator project CMS built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Better Auth, Prisma, and PostgreSQL.

## Requirements

- Node.js 22 or later
- PostgreSQL
- npm

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set the database URL, site URL, Better Auth URL and secret, and administrator email. Neon deployments should also set `DIRECT_URL` for migrations.
3. Apply database migrations with `npx prisma migrate deploy`.
4. Provision the first administrator as described in [Authentication setup](docs/authentication.md).
5. Start the local server with `npm run dev`.

## Project structure

- `src/app`: App Router pages, route handlers, and public/admin route groups.
- `src/components`: shared layout, navigation, typography, UI, and admin presentation components.
- `src/features/projects`: project schemas, server actions, services, repositories, and domain components.
- `src/lib/auth` and `src/lib/db`: server-only authentication and database infrastructure.
- `prisma`: schema and versioned migrations.

Public project queries only return published projects. Admin routes and every project mutation validate the authenticated administrator server-side. See [Authentication setup](docs/authentication.md) and [Production readiness review](docs/production-readiness.md) for operational and architectural details.

## Commands

- `npm run dev` starts Next.js in development mode.
- `npm run lint` runs ESLint.
- `npx tsc --noEmit` checks TypeScript types.
- `npx prisma validate` validates the Prisma schema.
- `npx prisma migrate deploy` applies committed migrations to the configured database.

## Production deployment

Vercel runs `npm run build`; migrations are applied separately from a protected release workflow with `npm run db:migrate:deploy` and the direct Neon URL. See [Production deployment](docs/deployment.md) for environment scopes, release order, and security headers.
