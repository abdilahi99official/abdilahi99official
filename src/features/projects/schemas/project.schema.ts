import { z } from "zod";
import { ProjectStatus } from "@/generated/prisma/enums";

export const projectSlugSchema = z
  .string()
  .trim()
  .min(1, "A slug is required.")
  .max(180, "A slug must be 180 characters or fewer.")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens.");

const httpUrlSchema = z.string().trim().max(2048).url().refine((value) => {
  try {
    const protocol = new URL(value).protocol;
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}, "Use an HTTP or HTTPS URL.");

const imageUrlSchema = z.string().trim().max(2048).refine((value) => {
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return true;
  const parsed = httpUrlSchema.safeParse(value);
  return parsed.success;
}, "Use a same-origin path or an HTTP or HTTPS image URL.");

const optionalImageUrlSchema = z
  .union([imageUrlSchema, z.literal("")])
  .nullable()
  .optional()
  .transform((value) => value || null);

const optionalUrlSchema = z
  .union([httpUrlSchema, z.literal("")])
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
  description: z.string().trim().min(1, "A description is required.").max(20000),
  architecture: z.string().trim().max(20000).nullable().optional(),
  problem: z.string().trim().max(20000).nullable().optional(),
  solution: z.string().trim().max(20000).nullable().optional(),
  lessonsLearned: z.string().trim().max(20000).nullable().optional(),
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
  coverImage: optionalImageUrlSchema,
  gallery: z.array(imageUrlSchema).max(20).default([]),
  seoTitle: z.string().trim().max(160).nullable().optional(),
  seoDescription: z.string().trim().max(320).nullable().optional(),
  ogImage: optionalImageUrlSchema,
  canonicalUrl: optionalUrlSchema,
});

/** Validates all data needed to create a project record. */
export const projectCreateSchema = projectFieldsSchema;

/** Validates partial updates while rejecting empty update payloads. */
export const projectUpdateSchema = projectFieldsSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one project field must be provided.",
  });
