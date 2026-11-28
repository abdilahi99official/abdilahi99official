import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/features/projects/components/ProjectDetail";
import {
  getPublishedProjectBySlug,
  getRelatedPublishedProjects,
} from "@/features/projects/services/project.service";
import { projectSlugSchema } from "@/features/projects/schemas/project.schema";
import type { PublicProject } from "@/features/projects/types/public-project";
import { siteConfig } from "@/config/site";

const findPublicProject = cache(async (slug: string) => {
  const parsedSlug = projectSlugSchema.safeParse(slug);
  if (!parsedSlug.success) return null;
  return getPublishedProjectBySlug(parsedSlug.data);
});

function toPublicProject(project: NonNullable<Awaited<ReturnType<typeof findPublicProject>>>): PublicProject {
  return { ...project, createdAt: project.createdAt.toISOString() };
}

function canonicalUrl(path: string): string {
  return siteConfig.url ? new URL(path, siteConfig.url).toString() : path;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await findPublicProject(slug);

  if (!project) {
    return { title: "Project not found", robots: { index: false, follow: false } };
  }

  const path = `/projects/${project.slug}`;
  const canonical = canonicalUrl(path);
  const image = project.coverImage ? [{ url: project.coverImage, alt: `${project.title} project cover` }] : undefined;
  const description = project.shortDescription;

  return {
    title: `${project.title} | ${siteConfig.name}`,
    description,
    keywords: ["software project", "portfolio", ...project.technologies],
    alternates: { canonical },
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description,
      type: "article",
      url: canonical,
      publishedTime: project.createdAt.toISOString(),
      images: image,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: `${project.title} | ${siteConfig.name}`,
      description,
      images: project.coverImage ? [project.coverImage] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await findPublicProject(slug);
  if (!project) notFound();

  const related = await getRelatedPublishedProjects(project.id, project.technologies);
  const detailData = toPublicProject(project);
  const relatedData = related.map(toPublicProject);
  const canonical = canonicalUrl(`/projects/${project.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.shortDescription,
    keywords: project.technologies,
    codeRepository: project.githubUrl ?? undefined,
    url: project.liveUrl ?? canonical,
    image: project.coverImage ?? undefined,
    dateCreated: project.createdAt.toISOString(),
    dateModified: project.updatedAt.toISOString(),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProjectDetail project={detailData} relatedProjects={relatedData} />
    </>
  );
}
