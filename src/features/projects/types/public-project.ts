/** Serializable project fields passed from server routes to presentation components. */
export type PublicProject = {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  featured: boolean;
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  coverImage: string | null;
  createdAt: string;
};

export type ProjectGalleryItem = {
  src: string;
  alt: string;
};

/** Optional editorial content until case-study fields are modeled in the CMS. */
export type ProjectCaseStudy = {
  problem?: string;
  solution?: string;
  architecture?: string;
  lessonsLearned?: string;
  gallery?: ProjectGalleryItem[];
};
