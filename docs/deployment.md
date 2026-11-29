# Production deployment

## Vercel project settings

- Use the Next.js framework preset and Node.js 22 or later.
- Keep the default install command so `postinstall` runs `prisma generate`.
- Use `npm run build` as the build command. Do not run migrations during `next build`.
- Set the production environment variables listed below in Vercel. Set preview values separately so preview deployments do not authenticate against production unintentionally.

## Environment variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Server only | Neon pooled PostgreSQL URL for Prisma runtime queries. |
| `DIRECT_URL` | CI/migration environment | Neon direct PostgreSQL URL used by Prisma CLI migrations. |
| `BETTER_AUTH_URL` | Server only | Canonical origin for Better Auth, including `https://` in production. |
| `BETTER_AUTH_SECRET` | Server only | Unique Better Auth signing/encryption secret. |
| `ADMIN_EMAIL` | Server only | The only administrator identity allowed by the application. |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical production origin used for metadata and sitemap URLs. |

Only `NEXT_PUBLIC_SITE_URL` is intentionally exposed to the browser. Never add database credentials, the Better Auth secret, or the administrator email under a `NEXT_PUBLIC_` name.

For Neon, use the pooled connection string for `DATABASE_URL` and the non-pooled/direct connection string for `DIRECT_URL`. Use TLS and prefer `sslmode=verify-full` explicitly in production connection strings. The Prisma CLI falls back to `DATABASE_URL` for local environments that use a single connection string.

## Database release workflow

1. Create or select the production Neon database and confirm backups and restore access.
2. Review and commit SQL migration files under `prisma/migrations` with each schema change.
3. In a protected CI release step, install dependencies including dev dependencies, set `DIRECT_URL`, and run `npm run db:migrate:deploy`.
4. Deploy the application to Vercel. The Vercel build runs `prisma generate` during install and `next build`; it does not mutate the production database.
5. Provision the single administrator using the procedure in [authentication setup](authentication.md).

Do not use `prisma db push` or `prisma migrate dev` against production. If the production database already contains tables that were created outside this migration history, verify its schema and migration state before the first deployment; it may need a reviewed baseline rather than blindly applying the initial migrations.

## Security headers

The app sends `nosniff`, frame denial, a restrictive referrer policy, and a permissions policy on all paths. Production responses also include a CSP. It permits inline scripts and styles required by the current Next.js rendering output and allows HTTP(S) images because project images are stored as URLs and may use external hosts. It blocks objects, frames, and non-self form submissions. If inline script usage changes, migrate to a nonce-based CSP and verify its interaction with Cache Components before tightening the policy.
