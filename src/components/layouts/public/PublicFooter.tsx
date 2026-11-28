import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { publicNavigation } from "@/config/navigation";
import { Container } from "@/components/layouts/container";
import { cn } from "@/lib/utils";

export type PublicFooterProps = Omit<ComponentProps<"footer">, "children"> & {
  children?: ReactNode;
};

/** Responsive footer with the shared public navigation links. */
export function PublicFooter({
  children,
  className,
  ...props
}: PublicFooterProps) {
  return (
    <footer
      className={cn("mt-auto border-t border-border bg-background", className)}
      {...props}
    >
      <Container className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {publicNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {children ? <div>{children}</div> : null}
      </Container>
    </footer>
  );
}
