import type { ComponentProps, ReactNode } from "react";
import { adminNavigation } from "@/config/navigation";
import { MobileNav } from "@/components/navigation/MobileNav";
import { cn } from "@/lib/utils";

export type AdminHeaderProps = Omit<ComponentProps<"header">, "children"> & {
  children?: ReactNode;
  actions?: ReactNode;
};

/** Admin top bar with a compact navigation disclosure on small screens. */
export function AdminHeader({
  actions,
  children,
  className,
  ...props
}: AdminHeaderProps) {
  return (
    <header
      className={cn("border-b border-border bg-background", className)}
      {...props}
    >
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <MobileNav items={adminNavigation} label="Admin navigation" />
          {children}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
      </div>
    </header>
  );
}
