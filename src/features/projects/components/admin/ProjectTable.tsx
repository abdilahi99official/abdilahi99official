"use client";

import Link from "next/link";
import { useMemo, useOptimistic, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Archive, Check, ExternalLink, Pencil, Star, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toast } from "@/components/admin/Toast";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { archiveProject, bulkUpdateProjects, deleteProject, publishProject, toggleFeatured } from "@/features/projects/actions/project.actions";
import type { ProjectStatus } from "@/generated/prisma/enums";

export type AdminProjectRow = {
  id: string; title: string; slug: string; featured: boolean; status: ProjectStatus; createdAt: string; updatedAt: string;
};

export function ProjectTable({ projects, total, page, pageSize, search, status, sort }: {
  projects: AdminProjectRow[]; total: number; page: number; pageSize: number; search: string;
  status: string; sort: string;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [optimisticProjects, setOptimisticProject] = useOptimistic(projects, (rows, update: { id: string; patch: Partial<AdminProjectRow> }) => rows.map((row) => row.id === update.id ? { ...row, ...update.patch } : row));
  const [notice, setNotice] = useState("");
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const allSelected = projects.length > 0 && projects.every((item) => selected.includes(item.id));
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const query = useMemo(() => new URLSearchParams({ search, status, sort }), [search, status, sort]);

  function run(action: () => Promise<{ success: boolean; error?: string }>, successMessage: string, optimistic?: { id: string; patch: Partial<AdminProjectRow> }) {
    startTransition(async () => {
      if (optimistic) setOptimisticProject(optimistic);
      const result = await action();
      setNotice(result.success ? successMessage : result.error ?? "The action failed.");
      if (result.success) { setSelected([]); router.refresh(); }
    });
  }

  function toggleSelection(id: string) {
    setSelected((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  }

  return (
    <div className="space-y-4">
      <form action="/admin/projects" className="grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2 xl:grid-cols-[minmax(14rem,1fr)_10rem_10rem_auto]">
        <label className="sr-only" htmlFor="project-search">Search projects</label>
        <input id="project-search" type="search" name="search" defaultValue={search} placeholder="Search title, slug, description" className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <label className="sr-only" htmlFor="project-status">Filter by status</label>
        <select id="project-status" name="status" defaultValue={status} className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <option value="ALL">All statuses</option><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option><option value="ARCHIVED">Archived</option>
        </select>
        <label className="sr-only" htmlFor="project-sort">Sort projects</label>
        <select id="project-sort" name="sort" defaultValue={sort} className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="updated">Recently updated</option><option value="title">Title A to Z</option>
        </select>
        <Button type="submit" variant="outline">Apply filters</Button>
      </form>

      {selected.length ? <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-muted/40 p-3" aria-label="Bulk actions">
        <span className="mr-2 text-sm">{selected.length} selected</span>
        <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => bulkUpdateProjects({ ids: selected, status: "PUBLISHED" }), "Selected projects published.")}>Publish</Button>
        <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => bulkUpdateProjects({ ids: selected, status: "DRAFT" }), "Selected projects moved to drafts.")}>Move to drafts</Button>
        <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => bulkUpdateProjects({ ids: selected, featured: true }), "Selected projects featured.")}>Feature</Button>
        <Button size="sm" variant="ghost" onClick={() => setSelected([])}>Clear selection</Button>
      </div> : null}
      <Toast message={notice} onDismiss={() => setNotice("")} />

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <caption className="sr-only">Projects. {total} results.</caption>
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground"><tr>
              <th scope="col" className="w-12 px-4 py-3"><input type="checkbox" aria-label="Select all projects on this page" checked={allSelected} onChange={(event) => setSelected(event.target.checked ? [...new Set([...selected, ...projects.map((item) => item.id)])] : selected.filter((id) => !projects.some((project) => project.id === id)))} /></th>
              <th scope="col" className="px-4 py-3">Title</th><th scope="col" className="px-4 py-3">Status</th><th scope="col" className="px-4 py-3">Featured</th><th scope="col" className="px-4 py-3">Created</th><th scope="col" className="px-4 py-3">Updated</th><th scope="col" className="px-4 py-3">Actions</th>
            </tr></thead>
            <tbody className="divide-y divide-border">
              {optimisticProjects.map((project) => {
                return <tr key={project.id} className="hover:bg-muted/20">
                <td className="px-4 py-3"><input type="checkbox" aria-label={`Select ${project.title}`} checked={selected.includes(project.id)} onChange={() => toggleSelection(project.id)} /></td>
                <th scope="row" className="max-w-[20rem] px-4 py-3 font-medium"><Link href={`/admin/projects/${project.id}`} className="block truncate hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{project.title}</Link><span className="block truncate text-xs font-normal text-muted-foreground">/{project.slug}</span></th>
                <td className="px-4 py-3"><StatusBadge status={project.status} /></td>
                <td className="px-4 py-3"><Button aria-label={`${project.featured ? "Unfeature" : "Feature"} ${project.title}`} title={project.featured ? "Remove featured status" : "Feature project"} size="icon-sm" variant="ghost" disabled={pending} onClick={() => run(() => toggleFeatured(project.id, !project.featured), project.featured ? "Project unfeatured." : "Project featured.", { id: project.id, patch: { featured: !project.featured } })}><Star aria-hidden="true" className={project.featured ? "fill-current text-amber-500" : ""} /></Button></td>
                <td className="px-4 py-3 text-muted-foreground"><time dateTime={project.createdAt}>{new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(project.createdAt))}</time></td>
                <td className="px-4 py-3 text-muted-foreground"><time dateTime={project.updatedAt}>{new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(project.updatedAt))}</time></td>
                <td className="px-4 py-3"><div className="flex items-center gap-1">
                  <Button asChild size="icon-sm" variant="ghost"><Link href={`/admin/projects/${project.id}`} aria-label={`Edit ${project.title}`}><Pencil aria-hidden="true" /></Link></Button>
                  {project.status === "PUBLISHED" ? <Button asChild size="icon-sm" variant="ghost"><Link href={`/admin/projects/${project.id}/preview`} aria-label={`Preview ${project.title}`}><ExternalLink aria-hidden="true" /></Link></Button> : null}
                  {project.status === "DRAFT" ? <Button size="icon-sm" variant="ghost" disabled={pending} aria-label={`Publish ${project.title}`} onClick={() => run(() => publishProject(project.id), "Project published.", { id: project.id, patch: { status: "PUBLISHED" } })}><Check aria-hidden="true" /></Button> : null}
                  {project.status !== "ARCHIVED" ? <Button size="icon-sm" variant="ghost" disabled={pending} aria-label={`Archive ${project.title}`} onClick={() => run(() => archiveProject(project.id), "Project archived.", { id: project.id, patch: { status: "ARCHIVED" } })}><Archive aria-hidden="true" /></Button> : null}
                  <Button size="icon-sm" variant="ghost" disabled={pending} aria-label={`Delete ${project.title}`} onClick={() => { if (window.confirm(`Permanently delete “${project.title}”? This cannot be undone.`)) run(() => deleteProject(project.id), "Project deleted."); }}><Trash2 aria-hidden="true" /></Button>
                </div></td>
              </tr>;
              })}
              {!projects.length ? <tr><td colSpan={7} className="px-6 py-14 text-center"><p className="font-medium">No projects match these filters.</p><p className="mt-1 text-sm text-muted-foreground">Adjust your search or create a new project.</p></td></tr> : null}
            </tbody>
          </table>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm">
          <p className="text-muted-foreground">{total === 0 ? "0 projects" : `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, total)} of ${total} projects`}</p>
          <nav aria-label="Project table pages" className="flex items-center gap-2">
            <Button asChild size="sm" variant="outline" aria-disabled={page <= 1}><Link href={page > 1 ? `/admin/projects?${new URLSearchParams([...query, ["page", String(page - 1)]])}` : "#"} tabIndex={page <= 1 ? -1 : undefined}>Previous</Link></Button>
            <span aria-current="page" className="px-1">Page {page} of {pageCount}</span>
            <Button asChild size="sm" variant="outline" aria-disabled={page >= pageCount}><Link href={page < pageCount ? `/admin/projects?${new URLSearchParams([...query, ["page", String(page + 1)]])}` : "#"} tabIndex={page >= pageCount ? -1 : undefined}>Next</Link></Button>
          </nav>
        </footer>
      </div>
    </div>
  );
}
