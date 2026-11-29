import { notFound } from "next/navigation";
import { PageHeading } from "@/components/admin/PageHeading";
import { ProjectEditor } from "@/features/projects/components/admin/ProjectEditor";
import { getProjectById } from "@/features/projects/services/project.service";
import { connection } from "next/server";

export default async function EditProjectPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  await connection();

  const project = await getProjectById(id);
  if (!project) notFound();
  return <><PageHeading title="Edit project" description="Changes to a published project update the public portfolio." />
    <ProjectEditor created={query.created === "1"} project={{ id: project.id, status: project.status, featured: project.featured, title: project.title, slug: project.slug,
      shortDescription: project.shortDescription, description: project.description, architecture: project.architecture ?? "", problem: project.problem ?? "",
      solution: project.solution ?? "", lessonsLearned: project.lessonsLearned ?? "", technologies: project.technologies, githubUrl: project.githubUrl ?? "",
      liveUrl: project.liveUrl ?? "", coverImage: project.coverImage ?? "", gallery: project.gallery, seoTitle: project.seoTitle ?? "",
      seoDescription: project.seoDescription ?? "", ogImage: project.ogImage ?? "", canonicalUrl: project.canonicalUrl ?? "" }} />
  </>;
}
