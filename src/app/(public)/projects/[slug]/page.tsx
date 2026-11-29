import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/features/projects/components/ProjectDetail";
import {
  getPublishedProjectBySlug,
  getRelatedPublishedProjects,
} from "@/features/projects/services/project.service";
import { projectSlugSchema } from "@/features/projects/schemas/project.schema";
import type { ProjectCardProject, PublicProject } from "@/features/projects/types/public-project";
import { siteConfig } from "@/config/site";
import { getProjectImageSource } from "@/features/projects/utils/image";
import { getExternalProjectUrl } from "@/features/projects/utils/url";

const findPublicProject = cache(async (slug: string) => {
  const parsedSlug = projectSlugSchema.safeParse(slug);
  if (!parsedSlug.success) return null;
  return getPublishedProjectBySlug(parsedSlug.data);
});

function toPublicProject(project: NonNullable<Awaited<ReturnType<typeof findPublicProject>>>): PublicProject {
  return { ...project, createdAt: project.createdAt.toISOString() };
}

function toProjectCardProject(project: Awaited<ReturnType<typeof getRelatedPublishedProjects>>[number]): ProjectCardProject {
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
  const canonical = getExternalProjectUrl(project.canonicalUrl) ?? canonicalUrl(path);
  const socialImage = getProjectImageSource(project.ogImage ?? project.coverImage)?.src;
  const image = socialImage ? [{ url: socialImage, alt: `${project.title} project cover` }] : undefined;
  const description = project.seoDescription ?? project.shortDescription;
  const title = project.seoTitle ?? project.title;
  const socialTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    keywords: ["software project", "portfolio", ...project.technologies],
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description,
      type: "article",
      url: canonical,
      publishedTime: project.createdAt.toISOString(),
      images: image,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await findPublicProject(slug);
  if (!project) notFound();

  const related = await getRelatedPublishedProjects(project.id, project.technologies);
  const detailData = toPublicProject(project);
  const relatedData = related.map(toProjectCardProject);
  const canonical = getExternalProjectUrl(project.canonicalUrl) ?? canonicalUrl(`/projects/${project.slug}`);
  const coverImage = getProjectImageSource(project.ogImage ?? project.coverImage)?.src;
  const structuredImage = coverImage ? new URL(coverImage, siteConfig.url).toString() : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.seoDescription ?? project.shortDescription,
    keywords: project.technologies,
    codeRepository: getExternalProjectUrl(project.githubUrl) ?? undefined,
    url: getExternalProjectUrl(project.liveUrl) ?? canonical,
    image: structuredImage,
    mainEntityOfPage: canonical,
    dateCreated: project.createdAt.toISOString(),
    dateModified: project.updatedAt.toISOString(),
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProjectDetail project={detailData} relatedProjects={relatedData} caseStudy={{
        architecture: project.architecture ?? undefined,
        problem: project.problem ?? undefined,
        solution: project.solution ?? undefined,
        lessonsLearned: project.lessonsLearned ?? undefined,
        gallery: project.gallery.map((src) => ({ src, alt: `${project.title} project image` })),
      }} />
    </>
  );
}
