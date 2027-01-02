import { useState } from "react";
import { useProjects } from "../context/ProjectsContext";
import { isSafeHttpUrl } from "../../utils/url";
import {
  displayProjectTag,
  featuredProjectId,
  projectImageSrc,
  publicProjectUrl,
} from "../../utils/projectDisplay";
import { catalogDetailFor, mergePublishedProjects } from "../../utils/projectCatalog";
import { projectPath } from "../../config/projects";
import {
  CopySections,
  FinalCallCta,
  PageHeading,
  PublicPageShell,
  pageBody,
  pageCard,
  pageH2,
  pageLink,
} from "../components/PublicPageParts";
import { PROJECTS_AFTER, PROJECTS_INTRO, PROJECTS_META } from "../../config/publicPages";

const ALL = "All";

export function ProjectsPage() {
  const { projects } = useProjects();
  const [active, setActive] = useState(ALL);
  const published = mergePublishedProjects(projects);
  const featuredId = featuredProjectId(published);
  const categories = [ALL, ...Array.from(new Set(published.map((p) => p.category).filter(Boolean)))];
  const visible = active === ALL ? published : published.filter((p) => p.category === active);

  return (
    <PublicPageShell wide>
      <PageHeading meta={PROJECTS_META} intro={PROJECTS_INTRO} />

      <section id="projects" aria-labelledby="published-projects-title" className="mt-12">
        <h2 id="published-projects-title" className="font-display" style={pageH2}>Published projects</h2>
        {categories.length > 1 && (
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                aria-pressed={active === cat}
                onClick={() => setActive(cat)}
                className={active === cat ? "brand-btn" : "brand-btn-ghost"}
                style={{ cursor: "pointer" }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
        <p className="sr-only" role="status">
          {visible.length + (visible.length === 1 ? " project shown." : " projects shown.")}
        </p>
        {visible.length === 0 ? (
          <p className="mt-6" style={pageBody}>
            No published projects are available to display here right now. The sections below describe the types of projects Throne Technology takes on.
          </p>
        ) : (
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {visible.map((p) => {
              const detail = catalogDetailFor(p);
              const liveUrl = publicProjectUrl(p.live);
              const imageSrc = projectImageSrc(p);
              const showFeatured = featuredId !== null && p.id === featuredId;
              return (
              <li key={p.id} className="rounded-2xl overflow-hidden min-w-0" style={pageCard}>
                <article className="h-full">
                  {imageSrc && (
                    <img src={imageSrc} alt={p.title} width={800} height={450} loading="lazy" decoding="async" className="w-full h-52 object-cover" />
                  )}
                  <div className="p-5 sm:p-6">
                    <p style={{ color: "var(--brand-gold)", fontSize: "0.85rem" }}>
                      {[p.category, p.year, showFeatured ? "Featured" : ""].filter(Boolean).join(" · ")}
                    </p>
                    <h3 className="font-display mt-2" style={{ fontSize: "1.6rem", lineHeight: 1.2, overflowWrap: "anywhere" }}>{p.title}</h3>
                    {p.description && <p className="mt-3" style={{ ...pageBody, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{p.description}</p>}
                    {p.tags && p.tags.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies and skills">
                        {p.tags.map((tag, i) => (
                          <li key={displayProjectTag(tag) + "-" + i} className="px-3 py-1 rounded-full text-sm" style={{ color: "var(--brand-offwhite)", border: "1px solid rgba(243,243,245,0.2)" }}>{displayProjectTag(tag)}</li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-5 flex flex-wrap gap-4">
                      {detail?.hasDetailPage && (
                        <a href={projectPath(detail.slug)} style={pageLink}>
                          View project details
                        </a>
                      )}
                      {!detail?.hasDetailPage && liveUrl && (
                        <a href={liveUrl} target="_blank" rel="noopener noreferrer" style={pageLink}>
                          Visit {p.title}<span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                      {isSafeHttpUrl(p.github) && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" style={pageLink}>
                          View source code for {p.title}<span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="max-w-3xl">
        <CopySections sections={PROJECTS_AFTER} />
        <FinalCallCta heading="Discuss a project of your own" />
      </div>
    </PublicPageShell>
  );
}
