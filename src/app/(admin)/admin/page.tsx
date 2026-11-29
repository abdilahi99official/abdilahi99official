import Link from "next/link";
import { ArrowRight, FilePlus2, FolderKanban, Layers3, Archive, CircleDashed } from "lucide-react";
import { PageHeading } from "@/components/admin/PageHeading";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getProjectDashboardStats } from "@/features/projects/services/project.service";
import { connection } from "next/server";

const dateFormatter = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

export default async function AdminDashboardPage() {
  await connection();

  const stats = await getProjectDashboardStats();
  const cards = [
    { label: "Total projects", value: stats.total, icon: FolderKanban },
    { label: "Published", value: stats.published, icon: Layers3 },
    { label: "Drafts", value: stats.drafts, icon: CircleDashed },
    { label: "Archived", value: stats.archived, icon: Archive },
  ];
  return (
    <>
      <PageHeading title="Dashboard" description="A clear view of your portfolio content and its current status."
        actions={<Button asChild><Link href="/admin/projects/new"><FilePlus2 aria-hidden="true" /> New project</Link></Button>} />
      <section aria-label="Project totals" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <Card key={label}><CardHeader className="flex-row items-center justify-between space-y-0 pb-2"><h2 className="text-sm font-medium text-muted-foreground">{label}</h2><Icon aria-hidden="true" className="size-4 text-muted-foreground" /></CardHeader><CardContent><p className="text-3xl font-semibold tabular-nums">{value}</p></CardContent></Card>
        ))}
      </section>
      <section aria-labelledby="recent-projects-title" className="mt-8">
        <Card>
          <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
            <div><h2 id="recent-projects-title" className="text-lg font-semibold">Recent projects</h2><p className="text-sm text-muted-foreground">The five most recently updated entries.</p></div>
            <Button asChild variant="outline"><Link href="/admin/projects">Manage projects <ArrowRight aria-hidden="true" /></Link></Button>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            {stats.recent.length ? (
              <ul className="divide-y divide-border">
                {stats.recent.map((project) => <li key={project.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                  <div className="min-w-0"><Link href={`/admin/projects/${project.id}`} className="font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{project.title}</Link><p className="mt-1 text-xs text-muted-foreground">Updated {dateFormatter.format(project.updatedAt)}</p></div>
                  <div className="flex items-center gap-3"><StatusBadge status={project.status} /><Link href={`/admin/projects/${project.id}`} aria-label={`Edit ${project.title}`} className="text-sm text-primary hover:underline">Edit</Link></div>
                </li>)}
              </ul>
            ) : <div className="px-6 pb-6"><p className="text-sm text-muted-foreground">No projects yet. Create one to start building your portfolio.</p></div>}
          </CardContent>
        </Card>
      </section>
      <section aria-labelledby="quick-actions-title" className="mt-8">
        <h2 id="quick-actions-title" className="mb-3 text-lg font-semibold">Quick actions</h2>
        <div className="flex flex-wrap gap-3"><Button asChild variant="outline"><Link href="/admin/projects/new"><FilePlus2 aria-hidden="true" /> Create a project</Link></Button><Button asChild variant="outline"><Link href="/admin/projects">Review all projects</Link></Button></div>
      </section>
    </>
  );
}
