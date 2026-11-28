import type { ReactNode } from "react";
import { AdminLayout } from "@/components/layouts/admin/AdminLayout";

export default function AdminRouteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <AdminLayout>{children}</AdminLayout>;
}
