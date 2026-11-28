import type { ComponentProps, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const sectionVariants = cva("w-full", {
  variants: {
    spacing: {
      none: "",
      sm: "py-8 md:py-10",
      md: "py-12 md:py-16",
      lg: "py-16 md:py-24",
    },
  },
  defaultVariants: {
    spacing: "md",
  },
});

export type SectionProps = Omit<ComponentProps<"section">, "children"> &
  VariantProps<typeof sectionVariants> & {
    children: ReactNode;
  };

/** Semantic page section with configurable vertical spacing. */
export function Section({
  children,
  className,
  spacing,
  ...props
}: SectionProps) {
  return (
    <section className={cn(sectionVariants({ spacing }), className)} {...props}>
      {children}
    </section>
  );
}
