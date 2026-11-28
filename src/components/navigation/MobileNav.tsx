import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavigationItem } from "./types";

export type MobileNavProps = {
  items: readonly NavigationItem[];
  label?: string;
  className?: string;
};

/** Responsive, no-JavaScript navigation disclosure for compact layouts. */
export function MobileNav({
  items,
  label = "Primary navigation",
  className,
}: MobileNavProps) {
  if (items.length === 0) return null;

  return (
    <details className={cn("group relative md:hidden", className)}>
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-md px-3 text-sm font-medium text-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        Menu
        <ChevronDown
          aria-hidden="true"
          className="size-4 transition-transform group-open:rotate-180"
        />
      </summary>
      <nav
        aria-label={label}
        className="absolute right-0 top-full z-50 mt-2 min-w-48 rounded-lg border border-border bg-background p-2 shadow-lg"
      >
        <ul className="flex flex-col gap-1">
          {items.map((item, index) => (
            <li key={`${item.href}-${index}`}>
              <Link
                href={item.href}
                target={item.target}
                rel={item.rel}
                aria-current={item.current ? "page" : undefined}
                className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:font-medium"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
