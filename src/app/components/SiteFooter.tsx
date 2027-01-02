import { ThroneIcon } from "./ThroneIcon";
import {
  BLOG_URL,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_HOURS,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  SERVICE_AREA_LABEL,
  bookingHref,
} from "../../config/site";
import { SERVICES, SERVICES_INDEX_PATH, servicePath } from "../../config/services";
import { CALCULATOR_PATH } from "../../config/publicPages";
import { AREA_NAV_LINKS, SERVICE_LOCATION_FOOTER_LINKS } from "../../config/serviceLocations";

const heading = {
  color: "var(--brand-gold)",
  fontSize: "0.72rem",
  fontWeight: 600,
  letterSpacing: "0.16em",
  textTransform: "uppercase" as const,
};

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="mt-16 px-4"
      style={{ background: "var(--brand-navy)", borderTop: "1px solid rgba(212,175,55,0.18)" }}
    >
      <div className="max-w-6xl mx-auto py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <ThroneIcon size={48} />
          <p className="mt-4" style={{ color: "var(--brand-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
            Throne Technology builds websites, booking and custom software, Shopify stores, business app integrations, and AI consulting and automation for businesses across New York City and Long Island. Founded in 2018.
          </p>
          <ul className="mt-4 space-y-2" style={{ color: "var(--brand-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
            <li>
              <a className="brand-nav-link" href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
            </li>
            <li>
              <a className="brand-nav-link" href={CONTACT_EMAIL_HREF}>{CONTACT_EMAIL}</a>
            </li>
            <li>{CONTACT_HOURS}</li>
            <li>{SERVICE_AREA_LABEL}</li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 style={heading}>Throne Technology</h2>
          <ul className="mt-4 space-y-2">
            <li><a className="brand-nav-link" href={SERVICES_INDEX_PATH}>Services</a></li>
            <li><a className="brand-nav-link" href="/projects">Projects</a></li>
            <li><a className="brand-nav-link" href="/about">About</a></li>
            <li><a className="brand-nav-link" href={bookingHref("footer")}>Schedule a Conversation</a></li>
          </ul>
        </nav>
        <nav aria-label="Service pages">
          <h2 style={heading}>What we do</h2>
          <ul className="mt-4 space-y-2">
            {SERVICES.map((s) => (
              <li key={s.slug}><a className="brand-nav-link" href={servicePath(s.slug)}>{s.navLabel}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 style={heading}>Resources</h2>
          <ul className="mt-4 space-y-2">
            <li><a className="brand-nav-link" href={CALCULATOR_PATH}>Shopify app cost calculator</a></li>
            <li>
              <a className="brand-nav-link" href={BLOG_URL} target="_blank" rel="noopener">
                Throne Technology blog
              </a>
            </li>
          </ul>
        </div>
        <nav aria-label="Service areas">
          <h2 style={heading}>Service areas</h2>
          <ul className="mt-4 space-y-2">
            {AREA_NAV_LINKS.map((item) => (
              <li key={item.href}><a className="brand-nav-link" href={item.href}>{item.label}</a></li>
            ))}
            {SERVICE_LOCATION_FOOTER_LINKS.map((item) => (
              <li key={item.href}><a className="brand-nav-link" href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <div
        className="max-w-6xl mx-auto py-6 text-sm"
        style={{ color: "rgba(243,243,245,0.6)", borderTop: "1px solid rgba(243,243,245,0.08)" }}
      >
        © {year} Throne Technology. All rights reserved.{" "}
        <a href="/privacy" className="underline" style={{ color: "inherit" }}>
          Privacy
        </a>
      </div>
    </footer>
  );
}
