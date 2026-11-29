import "server-only";

export { auth } from "@/lib/auth/auth";
export {
  getCurrentSession,
  getCurrentUser,
  requireAdmin,
  requireUser,
} from "@/lib/auth/session";
export { isAdmin } from "@/lib/auth/permissions";
