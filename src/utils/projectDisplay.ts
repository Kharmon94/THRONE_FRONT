import type { Project } from "../types";
import { isSafeHttpUrl } from "./url";

// Only titles with a file in public/images/projects. Future projects fall back
// to project.image until a local file is added.
const LOCAL_PROJECT_IMAGES: Record<string, string> = {
  links: "/images/projects/links.webp",
  "black collar": "/images/projects/black-collar.webp",
  "fruits of my labor": "/images/projects/fruits-of-my-labor.webp",
  "intuition 516": "/images/projects/intuition-516.webp",
  "queens avengers": "/images/projects/queens-avengers.webp",
  "sour audio": "/images/projects/sour-audio.webp",
};

/** Outbound project URL, or null when the URL is unsafe. */
export function publicProjectUrl(url: unknown): string | null {
  if (!isSafeHttpUrl(url)) return null;
  return url;
}

export function displayProjectTag(tag: string): string {
  return tag === "JaveScript" ? "JavaScript" : tag;
}

export function localProjectImage(title: string): string | null {
  return LOCAL_PROJECT_IMAGES[title.trim().toLowerCase()] ?? null;
}

export function projectImageSrc(project: Pick<Project, "title" | "image">): string | null {
  return localProjectImage(project.title) ?? project.image;
}

/** At most one Featured badge: Queens Avengers, otherwise the first published featured project. */
export function featuredProjectId(projects: Project[]): Project["id"] | null {
  const published = projects.filter((p) => p.status === "published");
  const queens = published.find((p) => p.title === "Queens Avengers");
  if (queens) return queens.id;
  return published.find((p) => p.featured)?.id ?? null;
}
