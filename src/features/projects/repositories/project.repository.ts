import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db/prisma";

/** Read projects in stable recency order for admin and public services. */
export function getProjects() {
  return prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });
}

/** Public listing query: only explicitly published projects are visible. */
export function getPublishedProjects() {
  return prisma.project.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });
}

export function getProjectBySlug(slug: string) {
  return prisma.project.findUnique({
    where: { slug },
  });
}

/** Public detail lookup that cannot return drafts or archived projects. */
export function getPublishedProjectBySlug(slug: string) {
  return prisma.project.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
}

export function getRelatedPublishedProjects(
  projectId: string,
  technologies: string[],
  take = 3,
) {
  return prisma.project.findMany({
    where: {
      id: { not: projectId },
      status: "PUBLISHED",
      ...(technologies.length > 0 ? { technologies: { hasSome: technologies } } : {}),
    },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take,
  });
}

export function createProject(data: Prisma.ProjectCreateInput) {
  return prisma.project.create({ data });
}

export function updateProject(id: string, data: Prisma.ProjectUpdateInput) {
  return prisma.project.update({
    where: { id },
    data,
  });
}

export function deleteProject(id: string) {
  return prisma.project.delete({
    where: { id },
  });
}
