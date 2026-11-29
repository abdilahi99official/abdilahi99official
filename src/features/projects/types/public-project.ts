/** Small serializable payload for project cards and related-content lists. */
export type ProjectCardProject = {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  featured: boolean;
  technologies: string[];
  coverImage: string | null;
  createdAt: string;
};

/** Full published project payload passed to the detail presentation. */
export type PublicProject = ProjectCardProject & {
  description: string;
  githubUrl: string | null;
  liveUrl: string | null;
};

export type ProjectGalleryItem = {
  src: string;
  alt: string;
};

/** Case study content consumed by the public project detail presentation. */
export type ProjectCaseStudy = {
  problem?: string;
  solution?: string;
  architecture?: string;
  lessonsLearned?: string;
  gallery?: ProjectGalleryItem[];
};
