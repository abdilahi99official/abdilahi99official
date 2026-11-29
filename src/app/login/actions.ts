"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/auth";
import { loginSchema } from "@/features/auth/schemas/login.schema";

export type LoginState = {
  error?: string;
};

const genericLoginError = "The email or password is incorrect.";

export async function loginAction(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) return { error: "Enter a valid email address and password." };

  const allowedAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!allowedAdminEmail || parsed.data.email.trim().toLowerCase() !== allowedAdminEmail) {
    return { error: genericLoginError };
  }

  try {
    await auth.api.signInEmail({
      body: {
        email: parsed.data.email.trim().toLowerCase(),
        password: parsed.data.password,
        callbackURL: "/admin",
        rememberMe: true,
      },
      headers: await headers(),
    });
  } catch {
    return { error: genericLoginError };
  }

  redirect("/admin");
}
