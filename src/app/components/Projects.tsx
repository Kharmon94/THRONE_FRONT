import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ChevronUp, ExternalLink } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { useProjects } from "../context/ProjectsContext";
import {
  displayProjectTag,
  featuredProjectId,
  projectImageSrc,
  publicProjectUrl,
} from "../../utils/projectDisplay";
import { catalogDetailFor, mergePublishedProjects } from "../../utils/projectCatalog";
import { projectPath } from "../../config/projects";
import { useReduceAnimations } from "../../hooks/useReduceAnimations";
import { BOOKING_IS_EXTERNAL, bookingHref } from "../../config/site";

const ALL = "All";

export function Projects() {
  const reduce = useReduceAnimations();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { projects } = useProjects();
  const [activeFilter, setActiveFilter] = useState(ALL);

  const published = mergePublishedProjects(projects);
  const featuredId = featuredProjectId(published);
  const categories = [ALL, ...Array.from(new Set(published.map((p) => p.category)))];
  const filtered =
    activeFilter === ALL ? published : published.filter((p) => p.category === activeFilter);

  const scrollToBooking = () => {
    // Once booking moves to an external calendar (VITE_BOOKING_URL), go there instead.
    if (BOOKING_IS_EXTERNAL) {
      window.location.href = bookingHref("home-work");
      return;
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="projects" className="pt-10 md:pt-12 pb-16 md:pb-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduce ? 0.3 : 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <span style={{ color: "#D4AF37", fontFamily: "var(--font-ui)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>Our work</span>
          <h2
            className="mt-2"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--brand-offwhite)",
              letterSpacing: "-0.01em",
            }}
          >
            Client Work
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto"
            style={{ color: "var(--brand-muted)", fontFamily: "var(--font-ui)", fontSize: "0.95rem" }}
          >
            A selection of projects we&apos;re proud to have built for ambitious clients.
          </p>
          <motion.button
            type="button"
            onClick={scrollToBooking}
            className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm"
            style={{
              fontFamily: "var(--font-ui)",
              fontWeight: 600,
              background: "linear-gradient(135deg, #F0D060, #D4AF37)",
              color: "black",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 0 24px rgba(212,175,55,0.3)",
              letterSpacing: "0.02em",
            }}
            whileHover={!reduce ? { scale: 1.02 } : undefined}
            whileTap={!reduce ? { scale: 0.98 } : undefined}
          >
            Schedule A Conversation
          </motion.button>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduce ? 0.3 : 0.5 }}
          className="flex justify-center gap-2 mb-8 md:mb-10 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="px-5 py-2 rounded-xl text-sm transition-all duration-200"
              style={{
                fontFamily: "var(--font-ui)",
                fontWeight: 500,
                background:
                  activeFilter === cat
                    ? "linear-gradient(135deg, rgba(212,175,55,0.5), rgba(184,150,46,0.5))"
                    : "rgba(255,255,255,0.03)",
                border:
                  activeFilter === cat
                    ? "1px solid rgba(212,175,55,0.5)"
                    : "1px solid rgba(255,255,255,0.07)",
                color: activeFilter === cat ? "#030213" : "var(--brand-muted)",
                boxShadow:
                  activeFilter === cat ? "0 0 20px rgba(212,175,55,0.25)" : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20" style={{ color: "var(--brand-muted)", fontFamily: "var(--font-ui)" }}>
            No published projects in this category yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => {
              const detail = catalogDetailFor(project);
              const liveUrl = publicProjectUrl(project.live);
              const cardHref = detail?.hasDetailPage ? projectPath(detail.slug) : liveUrl;
              const hasLink = cardHref !== null;
              const imageSrc = projectImageSrc(project);
              const showFeatured = featuredId !== null && project.id === featuredId;
              const card = (
                <GlassCard
                  tilt
                  glow={`${project.color}18`}
                  className={`overflow-hidden h-full group${hasLink ? " cursor-pointer" : ""}`}
                  style={{ border: `1px solid ${project.color}20` }}
                >
                  {/* Image */}
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={imageSrc ?? "https://placehold.co/400x300/1a1a1a/666?text=No+Image"}
                      alt={project.title}
                      width={800}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ opacity: 0.55 }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "linear-gradient(to bottom, transparent 20%, rgba(6,5,4,0.97))",
                      }}
                    />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {showFeatured && (
                        <span
                          className="px-2.5 py-1 rounded-full text-xs"
                          style={{
                            background: "rgba(212,175,55,0.2)",
                            border: "1px solid rgba(212,175,55,0.4)",
                            color: "#D4AF37",
                            fontFamily: "var(--font-ui)",
                            fontWeight: 500,
                            backdropFilter: reduce ? "blur(6px)" : "blur(10px)",
                          }}
                        >
                          ★ Featured
                        </span>
                      )}
                    </div>

                    {/* Link indicator (card itself is the link) */}
                    {hasLink && !detail?.hasDetailPage && (
                      <div
                        className="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: "rgba(6,5,4,0.8)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          backdropFilter: reduce ? "blur(6px)" : "blur(10px)",
                          color: "rgba(255,255,255,0.7)",
                        }}
                      >
                        <ExternalLink size={13} />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3
                      className="text-white mb-1.5"
                      style={{ fontFamily: "var(--font-ui)", fontWeight: 700, fontSize: "1rem", letterSpacing: "-0.01em" }}
                    >
                      {project.title}
                    </h3>

                    <div
                      className="flex items-center gap-2 mb-3"
                      style={{ color: "var(--brand-muted)", fontSize: "0.75rem", fontFamily: "var(--font-ui)" }}
                    >
                      <span>{project.category}</span>
                      {project.client && project.year ? (
                        <>
                          <span>·</span>
                          <span>{project.year}</span>
                        </>
                      ) : null}
                    </div>

                    <p
                      className="text-sm mb-4 leading-relaxed line-clamp-2"
                      style={{ color: "var(--brand-muted)", fontFamily: "var(--font-ui)" }}
                    >
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={displayProjectTag(tag)}
                          className="px-2 py-0.5 rounded text-xs"
                          style={{
                            background: `${project.color}12`,
                            border: `1px solid ${project.color}25`,
                            color: project.color,
                            fontFamily: "var(--font-ui)",
                          }}
                        >
                          {displayProjectTag(tag)}
                        </span>
                      ))}
                    </div>
                    {detail?.hasDetailPage && (
                      <p className="mt-4 text-sm" style={{ color: "var(--brand-gold-lt)", fontFamily: "var(--font-ui)", fontWeight: 600 }}>
                        View project details
                      </p>
                    )}
                  </div>
                </GlassCard>
              );

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: reduce ? 0.3 : 0.55,
                    delay: reduce ? Math.min(0.1 + i * 0.03, 0.35) : 0.25 + i * 0.1,
                  }}
                  layout
                >
                  {cardHref ? (
                    <a
                      href={cardHref}
                      {...(detail?.hasDetailPage ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                      className="block h-full"
                      aria-label={detail?.hasDetailPage ? `View ${project.title} project details` : `Open ${project.title}`}
                    >
                      {card}
                    </a>
                  ) : (
                    card
                  )}
                </motion.div>
              );
            })}
          </div>
        )}

        <p className="text-center mt-8">
          <a href="/projects" className="underline" style={{ color: "var(--brand-gold-lt)" }}>
            View all Throne Technology projects
          </a>
        </p>

        <div className="flex justify-center mt-10 md:mt-12">
          <motion.button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm"
            style={{
              fontFamily: "var(--font-ui)",
              fontWeight: 600,
              background: "linear-gradient(135deg, #F0D060, #D4AF37)",
              color: "black",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 0 24px rgba(212,175,55,0.3)",
              letterSpacing: "0.02em",
            }}
            whileHover={!reduce ? { scale: 1.02 } : undefined}
            whileTap={!reduce ? { scale: 0.98 } : undefined}
          >
            <ChevronUp size={16} aria-hidden />
            Back to top
          </motion.button>
        </div>
      </div>
    </section>
  );
}
