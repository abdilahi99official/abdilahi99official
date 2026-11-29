import type { MetadataRoute } from "next";
import { getPublishedProjectSitemapEntries } from "@/features/projects/services/project.service";
import { getExternalProjectUrl } from "@/features/projects/utils/url";
import { siteConfig } from "@/config/site";

/** Include only canonical public routes and currently published projects. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getPublishedProjectSitemapEntries();
  const projectsUrl = new URL("/projects", siteConfig.url).toString();

  return [
    {
      url: projectsUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projects.flatMap((project) => {
      const url = new URL(`/projects/${project.slug}`, siteConfig.url).toString();
      const customCanonical = getExternalProjectUrl(project.canonicalUrl);

      // A route with a different declared canonical should not appear in this site's sitemap.
      if (customCanonical && customCanonical !== url) return [];

      return [{
        url,
        lastModified: project.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }];
    }),
  ];
}
