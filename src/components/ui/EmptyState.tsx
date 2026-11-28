import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Heading } from "@/components/shared/typography/Heading";
import { Text } from "@/components/shared/typography/Text";

export type EmptyStateProps = Omit<ComponentProps<"div">, "children"> & {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
};

/** Neutral placeholder for a collection or view that has no content yet. */
export function EmptyState({
  action,
  className,
  description,
  icon,
  title,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex min-h-48 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border p-8 text-center",
        className,
      )}
      {...props}
    >
      {icon ? <div aria-hidden="true" className="text-muted-foreground">{icon}</div> : null}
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
