import { useEffect } from "react";
import { CalendarDays } from "lucide-react";
import {
  PublicPageShell,
  pageBody,
  pageH2,
  pageLink,
} from "../components/PublicPageParts";
import { projectPath, type CatalogProject } from "../../config/projects";
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "../../config/site";

export function ProjectDetailPage({ project }: { project: CatalogProject }) {
  const path = projectPath(project.slug);

  useEffect(() => {
    document.title = project.pageTitle || project.title;
    window.scrollTo(0, 0);
  }, [path, project]);

  return (
    <PublicPageShell>
      <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", color: "var(--brand-muted)" }}>
        <a href="/" className="brand-nav-link">Home</a> <span aria-hidden="true">/</span>{" "}
        <a href="/projects" className="brand-nav-link">Projects</a> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">{project.title}</span>
      </nav>
      {project.eyebrow && (
        <p className="mt-6" style={{ color: "var(--brand-gold)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>
          {project.eyebrow}
        </p>
      )}
      <h1 className="font-display mt-3" style={{ fontSize: "clamp(2.1rem, 5vw, 3.4rem)", lineHeight: 1.1 }}>
        {project.title}
      </h1>
      <p className="mt-5" style={{ ...pageBody, fontSize: "1.05rem" }}>{project.summary}</p>
      <img
        src={project.image}
        alt={project.title}
        width={800}
        height={450}
        className="mt-8 w-full h-auto rounded-2xl"
      />
      {project.stack.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies and skills">
          {project.stack.map((tag) => (
            <li
              key={tag}
              className="px-3 py-1 rounded-full text-sm"
              style={{ color: "var(--brand-offwhite)", border: "1px solid rgba(243,243,245,0.2)" }}
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-6">
        <a href={project.live} target="_blank" rel="noopener" className="brand-btn">
          Visit live site
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>

      {project.overview && project.overview.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display" style={pageH2}>Overview</h2>
          {project.overview.map((paragraph) => (
            <p key={paragraph} className="mt-4" style={pageBody}>{paragraph}</p>
          ))}
        </section>
      )}

      {project.built && project.built.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display" style={pageH2}>What we built</h2>
          <ul className="mt-4 list-disc pl-6 space-y-2" style={pageBody}>
            {project.built.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      {project.storefront && project.storefront.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display" style={pageH2}>{project.currentSiteHeading || "The storefront today"}</h2>
          <p className="mt-4" style={pageBody}>{project.currentSiteIntro || "The current public store:"}</p>
          <ul className="mt-4 list-disc pl-6 space-y-2" style={pageBody}>
            {project.storefront.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      {project.related && project.related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display" style={pageH2}>Related services</h2>
          <ul className="mt-4 space-y-2">
            {project.related.map((link) => (
              <li key={link.href}>
                <a href={link.href} style={pageLink}>{link.label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        aria-labelledby="project-booking-title"
        className="mt-14 p-6 sm:p-8 rounded-2xl"
        style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.22)" }}
      >
        <h2 id="project-booking-title" className="font-display" style={pageH2}>
          Talk it through on a free call
        </h2>
        <p className="mt-4" style={pageBody}>
          Call{" "}
          <a href={CONTACT_PHONE_HREF} className="underline" style={{ color: "var(--brand-gold-lt)", whiteSpace: "nowrap" }}>
            {CONTACT_PHONE}
          </a>{" "}
          or email{" "}
          <a href={CONTACT_EMAIL_HREF} className="underline" style={{ color: "var(--brand-gold-lt)" }}>
            {CONTACT_EMAIL}
          </a>
          . The free 15-minute call is run by our partner Black Collar.
        </p>
        <div className="mt-5">
          <a href={"/appointments?ref=project-" + encodeURIComponent(project.slug)} className="brand-btn">
            <CalendarDays size={16} aria-hidden="true" className="shrink-0" /> Book a free 15-minute call
          </a>
        </div>
      </section>
    </PublicPageShell>
  );
}
