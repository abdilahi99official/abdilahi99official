import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PublicFooter } from "./PublicFooter";
import { PublicHeader } from "./PublicHeader";

export type PublicLayoutProps = {
  children: ReactNode;
  className?: string;
  header?: ReactNode;
  footer?: ReactNode;
};

/** Composes the shared public header, route content, and footer. */
export function PublicLayout({
  children,
  className,
  footer,
  header,
}: PublicLayoutProps) {
  return (
    <div className={cn("flex min-h-dvh flex-col", className)}>
      {header ?? <PublicHeader />}
      <div className="flex flex-1 flex-col">{children}</div>
      {footer ?? <PublicFooter />}
    </div>
  );
}
