import { z } from "zod";
import { ProjectStatus } from "@/generated/prisma/enums";

export const projectSlugSchema = z
  .string()
  .trim()
  .min(1, "A slug is required.")
  .max(180, "A slug must be 180 characters or fewer.")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens.");

const optionalUrlSchema = z
  .union([z.string().trim().url(), z.literal("")])
  .nullable()
  .optional()
  .transform((value) => (value ? value : null));

const projectFieldsSchema = z.object({
  title: z.string().trim().min(1, "A title is required.").max(160),
  slug: projectSlugSchema,
  shortDescription: z
    .string()
    .trim()
    .min(1, "A short description is required.")
    .max(280),
  description: z.string().trim().min(1, "A description is required."),
  featured: z.boolean().default(false),
  status: z.enum(ProjectStatus).default("DRAFT"),
  technologies: z
    .array(z.string().trim().min(1).max(40))
    .max(20)
    .default([])
    .refine((items) => new Set(items.map((item) => item.toLowerCase())).size === items.length, {
      message: "Technologies must be unique.",
    }),
  githubUrl: optionalUrlSchema,
  liveUrl: optionalUrlSchema,
  coverImage: z.string().trim().max(2048).nullable().optional(),
});

/** Validates all data needed to create a project record. */
export const projectCreateSchema = projectFieldsSchema;

/** Validates partial updates while rejecting empty update payloads. */
export const projectUpdateSchema = projectFieldsSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one project field must be provided.",
  });
