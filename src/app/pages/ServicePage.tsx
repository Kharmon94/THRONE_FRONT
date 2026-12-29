import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Background } from "../components/Background";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { BookingButton, BookingPartnerNote } from "../components/BookingCta";
import {
  BLOG_ORIGIN,
  SERVICES,
  SERVICES_INDEX,
  SERVICES_INDEX_PATH,
  servicePath,
  type ServicePageContent,
} from "../../config/services";
import { SITE_URL } from "../../config/site";
import { CALCULATOR_PATH } from "../../config/publicPages";

// /services and /services/<slug>. The same content is written into static HTML
// at build time by scripts/prerender.mjs (for search engines and no-JS visits);
// React replaces that markup with this interactive version.

function setMeta(path: string, title: string, description: string) {
  document.title = title;
  const set = (selector: string, attr: string, value: string) => {
    const el = document.head.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };
  set('meta[name="description"]', "content", description);
  set('link[rel="canonical"]', "href", SITE_URL + path);
  set('meta[property="og:title"]', "content", title);
  set('meta[property="og:description"]', "content", description);
  set('meta[property="og:url"]', "content", SITE_URL + path);
}

const h2Style = { fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "var(--brand-offwhite)", lineHeight: 1.2 } as const;
const bodyStyle = { color: "var(--brand-muted)", lineHeight: 1.75, fontSize: "1rem" } as const;

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ fontFamily: "var(--font-ui)", color: "var(--brand-offwhite)" }}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Background />
      <div className="relative z-10">
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}

function BookingBlock({ refTag }: { refTag: string }) {
  return (
    <section aria-labelledby="service-booking-title" className="mt-14 p-6 sm:p-8 rounded-2xl" style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.22)" }}>
      <h2 id="service-booking-title" className="font-display" style={h2Style}>
        Talk it through on a free call
      </h2>
      <div className="mt-5">
        <BookingButton refTag={refTag} />
      </div>
      <BookingPartnerNote />
    </section>
  );
}

function OtherServices({ current }: { current?: string }) {
  const others = SERVICES.filter((s) => s.slug !== current);
  return (
    <nav aria-labelledby="other-services-title" className="mt-14">
      <h2 id="other-services-title" className="font-display" style={h2Style}>
        Other services
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {others.map((s) => (
          <li key={s.slug}>
            <a href={servicePath(s.slug)} className="brand-nav-link flex items-center gap-2" style={{ opacity: 1 }}>
              {s.navLabel} <ArrowRight size={14} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ServicePage({ service }: { service: ServicePageContent }) {
  const path = servicePath(service.slug);
  useEffect(() => {
    setMeta(path, service.title, service.description);
    window.scrollTo(0, 0);
  }, [path, service]);

  return (
    <PageShell>
      <article className="px-4 pt-12 pb-8 md:pt-16">
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", color: "var(--brand-muted)" }}>
            <a href="/" className="brand-nav-link">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href={SERVICES_INDEX_PATH} className="brand-nav-link">Services</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">{service.navLabel}</span>
          </nav>
          <p className="mt-6" style={{ color: "var(--brand-gold)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>
            {service.eyebrow}
          </p>
          <h1 className="font-display mt-3" style={{ fontSize: "clamp(2.1rem, 5vw, 3.4rem)", lineHeight: 1.1 }}>
            {service.h1}
          </h1>
          {service.intro.map((p, i) => (
            <p key={i} className="mt-5" style={{ ...bodyStyle, fontSize: "1.05rem" }}>{p}</p>
          ))}
          <div className="mt-7">
            <BookingButton refTag={"service-" + service.slug + "-top"} />
          </div>

          {service.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="font-display" style={h2Style}>{section.heading}</h2>
              {section.paragraphs?.map((p, i) => (
                <p key={i} className="mt-4" style={bodyStyle}>{p}</p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc pl-6 space-y-2" style={bodyStyle}>
                  {section.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </section>
          ))}

          {(service.slug === "business-app-integrations" || service.slug === "booking-custom-software") && (
            <p className="mt-8" style={bodyStyle}>
              Comparing subscriptions with a custom build?{" "}
              <a href={CALCULATOR_PATH} className="underline" style={{ color: "var(--brand-gold-lt)" }}>
                Use the Shopify app cost calculator
              </a>.
            </p>
          )}

          {service.articles.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display" style={h2Style}>From the blog</h2>
              <ul className="mt-4 space-y-2">
                {service.articles.map((a) => (
                  <li key={a.path}>
                    <a href={BLOG_ORIGIN + a.path} className="underline" style={{ color: "var(--brand-gold-lt)", lineHeight: 1.6 }}>
                      {a.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <BookingBlock refTag={"service-" + service.slug} />
          <OtherServices current={service.slug} />
        </div>
      </article>
    </PageShell>
  );
}

export function ServicesIndexPage() {
  useEffect(() => {
    setMeta(SERVICES_INDEX_PATH, SERVICES_INDEX.title, SERVICES_INDEX.description);
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageShell>
      <div className="px-4 pt-12 pb-8 md:pt-16">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", color: "var(--brand-muted)" }}>
            <a href="/" className="brand-nav-link">Home</a> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">Services</span>
          </nav>
          <h1 className="font-display mt-6" style={{ fontSize: "clamp(2.1rem, 5vw, 3.4rem)", lineHeight: 1.1 }}>
            {SERVICES_INDEX.h1}
          </h1>
          <p className="mt-5 max-w-3xl" style={{ ...bodyStyle, fontSize: "1.05rem" }}>{SERVICES_INDEX.intro}</p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.slug} className="p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.18)" }}>
                <h2 className="font-display" style={h2Style}>
                  <a href={servicePath(s.slug)}>{s.navLabel}</a>
                </h2>
                <p className="mt-3" style={bodyStyle}>{SERVICES_INDEX.summaries[s.slug]}</p>
                <a href={servicePath(s.slug)} className="mt-4 inline-flex items-center gap-2" style={{ color: "var(--brand-gold-lt)", fontWeight: 600, fontSize: "0.9rem" }}>
                  Learn more <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="max-w-3xl">
            <BookingBlock refTag="services-index" />
          </div>
        </div>
      </div>
    </PageShell>
  );
}

