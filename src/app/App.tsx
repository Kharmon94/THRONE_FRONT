import { useState, useEffect } from "react";
import { MotionConfig } from "motion/react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ProjectsProvider } from "./context/ProjectsContext";
import { PublicSite } from "./pages/PublicSite";
import { NewsletterPage } from "./pages/NewsletterPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { ServicePage, ServicesIndexPage } from "./pages/ServicePage";
import { SERVICES, SERVICES_INDEX_PATH, servicePath } from "../config/services";
import { captureBookingSource } from "../utils/bookingSource";
import { AdminLogin } from "./components/admin/AdminLogin";
import { AdminShell } from "./components/admin/AdminShell";
import { AdminProjects } from "./components/admin/AdminProjects";
import { AdminAppointments } from "./components/admin/AdminAppointments";
import { RescheduleBooking } from "./components/RescheduleBooking";
import { canViewAdmin } from "../utils/permissions";
import { ShopifyAppCostCalculatorPage } from "./pages/ShopifyAppCostCalculatorPage";
import { CALCULATOR_PATH } from "../config/publicPages";
import { LOCATIONS, type LocationPageContent } from "../config/locations";
import { SERVICE_LOCATIONS } from "../config/serviceLocations";
import { ABOUT_PATH } from "../config/about";
import { LocationPage } from "./pages/LocationPage";
import { AboutPage } from "./pages/AboutPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { detailProjectBySlug, projectPath } from "../config/projects";
import { useRouteMetadata } from "../hooks/useRouteMetadata";

export type Page = "home" | "admin-login" | "admin" | "reschedule";
export type AdminSubPage = "projects" | "appointments";

function parseHash(): { page: Page; rescheduleToken: string | null } {
  const h = window.location.hash?.replace(/^#/, "") || "";
  const rescheduleMatch = h.match(/^book\/reschedule\/([^/]+)$/);
  if (rescheduleMatch) {
    return { page: "reschedule", rescheduleToken: decodeURIComponent(rescheduleMatch[1]) };
  }
  if (h === "admin/login") return { page: "admin-login", rescheduleToken: null };
  if (h === "admin") return { page: "admin", rescheduleToken: null };
  return { page: "home", rescheduleToken: null };
}

function AppContent() {
  const { user, loading } = useAuth();
  const [page, setPage] = useState<Page>(() => parseHash().page);
  const [rescheduleToken, setRescheduleToken] = useState<string | null>(
    () => parseHash().rescheduleToken
  );
  const [adminSubPage, setAdminSubPage] = useState<AdminSubPage>("projects");

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHash();
      setPage(parsed.page);
      setRescheduleToken(parsed.rescheduleToken);
    };
    window.addEventListener("hashchange", syncFromHash);
    syncFromHash();
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const onNavigate = (p: Page, sub?: AdminSubPage) => {
    setPage(p);
    if (sub) setAdminSubPage(sub);
    if (p === "admin") window.location.hash = "#admin";
    else if (p === "admin-login") window.location.hash = "#admin/login";
    else window.location.hash = "";
  };

  const renderPage = () => {
    switch (page) {
      case "reschedule":
        return (
          <RescheduleBooking
            token={rescheduleToken || ""}
            onDone={() => onNavigate("home")}
          />
        );
      case "admin-login":
        return <AdminLogin onNavigate={onNavigate} />;
      case "admin":
        if (!canViewAdmin(user)) return <AdminLogin onNavigate={onNavigate} />;
        return (
          <AdminShell
            onNavigate={onNavigate}
            adminSubPage={adminSubPage}
            setAdminSubPage={setAdminSubPage}
            renderChild={() =>
              adminSubPage === "appointments" ? (
                <AdminAppointments />
              ) : (
                <AdminProjects />
              )
            }
          />
        );
      default:
        return <PublicSite />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#030213" }}>
        <div className="animate-spin h-8 w-8 border-2 border-amber-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return <>{renderPage()}</>;
}

// Dedicated path route (needs the matching rewrite in public/serve.json).
const currentPath = () => window.location.pathname.replace(/\/+$/, "");

export default function App() {
  useRouteMetadata();
  useEffect(() => {
    captureBookingSource();
  }, []);

  const path = currentPath();
  if (path === SERVICES_INDEX_PATH) {
    return (
      <MotionConfig reducedMotion="user">
        <ServicesIndexPage />
      </MotionConfig>
    );
  }
  const service = SERVICES.find((s) => servicePath(s.slug) === path);
  if (service) {
    return (
      <MotionConfig reducedMotion="user">
        <ServicePage service={service} />
      </MotionConfig>
    );
  }
  if (path === CALCULATOR_PATH) {
    return (
      <MotionConfig reducedMotion="user">
        <ShopifyAppCostCalculatorPage />
      </MotionConfig>
    );
  }
  const location = [...LOCATIONS, ...SERVICE_LOCATIONS].find((page) => page.path === path) as LocationPageContent | undefined;
  if (location) {
    return (
      <MotionConfig reducedMotion="user">
        <LocationPage page={location} />
      </MotionConfig>
    );
  }
  if (path === ABOUT_PATH) {
    return (
      <MotionConfig reducedMotion="user">
        <AboutPage />
      </MotionConfig>
    );
  }
  const projectSlug = path.startsWith("/projects/") ? path.slice("/projects/".length) : "";
  const detailProject = projectSlug && !projectSlug.includes("/") ? detailProjectBySlug(projectSlug) : undefined;
  if (detailProject && path === projectPath(detailProject.slug)) {
    return (
      <MotionConfig reducedMotion="user">
        <ProjectDetailPage project={detailProject} />
      </MotionConfig>
    );
  }
  if (path === "/privacy") {
    return <PrivacyPage />;
  }
  if (path === "/newsletter") {
    return (
      <MotionConfig reducedMotion="user">
        <NewsletterPage />
      </MotionConfig>
    );
  }
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <ProjectsProvider>
          <AppContent />
        </ProjectsProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
