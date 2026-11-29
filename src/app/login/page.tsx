import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LoginForm } from "@/app/login/LoginForm";
import { getCurrentUser } from "@/lib/auth/server";
import { isAdmin } from "@/lib/auth/permissions";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { connection } from "next/server";

export const metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

async function LoginContent() {
  // Better Auth may generate runtime cryptographic values during session
  // validation. Keep that work behind the request-time Suspense boundary.
  await connection();

  const user = await getCurrentUser();
  if (isAdmin(user)) redirect("/admin");

  return (
    <LoginForm />
  );
}

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-muted/30 px-4 py-12">
      <Suspense fallback={<LoadingSpinner size="lg" label="Checking administrator session" />}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
