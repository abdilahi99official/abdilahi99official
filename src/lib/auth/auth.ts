import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { prisma } from "@/lib/db/prisma";

const configuredAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

/** Server-only Better Auth instance. Public registration stays disabled. */
export const auth = betterAuth({
  appName: "Developer OS",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: 12,
    maxPasswordLength: 128,
    revokeSessionsOnPasswordReset: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
  advanced: {
    useSecureCookies: process.env.NODE_ENV === "production",
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // The CLI can provision the one allowed admin. Block all other user creation.
          if (!configuredAdminEmail || user.email.trim().toLowerCase() !== configuredAdminEmail) {
            return false;
          }

          const existingUserCount = await prisma.user.count();
          if (existingUserCount > 0) return false;

          return { data: { ...user, role: "admin", emailVerified: true } };
        },
      },
    },
  },
  plugins: [admin(), nextCookies()],
});
