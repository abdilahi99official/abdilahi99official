"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/auth";
import { requireAdmin } from "@/lib/auth/session";

/** Ends the active server-validated session and clears its Better Auth cookies. */
export async function logoutAction(): Promise<never> {
  await requireAdmin();
  await auth.api.signOut({ headers: await headers() });
  redirect("/login");
}
