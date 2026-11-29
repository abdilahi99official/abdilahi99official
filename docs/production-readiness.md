# Production readiness review

## Findings and changes made

- **Route structure:** the home route still contained the stock Next.js starter screen. It now redirects to the implemented project portfolio. Public and admin navigation now links only to routes that exist.
- **Server/client boundary:** project data access, project services, and app-facing auth/session helpers are marked `server-only`. The Better Auth instance and Prisma singleton remain importable by the documented Better Auth provisioning CLI; the app imports them only through server-side routes, actions, and guarded helpers. The unused client auth SDK and session context were removed.
- **Database payload size:** project listing, related-project, dashboard, and admin-table queries now select only the fields those views render. Project detail/editor reads retain the complete record.
- **Input and link safety:** project external links, canonical URLs, and image URLs now accept HTTP(S), with same-origin paths allowed for images. Public and admin presentation also re-check stored links before rendering them as anchors, covering legacy records. Project text and query lengths are bounded.
- **Dependencies:** removed unused React Hook Form, resolver, Framer Motion, `clsx`, and `tailwind-merge` dependencies. The existing `cn` package already provides class merging. Node 22 is declared to match the installed `cn` package engine requirement.
- **Documentation:** replaced the starter README with project-specific setup and architecture notes. This file records the review decisions and outstanding work.

## Architectural decisions

- Keep route components server-rendered and use client code only for interactive filters, the project table, and editor state.
- Keep public project reads restricted by status in repository queries; never rely on the UI to hide drafts.
- Keep authorization inside each Server Action. Proxy cookie checks are only an early redirect optimization and are not treated as authorization.
- Keep database query policy in repositories and business validation in the project schema/service boundary.
- Keep project image hosting external for now and validate schemes at write and render time; storage, image processing, and host allowlists belong with a future media service.
- Use the existing portfolio as the home destination until a distinct home experience is designed. Hide navigation entries for unfinished routes instead of shipping known 404 links.
- Leave Cache Components enabled. Database-backed pages stream through route Suspense/loading boundaries and project content remains request-fresh; shared public data caching should be introduced only with explicit invalidation rules.

## Remaining technical debt

- The gallery model stores URLs without per-image alternative text. Add an alt-text field before using it for meaningful content.
- Image URLs may point to arbitrary external hosts and bypass Next image optimization. Add controlled media storage, host restrictions, and an image delivery policy before handling substantial traffic.
- Public project search loads all published summary rows and filters them in memory. This is reasonable for a small portfolio; move search and pagination to the database as the catalog grows. Admin substring search may also need a PostgreSQL trigram index at scale.
- Autosave warns on browser unload, but Next.js client-side navigation does not currently have a navigation blocker. Autosave limits the exposure; a route-transition warning or explicit save state is still needed if editing becomes more complex.
- Application-level structured logging, error reporting, audit history, and login rate-limit/MFA policy are not configured.
- The writing, resume, contact, media, and settings areas have no routes and are intentionally absent from navigation.
- The production CSP currently allows inline scripts and styles to preserve compatibility with Next.js rendering. A nonce-based policy could tighten script handling after validating its effect on Cache Components.
- No automated unit, integration, browser, or accessibility test suites are present in the repository.

## Before production

- Set `NEXT_PUBLIC_SITE_URL`, `BETTER_AUTH_URL`, pooled `DATABASE_URL`, direct `DIRECT_URL`, `BETTER_AUTH_SECRET`, and `ADMIN_EMAIL` for the production origin and database. Use HTTPS and a unique secret.
- Apply reviewed migrations with `npm run db:migrate:deploy` in a protected CI release step and verify backups and restore procedures.
- Add MFA and rate limiting for administrator sign-in, plus operational error reporting and security event logs.
- Add automated checks for authorization, public draft isolation, project validation, mutations, and keyboard/screen-reader flows.
- Confirm deployment uses Node.js 22 or later and run a production build against the deployment environment before release. See [Production deployment](deployment.md) for Vercel and Neon setup.
