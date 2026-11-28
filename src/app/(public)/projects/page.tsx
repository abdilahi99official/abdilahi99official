import { Suspense } from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/layouts/page-shell";
import { Section } from "@/components/layouts/section";
import { Heading } from "@/components/shared/typography/Heading";
import { Text } from "@/components/shared/typography/Text";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { getPublishedProjects } from "@/features/projects/services/project.service";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { ProjectFilters } from "@/features/projects/components/ProjectFilters";
import type { PublicProject } from "@/features/projects/types/public-project";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = {
  title: "Projects | Developer OS",
  description: "Selected software projects, technical case studies, and experiments.",
  keywords: ["software projects", "portfolio", "case studies"],
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Developer OS",
    description: "Selected software projects, technical case studies, and experiments.",
    type: "website",
    url: "/projects",
  },
  twitter: {
    card: "summary",
    title: "Projects | Developer OS",
    description: "Selected software projects, technical case studies, and experiments.",
  },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function firstParam(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

function toPublicProject(project: Awaited<ReturnType<typeof getPublishedProjects>>[number]): PublicProject {
  return { ...project, createdAt: project.createdAt.toISOString() };
}

async function ProjectResults({ searchParams }: { searchParams: SearchParams }) {
  const [params, dbProjects] = await Promise.all([searchParams, getPublishedProjects()]);
  const query = firstParam(params.q).trim().toLocaleLowerCase();
  const technology = firstParam(params.technology);
  const requestedSort = firstParam(params.sort);
  const sort = requestedSort === "oldest" || requestedSort === "featured" ? requestedSort : "newest";

  const projects = dbProjects.map(toPublicProject);
  const technologies = [...new Set(projects.flatMap((project) => project.technologies))]
    .sort((a, b) => a.localeCompare(b));
  const filtered = projects.filter((project) => {
    const matchesQuery = !query || [project.title, project.shortDescription, project.description, ...project.technologies]
      .some((field) => field.toLocaleLowerCase().includes(query));
    const matchesTechnology = !technology || project.technologies.includes(technology);
    return matchesQuery && matchesTechnology;
  });

  filtered.sort((a, b) => {
    const newestFirst = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sort === "oldest") return -newestFirst;
    if (sort === "featured" && a.featured !== b.featured) return Number(b.featured) - Number(a.featured);
    return newestFirst;
  });

  const featured = filtered.filter((project) => project.featured);

  return (
    <div className="space-y-12">
      <ProjectFilters
        key={`${firstParam(params.q)}:${technology}:${sort}`}
        technologies={technologies}
        initialQuery={firstParam(params.q)}
        initialTechnology={technology}
        initialSort={sort}
        resultCount={filtered.length}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title={projects.length === 0 ? "Projects are on the way" : "No matching projects"}
          description={projects.length === 0
            ? "Published projects will appear here once they are available."
            : "Try a different search or clear the technology filter."}
        />
      ) : (
        <>
          {featured.length ? (
            <section aria-labelledby="featured-projects-heading" className="space-y-5">
              <div className="space-y-2">
                <p className="text-sm font-medium text-primary">Selected work</p>
                <Heading as="h2" size="h3" id="featured-projects-heading">Featured projects</Heading>
              </div>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {featured.map((project) => <ProjectCard key={project.id} project={project} />)}
              </div>
            </section>
          ) : null}
          <section aria-labelledby="all-projects-heading" className="space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Browse the archive</p>
              <Heading as="h2" size="h3" id="all-projects-heading">All projects</Heading>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <PageShell>
      <Section spacing="lg" className="space-y-10">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-primary">Work</p>
          <Heading as="h1" size="display">Projects</Heading>
          <Text size="lg" tone="muted">A selection of software work, the decisions behind it, and what I learned along the way.</Text>
        </header>
        <Suspense fallback={<div className="flex min-h-64 items-center justify-center"><LoadingSpinner size="lg" label="Loading projects" /></div>}>
          <ProjectResults searchParams={searchParams} />
        </Suspense>
      </Section>
    </PageShell>
  );
}
