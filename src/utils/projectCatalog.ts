import type { Project } from "../types";
import { PROJECTS_CATALOG, catalogProjectByKey, type CatalogProject } from "../config/projects";

const UNPUBLISHED_TITLES = new Set(["chart ninja", "h3 rentals", "sea pass pro"]);

export function catalogAsProject(item: CatalogProject): Project {
  return {
    id: item.slug,
    title: item.title,
    description: item.summary,
    image: item.image,
    tags: item.stack,
    category: item.category,
    featured: item.featured,
    live: item.live,
    github: "",
    status: "published",
    color: "#D4AF37",
    client: "",
    year: "",
  };
}

export function catalogProjects(): Project[] {
  return PROJECTS_CATALOG.map(catalogAsProject);
}

/** Catalog first, then any extra published Admin project whose title or slug is not already listed. */
export function mergePublishedProjects(apiProjects: Project[]): Project[] {
  const extras = apiProjects.filter((project) => {
    if (project.status !== "published") return false;
    const title = project.title.trim().toLowerCase();
    if (UNPUBLISHED_TITLES.has(title)) return false;
    return !catalogProjectByKey(project.title) && !catalogProjectByKey(String(project.id));
  });
  return [
    ...catalogProjects(),
    ...extras.map((project) => ({ ...project, featured: false })),
  ];
}

export function catalogDetailFor(project: Pick<Project, "id" | "title">): CatalogProject | undefined {
  return catalogProjectByKey(String(project.id)) ?? catalogProjectByKey(project.title);
}
