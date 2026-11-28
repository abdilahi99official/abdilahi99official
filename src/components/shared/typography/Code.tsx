import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const codeVariants = cva(
  "rounded bg-muted px-1.5 py-0.5 font-mono text-foreground",
  {
    variants: {
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type CodeProps = Omit<
  ComponentPropsWithoutRef<"code">,
  "children" | "className"
> & {
  children: ReactNode;
  className?: string;
} & VariantProps<typeof codeVariants>;

/** Inline code that keeps code content distinguishable from surrounding text. */
export function Code({ children, className, size, ...props }: CodeProps) {
  return (
    <code className={cn(codeVariants({ size }), className)} {...props}>
      {children}
    </code>
  );
}
