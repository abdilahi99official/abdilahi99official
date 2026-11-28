import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const spinnerVariants = cva("animate-spin rounded-full border-2 border-current border-r-transparent", {
  variants: {
    size: {
      sm: "size-4",
      md: "size-6",
      lg: "size-8",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type LoadingSpinnerProps = Omit<
  ComponentProps<"span">,
  "children" | "role"
> &
  VariantProps<typeof spinnerVariants> & {
    label?: string;
  };

/** Announces a loading status while keeping the animated mark decorative. */
export function LoadingSpinner({
  className,
  label = "Loading",
  size,
  ...props
}: LoadingSpinnerProps) {
  return (
    <span
      role="status"
      className={cn("inline-flex items-center", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={spinnerVariants({ size })}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
