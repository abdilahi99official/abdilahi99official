import type { ComponentProps } from "react";
import Link from "next/link";
import { adminNavigation } from "@/config/navigation";
import type { NavigationItem } from "@/types/navigation";
import { cn } from "@/lib/utils";

export type AdminSidebarProps = Omit<ComponentProps<"aside">, "children"> & {
  items?: readonly NavigationItem[];
};

/** Desktop navigation rail for admin routes. */
export function AdminSidebar({
  className,
  items = adminNavigation,
  ...props
}: AdminSidebarProps) {
  return (
    <aside
      aria-label="Admin sidebar"
      className={cn("hidden w-64 shrink-0 border-r border-border md:block", className)}
      {...props}
    >
      <nav aria-label="Admin navigation" className="sticky top-0 p-4">
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                target={item.target}
                rel={item.rel}
                aria-current={item.current ? "page" : undefined}
                className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
