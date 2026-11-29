import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getProjectById } from "@/features/projects/services/project.service";
import { getExternalProjectUrl } from "@/features/projects/utils/url";
import { connection } from "next/server";

function PreviewSection({ title, body }: { title: string; body: string | null }) {
  if (!body?.trim()) return null;
  return <section className="space-y-2"><h2 className="text-xl font-semibold">{title}</h2><p className="whitespace-pre-line leading-7 text-muted-foreground">{body}</p></section>;
}

export default async function ProjectPreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connection();

  const project = await getProjectById(id);
  if (!project) notFound();
  const githubUrl = getExternalProjectUrl(project.githubUrl);
  const liveUrl = getExternalProjectUrl(project.liveUrl);
  return <div className="mx-auto max-w-4xl space-y-8">
    <div className="flex flex-wrap items-center justify-between gap-3"><Button asChild variant="ghost"><Link href={`/admin/projects/${project.id}`}><ArrowLeft aria-hidden="true" /> Back to editor</Link></Button><div className="flex items-center gap-2"><Badge variant={project.status === "PUBLISHED" ? "success" : "secondary"}>{project.status.toLowerCase()} preview</Badge><Button asChild variant="outline"><Link href={`/projects/${project.slug}`} target="_blank" rel="noopener noreferrer">Open public page <ExternalLink aria-hidden="true" /></Link></Button></div></div>
    <article className="space-y-8 rounded-2xl border border-border bg-card p-6 sm:p-10">
      <header className="space-y-4 border-b border-border pb-8"><p className="text-sm text-muted-foreground">Project preview</p><h1 className="text-4xl font-semibold tracking-tight">{project.title || "Untitled project"}</h1><p className="text-lg text-muted-foreground">{project.shortDescription}</p>{project.featured ? <Badge variant="success">Featured</Badge> : null}</header>
      <PreviewSection title="Overview" body={project.description} /><PreviewSection title="Problem" body={project.problem} /><PreviewSection title="Solution" body={project.solution} /><PreviewSection title="Architecture" body={project.architecture} />
      {project.technologies.length ? <section className="space-y-2"><h2 className="text-xl font-semibold">Technology stack</h2><ul className="flex flex-wrap gap-2">{project.technologies.map((tech) => <li key={tech}><Badge variant="secondary">{tech}</Badge></li>)}</ul></section> : null}
      <PreviewSection title="Lessons learned" body={project.lessonsLearned} />
      {project.coverImage ? <section className="space-y-2"><h2 className="text-xl font-semibold">Cover image</h2><p className="break-all text-sm text-muted-foreground">{project.coverImage}</p></section> : null}
      {project.gallery.length ? <section className="space-y-2"><h2 className="text-xl font-semibold">Gallery</h2><ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">{project.gallery.map((image) => <li className="break-all" key={image}>{image}</li>)}</ul></section> : null}
      {githubUrl || liveUrl ? <section className="flex flex-wrap gap-3 border-t border-border pt-6">{githubUrl ? <a className="text-sm text-primary underline" href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a> : null}{liveUrl ? <a className="text-sm text-primary underline" href={liveUrl} target="_blank" rel="noopener noreferrer">Live demo</a> : null}</section> : null}
    </article>
  </div>;
}
