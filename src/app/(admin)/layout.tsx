

import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminLayout } from "@/components/layouts/admin/AdminLayout";
import { requireAdmin } from "@/lib/auth/server";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/lib/auth/actions";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false, noarchive: true },
};

export default async function AdminRouteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Suspense fallback={<div className="flex min-h-dvh items-center justify-center text-sm text-muted-foreground">Checking administrator session...</div>}>
      <AuthenticatedAdminLayout>{children}</AuthenticatedAdminLayout>
    </Suspense>
  );
}

async function AuthenticatedAdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  await connection();
  await requireAdmin();

  return (
    <AdminLayout
      headerActions={
        <form action={logoutAction}>
          <Button type="submit" variant="outline">Sign out</Button>
        </form>
      }
    >
      {children}
    </AdminLayout>
  );
}
