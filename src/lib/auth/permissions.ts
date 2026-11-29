type AdminIdentity = {
  email: string;
  role?: string | null;
};

/** Fail-closed check for the single provisioned administrator identity. */
export function isAdmin(user: AdminIdentity | null | undefined): boolean {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!configuredEmail || !user) return false;

  const roles = (user.role ?? "").split(",").map((role) => role.trim());
  return user.email.trim().toLowerCase() === configuredEmail && roles.includes("admin");
}
