import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container, type ContainerProps } from "@/components/layouts/container";

export type PageShellProps = Omit<ComponentProps<"main">, "children"> & {
  children: ReactNode;
  containerClassName?: string;
  width?: ContainerProps["size"];
};

/** Provides the shared main landmark and centered content area for a page. */
export function PageShell({
  children,
  className,
  containerClassName,
  width = "xl",
  ...props
}: PageShellProps) {
  return (
    <main className={cn("flex-1", className)} {...props}>
      <Container size={width} className={containerClassName}>
        {children}
      </Container>
    </main>
  );
}
