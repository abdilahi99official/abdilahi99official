import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textVariants = cva("", {
  variants: {
    size: {
      xs: "text-xs leading-5",
      sm: "text-sm leading-6",
      base: "text-base leading-7",
      lg: "text-lg leading-7",
      xl: "text-xl leading-8",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      subtle: "text-muted-foreground/80",
      destructive: "text-destructive",
    },
  },
  defaultVariants: {
    size: "base",
    tone: "default",
  },
});

type TextOwnProps = {
  as?: ElementType;
  children?: ReactNode;
  className?: string;
} & VariantProps<typeof textVariants>;

export type TextProps<T extends ElementType = "p"> = TextOwnProps &
  Omit<ComponentPropsWithoutRef<T>, keyof TextOwnProps>;

/** Body copy with adjustable semantics, size, and contrast. */
export function Text<T extends ElementType = "p">({
  as,
  children,
  className,
  size,
  tone,
  ...props
}: TextProps<T>) {
  const Component = as ?? "p";

  return (
    <Component className={cn(textVariants({ size, tone }), className)} {...props}>
      {children}
    </Component>
  );
}
