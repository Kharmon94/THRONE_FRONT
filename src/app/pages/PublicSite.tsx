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

export function PublicSite() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/appointments") return <AppointmentsPage />;
  if (path === "/projects") return <ProjectsPage />;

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
          <Contact />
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
