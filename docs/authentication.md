# Authentication setup

Developer OS uses Better Auth with the existing Prisma PostgreSQL client. Public sign-up is disabled. The only user that can be provisioned is the address configured in `ADMIN_EMAIL`, and the first-user database hook refuses to create another account.

## Environment

Copy `.env.example` to `.env` and set:

- `DATABASE_URL` to the PostgreSQL connection string.
- `BETTER_AUTH_URL` to the canonical application origin.
- `BETTER_AUTH_SECRET` to a unique secret generated with `npx auth@1.7.29 secret`.
- `ADMIN_EMAIL` to the sole administrator address.

Use HTTPS in production. Do not commit `.env` or share the Better Auth secret.

## Database and first administrator

Apply the committed Prisma migration with `npx prisma migrate deploy`, then provision the administrator through Better Auth's CLI. It prompts for the password, so avoid passing a password on the command line:

```sh
npx auth@1.7.29 create-admin --config src/lib/auth/auth.ts --email "$ADMIN_EMAIL" --name "Administrator"
```

The configured `ADMIN_EMAIL` must match the command email. The server-side creation hook rejects other addresses and refuses creation after the first user exists. The admin plugin's user-management endpoints remain protected by Better Auth and the same creation rule.

## Authorization boundaries

`proxy.ts` checks for a Better Auth session cookie to redirect anonymous requests early. It does not treat cookie presence as authorization. The admin route layout and protected server operations use `requireAdmin()`, which validates the session and checks both the admin role and configured email. Keep that check in every future server action and route handler that mutates CMS data.

## Extension points

Add password recovery only after configuring a trusted email delivery provider. Multi-factor authentication, audit logging, and additional roles can be added through Better Auth plugins and the permission helpers without enabling public registration.
