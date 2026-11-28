import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AdminHeader } from "./AdminHeader";
import { AdminSidebar } from "./AdminSidebar";

export type AdminLayoutProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  headerContent?: ReactNode;
  headerActions?: ReactNode;
  sidebar?: ReactNode;
};

/** Composes the admin header, desktop sidebar, and responsive content area. */
export function AdminLayout({
  children,
  className,
  contentClassName,
  headerActions,
  headerContent,
  sidebar,
}: AdminLayoutProps) {
  return (
    <div className={cn("flex min-h-dvh flex-col", className)}>
      <AdminHeader actions={headerActions}>{headerContent}</AdminHeader>
      <div className="flex flex-1">
        {sidebar ?? <AdminSidebar />}
        <main className={cn("min-w-0 flex-1 p-4 sm:p-6 lg:p-8", contentClassName)}>
          {children}
        </main>
      </div>
    </div>
  );
}
