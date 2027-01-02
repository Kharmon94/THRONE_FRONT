import { Background } from "../components/Background";
import { Services } from "../components/Services";
import { Projects } from "../components/Projects";
import { Contact } from "../components/Contact";
import { SectionFlowArrow } from "../components/SectionFlowArrow";
import { SiteHeader } from "../components/SiteHeader";
import { Hero } from "../components/Hero";
import { SiteFooter } from "../components/SiteFooter";
import { HomeResources } from "../components/HomeResources";
import { AppointmentsPage } from "./AppointmentsPage";
import { ProjectsPage } from "./ProjectsPage";
import { LocationPage } from "./LocationPage";
import { AboutPage } from "./AboutPage";
import { ProjectDetailPage } from "./ProjectDetailPage";
import { LOCATIONS, type LocationPageContent } from "../../config/locations";
import { SERVICE_LOCATIONS } from "../../config/serviceLocations";
import { ABOUT_PATH } from "../../config/about";
import { detailProjectBySlug } from "../../config/projects";

export function PublicSite() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/appointments") return <AppointmentsPage />;
  if (path === "/projects") return <ProjectsPage />;
  const projectSlug = path.startsWith("/projects/") ? path.slice("/projects/".length) : "";
  const detailProject = projectSlug && !projectSlug.includes("/") ? detailProjectBySlug(projectSlug) : undefined;
  if (detailProject) return <ProjectDetailPage project={detailProject} />;
  const location = [...LOCATIONS, ...SERVICE_LOCATIONS].find((page) => page.path === path) as LocationPageContent | undefined;
  if (location) return <LocationPage page={location} />;
  if (path === ABOUT_PATH) return <AboutPage />;

  return (
    <div
      id="top"
      className="min-h-screen relative overflow-x-hidden"
      style={{ fontFamily: "var(--font-ui)", color: "var(--brand-offwhite)" }}
    >
      <a href="#main" className="skip-link">Skip to content</a>
      <Background />
      <div className="relative z-10">
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Contact showPartnerNote={false} />
          <SectionFlowArrow />
          <Services />
          <SectionFlowArrow />
          <Projects />
          <HomeResources />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
