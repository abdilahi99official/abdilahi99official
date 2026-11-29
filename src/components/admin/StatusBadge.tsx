import { Badge } from "@/components/ui/badge";
import type { ProjectStatus } from "@/generated/prisma/enums";

const statusVariant = { DRAFT: "secondary", PUBLISHED: "success", ARCHIVED: "outline" } as const;

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <Badge variant={statusVariant[status]}>{status.charAt(0) + status.slice(1).toLowerCase()}</Badge>;
}
