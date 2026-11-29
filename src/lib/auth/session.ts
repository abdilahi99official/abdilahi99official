import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/auth";
import { isAdmin } from "@/lib/auth/permissions";

export type AuthSession = typeof auth.$Infer.Session;
export type AuthUser = AuthSession["user"];

/** Reads and validates the session on the server using the incoming request. */
export async function getCurrentSession(): Promise<AuthSession | null> {
  // Keep the request context explicit; Better Auth must never resolve a session
  // as part of the prerendered static shell.
  const requestHeaders = await headers();

  return auth.api.getSession({
    headers: requestHeaders,
  });
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const session = await getCurrentSession();
  return session?.user ?? null;
}

export async function requireUser(): Promise<AuthUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireAdmin(): Promise<AuthUser> {
  const user = await requireUser();
  if (!isAdmin(user)) redirect("/login?error=unauthorized");
  return user;
}
