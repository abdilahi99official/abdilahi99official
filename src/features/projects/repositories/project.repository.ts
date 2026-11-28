import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db/prisma";

/** Read projects in stable recency order for admin and public services. */
export function getProjects() {
  return prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export function getProjectBySlug(slug: string) {
  return prisma.project.findUnique({
    where: { slug },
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
