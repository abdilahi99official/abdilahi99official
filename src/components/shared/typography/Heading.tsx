import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const headingVariants = cva("font-semibold tracking-tight text-foreground", {
  variants: {
    size: {
      display: "text-5xl leading-[1.05] sm:text-6xl lg:text-7xl",
      h1: "text-4xl leading-tight sm:text-5xl",
      h2: "text-3xl leading-tight sm:text-4xl",
      h3: "text-2xl leading-snug sm:text-3xl",
      h4: "text-xl leading-snug sm:text-2xl",
      h5: "text-lg leading-snug sm:text-xl",
      h6: "text-base leading-snug sm:text-lg",
    },
  },
  defaultVariants: {
    size: "h2",
  },
});

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export type HeadingProps<T extends HeadingTag = "h2"> = {
  /** HTML heading level. Defaults to h2; choose levels to preserve page outline. */
  as?: T;
  children: ReactNode;
  className?: string;
} & VariantProps<typeof headingVariants> &
  Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

/** Semantic heading with a visual size that can vary independently of its level. */
export function Heading<T extends HeadingTag = "h2">({
  as,
  children,
  className,
  size,
  ...props
}: HeadingProps<T>) {
  const Component = as ?? "h2";

  return (
    <Component className={cn(headingVariants({ size }), className)} {...props}>
      {children}
    </Component>
  );
}
