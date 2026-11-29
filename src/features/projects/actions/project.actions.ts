"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import * as projectService from "@/features/projects/services/project.service";
import { projectCreateSchema, projectUpdateSchema } from "@/features/projects/schemas/project.schema";
import { requireAdmin } from "@/lib/auth/session";

const idSchema = z.string().trim().min(1).max(64);
const idsSchema = z.array(idSchema).min(1).max(100).refine((ids) => new Set(ids).size === ids.length);
const statusSchema = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);
export type ProjectActionResult =
  | { success: true; id?: string }
  | { success: false; error: string; fieldErrors?: Record<string, string> };

function failure(error: unknown): ProjectActionResult {
  if (error instanceof z.ZodError) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return {
      success: false,
      error: Object.keys(fieldErrors).length ? "Please correct the highlighted fields." : "Check the project details.",
      ...(Object.keys(fieldErrors).length ? { fieldErrors } : {}),
    };
  }
  if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
    return { success: false, error: "Please correct the highlighted fields.", fieldErrors: { slug: "That slug is already in use." } };
  }
  return { success: false, error: "The project could not be saved. Try again." };
}

function refreshProjectRoutes(slug?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  if (slug) revalidatePath(`/projects/${slug}`);
}

export async function createProject(input: unknown): Promise<ProjectActionResult> {
  await requireAdmin();
  const parsed = projectCreateSchema.safeParse(input);
  if (!parsed.success) return failure(parsed.error);
  try {
    const project = await projectService.createProject(parsed.data);
    refreshProjectRoutes(project.slug);
    return { success: true, id: project.id };
  } catch (error) { return failure(error); }
}

export async function updateProject(id: unknown, input: unknown): Promise<ProjectActionResult> {
  await requireAdmin();
  const validId = idSchema.safeParse(id);
  const parsed = projectUpdateSchema.safeParse(input);
  if (!validId.success) return failure(validId.error);
  if (!parsed.success) return failure(parsed.error);
  try {
    const previous = await projectService.getProjectById(validId.data);
    if (!previous) return { success: false, error: "Project not found." };
    const project = await projectService.updateProject(validId.data, parsed.data);
    refreshProjectRoutes(previous.slug);
    refreshProjectRoutes(project.slug);
    return { success: true, id: project.id };
  } catch (error) { return failure(error); }
}

export async function publishProject(id: unknown): Promise<ProjectActionResult> {
  return setProjectStatus(id, "PUBLISHED");
}

export async function archiveProject(id: unknown): Promise<ProjectActionResult> {
  return setProjectStatus(id, "ARCHIVED");
}

async function setProjectStatus(id: unknown, status: "PUBLISHED" | "ARCHIVED"): Promise<ProjectActionResult> {
  await requireAdmin();
  const validId = idSchema.safeParse(id);
  const parsedStatus = statusSchema.safeParse(status);
  if (!validId.success || !parsedStatus.success) return { success: false, error: "Invalid project update." };
  try {
    const project = await projectService.updateProject(validId.data, { status: parsedStatus.data });
    refreshProjectRoutes(project.slug);
    return { success: true, id: project.id };
  } catch (error) { return failure(error); }
}

export async function toggleFeatured(id: unknown, featured: unknown): Promise<ProjectActionResult> {
  await requireAdmin();
  const validId = idSchema.safeParse(id);
  const validFeatured = z.boolean().safeParse(featured);
  if (!validId.success || !validFeatured.success) return { success: false, error: "Invalid featured setting." };
  try {
    const project = await projectService.updateProject(validId.data, { featured: validFeatured.data });
    refreshProjectRoutes(project.slug);
    return { success: true, id: project.id };
  } catch (error) { return failure(error); }
}

export async function deleteProject(id: unknown): Promise<ProjectActionResult> {
  await requireAdmin();
  const validId = idSchema.safeParse(id);
  if (!validId.success) return failure(validId.error);
  try {
    const project = await projectService.getProjectById(validId.data);
    if (!project) return { success: false, error: "Project not found." };
    await projectService.deleteProject(validId.data);
    refreshProjectRoutes(project.slug);
    return { success: true, id: validId.data };
  } catch (error) { return failure(error); }
}

export async function bulkUpdateProjects(input: unknown): Promise<ProjectActionResult> {
  await requireAdmin();
  const parsed = z.object({ ids: idsSchema, status: statusSchema.optional(), featured: z.boolean().optional() })
    .refine(({ status, featured }) => status !== undefined || featured !== undefined)
    .safeParse(input);
  if (!parsed.success) return failure(parsed.error);
  try {
    if (parsed.data.status) await projectService.updateProjectsStatus(parsed.data.ids, parsed.data.status);
    if (parsed.data.featured !== undefined) await projectService.updateProjectsFeatured(parsed.data.ids, parsed.data.featured);
    refreshProjectRoutes();
    return { success: true };
  } catch (error) { return failure(error); }
}
