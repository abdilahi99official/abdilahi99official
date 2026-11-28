import type { z } from "zod";
import type { ProjectStatus } from "@/generated/prisma/enums";
import type {
  projectCreateSchema,
  projectUpdateSchema,
} from "@/features/projects/schemas/project.schema";

export type CreateProjectInput = z.input<typeof projectCreateSchema>;
export type UpdateProjectInput = z.input<typeof projectUpdateSchema>;
export type ProjectStatusValue = ProjectStatus;
