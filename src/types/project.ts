export type ProjectCategory =
  | "logo" | "poster" | "social" | "thumbnail" | "experiment" | "insidehost";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  /** Optional sub-filter, used by the thumbnail gallery (gaming, food...) */
  subcategory?: string;
  description: string;
  /** Path inside /public, e.g. "/images/posters/my-poster.jpg" */
  image: string;
  /** CSS aspect-ratio, e.g. "3/4", "16/9", "1/1" */
  aspectRatio: string;
  featured?: boolean;
  alt: string;
}
