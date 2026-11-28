import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { Container, type ContainerProps } from "@/components/layouts/container";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";
import type { NavigationItem } from "./types";

export type NavbarProps = Omit<ComponentProps<"header">, "children"> & {
  /** Brand, wordmark, or other leading content supplied by the consuming app. */
  brand?: ReactNode;
  items: readonly NavigationItem[];
  actions?: ReactNode;
  navLabel?: string;
  width?: ContainerProps["size"];
  containerClassName?: string;
};

/** Shared responsive header that leaves product identity to the caller. */
export function Navbar({
  actions,
  brand,
  className,
  containerClassName,
  items,
  navLabel = "Primary navigation",
  width = "xl",
  ...props
}: NavbarProps) {
  return (
    <header
      data-slot="navbar"
      className={cn("border-b border-border bg-background", className)}
      {...props}
    >
      <Container
        size={width}
        className={cn("flex min-h-16 items-center justify-between gap-4", containerClassName)}
      >
        {brand ? <div className="shrink-0">{brand}</div> : null}
        {items.length > 0 ? (
          <nav aria-label={navLabel} className="hidden md:block">
            <ul className="flex items-center gap-1">
              {items.map((item, index) => (
                <li key={`${item.href}-${index}`}>
                  <Link
                    href={item.href}
                    target={item.target}
                    rel={item.rel}
                    aria-current={item.current ? "page" : undefined}
                    className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <div className="ml-auto flex items-center gap-2">
          {actions}
          <MobileNav items={items} label={navLabel} />
        </div>
      </Container>
    </header>
  );
}
