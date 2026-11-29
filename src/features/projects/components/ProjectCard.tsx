import Image from "next/image";
import Link from "next/link";
import { Image as ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Text } from "@/components/shared/typography/Text";
import type { ProjectCardProject } from "@/features/projects/types/public-project";
import { getProjectImageSource } from "@/features/projects/utils/image";

export type ProjectCardProps = {
  project: ProjectCardProject;
};

/** Linked project preview with a single, predictable keyboard focus target. */
export function ProjectCard({ project }: ProjectCardProps) {
  const date = new Date(project.createdAt);
  const coverImage = getProjectImageSource(project.coverImage);

  return (
    <article className="transition-transform duration-200 hover:-translate-y-1 focus-within:-translate-y-1">
    <Card
      variant="interactive"
      className="group overflow-hidden p-0"
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View project: ${project.title}`}
        className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-muted">
          {coverImage ? (
            <Image
              src={coverImage.src}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              unoptimized={coverImage.unoptimized}
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-muted-foreground" aria-hidden="true">
              <ImageIcon className="size-8" />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-4 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-semibold tracking-tight text-foreground group-hover:text-primary">
              {project.title}
            </h3>
            {project.featured ? <Badge variant="success">Featured</Badge> : null}
          </div>
          <Text size="sm" tone="muted" className="line-clamp-3">
            {project.shortDescription}
          </Text>
          <ul aria-label="Technologies" className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((technology) => (
              <li key={technology}><Badge variant="secondary">{technology}</Badge></li>
            ))}
            {project.technologies.length > 5 ? (
              <li><Badge variant="outline">+{project.technologies.length - 5}</Badge></li>
            ) : null}
          </ul>
          <time dateTime={date.toISOString()} className="text-xs text-muted-foreground">
            {new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date)}
          </time>
        </div>
      </Link>
    </Card>
    </article>
  );
}
