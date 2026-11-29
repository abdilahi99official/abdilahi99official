import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GitBranch, Image as ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layouts/container";
import { Heading } from "@/components/shared/typography/Heading";
import { Text } from "@/components/shared/typography/Text";
import type { ProjectCardProject, ProjectCaseStudy, PublicProject } from "@/features/projects/types/public-project";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { getProjectImageSource } from "@/features/projects/utils/image";
import { getExternalProjectUrl } from "@/features/projects/utils/url";

type ProjectDetailProps = {
  project: PublicProject;
  relatedProjects: ProjectCardProject[];
  caseStudy?: ProjectCaseStudy;
};

function SectionHeading({ id, children }: { id: string; children: string }) {
  return <Heading as="h2" size="h3" id={id} className="scroll-mt-24">{children}</Heading>;
}

function ExternalProjectLink({ href, children, icon }: { href: string; children: string; icon: "github" | "external" }) {
  const Icon = icon === "github" ? GitBranch : ArrowUpRight;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-10 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon aria-hidden="true" className="size-4" />
      {children}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** Data-driven case study. Editorial sections are omitted until content is supplied. */
export function ProjectDetail({ project, relatedProjects, caseStudy = {} }: ProjectDetailProps) {
  const date = new Date(project.createdAt);
  const coverImage = getProjectImageSource(project.coverImage);
  const githubUrl = getExternalProjectUrl(project.githubUrl);
  const liveUrl = getExternalProjectUrl(project.liveUrl);
  return (
    <main className="flex-1 pb-20">
      <Container>
        <div className="py-8">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to projects
          </Link>
        </div>

        <header className="grid gap-10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)] lg:items-center lg:pb-16">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              {project.featured ? <Badge variant="success">Featured project</Badge> : null}
              <time dateTime={date.toISOString()} className="text-sm text-muted-foreground">
                Published {new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(date)}
              </time>
            </div>
            <Heading as="h1" size="display">{project.title}</Heading>
            <Text size="lg" tone="muted">{project.shortDescription}</Text>
            <div className="flex flex-wrap gap-3">
              {githubUrl ? <ExternalProjectLink href={githubUrl} icon="github">View source</ExternalProjectLink> : null}
              {liveUrl ? <ExternalProjectLink href={liveUrl} icon="external">Live demo</ExternalProjectLink> : null}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted">
            {coverImage ? (
              <Image src={coverImage.src} alt={`Cover image for ${project.title}`} fill sizes="(max-width: 1024px) 100vw, 45vw" unoptimized={coverImage.unoptimized} priority className="object-cover" />
            ) : (
              <div className="flex size-full items-center justify-center text-muted-foreground" aria-hidden="true">
                <ImageIcon className="size-10" />
              </div>
            )}
          </div>
        </header>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
          <div className="min-w-0 space-y-12">
            <section aria-labelledby="overview-heading" id="overview" className="scroll-mt-24 space-y-4">
              <SectionHeading id="overview-heading">Overview</SectionHeading>
              <Text className="max-w-3xl whitespace-pre-line">{project.description}</Text>
            </section>

            {caseStudy.problem ? <section id="problem" className="scroll-mt-24 space-y-4"><SectionHeading id="problem-heading">Problem</SectionHeading><Text className="max-w-3xl whitespace-pre-line">{caseStudy.problem}</Text></section> : null}
            {caseStudy.solution ? <section id="solution" className="scroll-mt-24 space-y-4"><SectionHeading id="solution-heading">Solution</SectionHeading><Text className="max-w-3xl whitespace-pre-line">{caseStudy.solution}</Text></section> : null}
            {caseStudy.architecture ? <section id="architecture" className="scroll-mt-24 space-y-4"><SectionHeading id="architecture-heading">Architecture</SectionHeading><Text className="max-w-3xl whitespace-pre-line">{caseStudy.architecture}</Text></section> : null}

            <section id="technology-stack" className="scroll-mt-24 space-y-4">
              <SectionHeading id="technology-heading">Technology stack</SectionHeading>
              <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
                {project.technologies.map((technology) => <li key={technology}><Badge variant="secondary">{technology}</Badge></li>)}
              </ul>
            </section>

            <section id="gallery" className="scroll-mt-24 space-y-4">
              <SectionHeading id="gallery-heading">Gallery</SectionHeading>
              {caseStudy.gallery?.length ? (
                <ul className="grid gap-4 sm:grid-cols-2">
                  {caseStudy.gallery.map((image) => {
                    const source = getProjectImageSource(image.src);
                    return source ? (
                      <li key={image.src} className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
                        <Image src={source.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, 50vw" unoptimized={source.unoptimized} className="object-cover" />
                      </li>
                    ) : null;
                  })}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">No gallery images have been added to this project.</p>
              )}
            </section>

            {caseStudy.lessonsLearned ? <section id="lessons-learned" className="scroll-mt-24 space-y-4"><SectionHeading id="lessons-heading">Lessons learned</SectionHeading><Text className="max-w-3xl whitespace-pre-line">{caseStudy.lessonsLearned}</Text></section> : null}

            {!githubUrl && !liveUrl ? null : (
              <section id="links" className="scroll-mt-24 space-y-4">
                <SectionHeading id="links-heading">Project links</SectionHeading>
                <div className="flex flex-wrap gap-3">
                  {githubUrl ? <ExternalProjectLink href={githubUrl} icon="github">GitHub repository</ExternalProjectLink> : null}
                  {liveUrl ? <ExternalProjectLink href={liveUrl} icon="external">Live demo</ExternalProjectLink> : null}
                </div>
              </section>
            )}
          </div>

          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-8 border-l border-border pl-5">
              <p className="mb-3 text-sm font-semibold">On this page</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a className="hover:text-foreground" href="#overview">Overview</a></li>
                {caseStudy.problem ? <li><a className="hover:text-foreground" href="#problem">Problem</a></li> : null}
                {caseStudy.solution ? <li><a className="hover:text-foreground" href="#solution">Solution</a></li> : null}
                {caseStudy.architecture ? <li><a className="hover:text-foreground" href="#architecture">Architecture</a></li> : null}
                <li><a className="hover:text-foreground" href="#technology-stack">Technology stack</a></li>
                <li><a className="hover:text-foreground" href="#gallery">Gallery</a></li>
                {caseStudy.lessonsLearned ? <li><a className="hover:text-foreground" href="#lessons-learned">Lessons learned</a></li> : null}
                {githubUrl || liveUrl ? <li><a className="hover:text-foreground" href="#links">Links</a></li> : null}
              </ul>
            </nav>
          </aside>
        </div>

        {relatedProjects.length ? (
          <section aria-labelledby="related-projects-heading" className="mt-20 border-t border-border pt-12">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Keep exploring</p>
                <Heading as="h2" size="h3" id="related-projects-heading">Related projects</Heading>
              </div>
              <Link href="/projects" className="text-sm font-medium text-primary hover:underline">All projects</Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {relatedProjects.map((related) => <ProjectCard key={related.id} project={related} />)}
            </div>
          </section>
        ) : null}
      </Container>
    </main>
  );
}

