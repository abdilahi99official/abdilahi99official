import type { ComponentProps, ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { Heading } from "@/components/shared/typography/Heading";
import { Text } from "@/components/shared/typography/Text";

export type ErrorStateProps = Omit<ComponentProps<"div">, "children"> & {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
};

/** Announces an error and offers an optional recovery action. */
export function ErrorState({
  action,
  className,
  description,
  title = "Something went wrong",
  ...props
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      data-slot="error-state"
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-8 text-center",
        className,
      )}
      {...props}
    >
      <TriangleAlert aria-hidden="true" className="size-6 text-destructive" />
      <div className="flex max-w-md flex-col gap-1.5">
        <Heading as="h2" size="h4">
          {title}
        </Heading>
        {description ? <Text size="sm" tone="muted">{description}</Text> : null}
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
