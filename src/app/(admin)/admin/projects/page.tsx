import Link from "next/link";
import { FilePlus2 } from "lucide-react";
import { PageHeading } from "@/components/admin/PageHeading";
import { Button } from "@/components/ui/button";
import { ProjectTable } from "@/features/projects/components/admin/ProjectTable";
import { getAdminProjects } from "@/features/projects/services/project.service";
import type { ProjectStatus } from "@/generated/prisma/enums";
import { connection } from "next/server";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
const one = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;

export default async function AdminProjectsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const statusValue = one(params.status);
  const status = statusValue === "DRAFT" || statusValue === "PUBLISHED" || statusValue === "ARCHIVED" ? statusValue : "ALL";
  const sortValue = one(params.sort);
  const sort = sortValue === "oldest" || sortValue === "updated" || sortValue === "title" ? sortValue : "newest";
  const rawPage = Number(one(params.page));
  const page = Number.isFinite(rawPage) ? Math.min(10000, Math.max(1, Math.floor(rawPage))) : 1;
  const search = (one(params.search) ?? "").trim().slice(0, 120);
  const pageSize = 10;
  await connection();

  const { projects, total } = await getAdminProjects({ page, pageSize, search, status: status as "ALL" | ProjectStatus, sort });
  return <>
    <PageHeading title="Projects" description="Search, review, and manage the projects in your portfolio."
      actions={<Button asChild><Link href="/admin/projects/new"><FilePlus2 aria-hidden="true" /> New project</Link></Button>} />
    <ProjectTable projects={projects.map((project) => ({ ...project, createdAt: project.createdAt.toISOString(), updatedAt: project.updatedAt.toISOString() }))}
      total={total} page={page} pageSize={pageSize} search={search} status={status} sort={sort} />
  </>;
}
