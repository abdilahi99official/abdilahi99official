import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db/prisma";

export type ProjectListQuery = {
  page: number;
  pageSize: number;
  search: string;
  status: "ALL" | "DRAFT" | "PUBLISHED" | "ARCHIVED";
  sort: "newest" | "oldest" | "title" | "updated";
};

export async function getAdminProjects(query: ProjectListQuery) {
  const where: Prisma.ProjectWhereInput = {
    ...(query.status === "ALL" ? {} : { status: query.status }),
    ...(query.search
      ? { OR: [
          { title: { contains: query.search, mode: "insensitive" } },
          { slug: { contains: query.search, mode: "insensitive" } },
          { shortDescription: { contains: query.search, mode: "insensitive" } },
        ] }
      : {}),
  };
  const orderBy: Prisma.ProjectOrderByWithRelationInput =
    query.sort === "oldest" ? { createdAt: "asc" }
      : query.sort === "title" ? { title: "asc" }
        : query.sort === "updated" ? { updatedAt: "desc" }
          : { createdAt: "desc" };
  // These independent reads do not need a shared transaction snapshot. Running
  // them directly avoids transaction startup overhead on pooled PostgreSQL.
  const [projects, total] = await Promise.all([
    prisma.project.findMany({
      where, orderBy, skip: (query.page - 1) * query.pageSize, take: query.pageSize,
      select: { id: true, title: true, slug: true, featured: true, status: true, createdAt: true, updatedAt: true },
    }),
    prisma.project.count({ where }),
  ]);
  return { projects, total };
}

export async function getProjectDashboardStats() {
  const [statusCounts, recent] = await Promise.all([
    prisma.project.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
    prisma.project.findMany({
      orderBy: { updatedAt: "desc" }, take: 5,
      select: { id: true, title: true, status: true, updatedAt: true },
    }),
  ]);

  const counts = { DRAFT: 0, PUBLISHED: 0, ARCHIVED: 0 };
  for (const { status, _count } of statusCounts) {
    counts[status] = _count._all;
  }

  const total = counts.DRAFT + counts.PUBLISHED + counts.ARCHIVED;
  const published = counts.PUBLISHED;
  const drafts = counts.DRAFT;
  const archived = counts.ARCHIVED;

  return { total, published, drafts, archived, recent };
}

export function updateProjectsStatus(ids: string[], status: "DRAFT" | "PUBLISHED" | "ARCHIVED") {
  return prisma.project.updateMany({ where: { id: { in: ids } }, data: { status } });
}

export function updateProjectsFeatured(ids: string[], featured: boolean) {
  return prisma.project.updateMany({ where: { id: { in: ids } }, data: { featured } });
}

/** Public listing query: only explicitly published projects are visible. */
export function getPublishedProjects() {
  return prisma.project.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    select: {
      id: true, title: true, slug: true, shortDescription: true, featured: true,
      technologies: true, coverImage: true, createdAt: true,
    },
  });
}

/** Minimal published records used to generate public sitemap entries. */
export function getPublishedProjectSitemapEntries() {
  return prisma.project.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { updatedAt: "desc" },
    select: { slug: true, updatedAt: true, canonicalUrl: true },
  });
}

export function getProjectById(id: string) {
  return prisma.project.findUnique({ where: { id } });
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
    select: {
      id: true, title: true, slug: true, shortDescription: true, featured: true,
      technologies: true, coverImage: true, createdAt: true,
    },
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
