import { Fragment, useEffect } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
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
  type ServiceFinalCta,
  type ServicePageContent,
  type ServiceFaq,
  type ServiceRichText,
} from "../../config/services";
import { INTERNAL_BOOKING_PATH, SITE_URL } from "../../config/site";
import { AreasWeServe } from "../components/PublicPageParts";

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
const h3Style = { fontSize: "1.35rem", color: "var(--brand-offwhite)", lineHeight: 1.25 } as const;
const cardStyle = { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.18)" } as const;

function RichParts({ parts }: { parts: ServiceRichText }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <a key={i} href={part.href} className="underline" style={{ color: "var(--brand-gold-lt)", overflowWrap: "anywhere", whiteSpace: part.href.startsWith("tel:") ? "nowrap" : undefined }}>
            {part.label}
          </a>
        ),
      )}
    </>
  );
}

function RichText({ parts }: { parts: ServiceRichText }) {
  return (
    <p className="mt-4" style={bodyStyle}>
      <RichParts parts={parts} />
    </p>
  );
}

function CopyParagraph({ value }: { value: string | ServiceRichText }) {
  if (typeof value === "string") return <p className="mt-4" style={bodyStyle}>{value}</p>;
  return <RichText parts={value} />;
}

function InfoCards({ cards, twoColumns }: { cards: { heading: string; text: string }[]; twoColumns?: boolean }) {
  return (
    <div className={twoColumns ? "mt-6 grid gap-4 sm:grid-cols-2" : "mt-6 grid gap-4"}>
      {cards.map((card) => (
        <div key={card.heading} className="p-5 sm:p-6 rounded-2xl" style={cardStyle}>
          <h3 className="font-display" style={h3Style}>{card.heading}</h3>
          <p className="mt-3" style={bodyStyle}>{card.text}</p>
        </div>
      ))}
    </div>
  );
}

function FaqCards({ faqs }: { faqs: ServiceFaq[] }) {
  return (
    <div className="mt-6 grid gap-4">
      {faqs.map((faq) => (
        <div key={faq.question} className="p-5 sm:p-6 rounded-2xl" style={cardStyle}>
          <h3 className="font-display" style={h3Style}>{faq.question}</h3>
          {typeof faq.answer === "string" ? (
            <p className="mt-3" style={bodyStyle}>{faq.answer}</p>
          ) : (
            <p className="mt-3" style={bodyStyle}><RichParts parts={faq.answer} /></p>
          )}
        </div>
      ))}
    </div>
  );
}

/** Booking link that always opens the site's own calendar, matching the prerendered HTML. */
function InternalBookingButton({ refTag, label }: { refTag: string; label: string }) {
  return (
    <a href={INTERNAL_BOOKING_PATH + "?ref=" + encodeURIComponent(refTag)} className="brand-btn">
      <CalendarDays size={16} aria-hidden="true" className="shrink-0" /> {label}
    </a>
  );
}

function CustomBookingBlock({ cta, refTag }: { cta: ServiceFinalCta; refTag: string }) {
  return (
    <section aria-labelledby="service-booking-title" className="mt-14 p-6 sm:p-8 rounded-2xl" style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.22)" }}>
      <h2 id="service-booking-title" className="font-display" style={h2Style}>
        {cta.heading}
      </h2>
      {cta.paragraphs.map((parts, i) => <RichText key={i} parts={parts} />)}
      <div className="mt-5">
        <InternalBookingButton refTag={refTag} label={cta.label} />
      </div>
    </section>
  );
}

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
            {service.finalCta ? (
              <InternalBookingButton refTag={"service-" + service.slug + "-top"} label={service.finalCta.label} />
            ) : (
              <BookingButton refTag={"service-" + service.slug + "-top"} />
            )}
          </div>

          {service.sections.map((section) => {
            const List = section.ordered ? "ol" : "ul";
            return (
              <Fragment key={section.heading}>
                <section className="mt-12">
                  <h2 className="font-display" style={h2Style}>{section.heading}</h2>
                  {section.paragraphs?.map((p, i) => (
                    <CopyParagraph key={i} value={p} />
                  ))}
                  {section.bullets && (
                    <ul className="mt-4 list-disc pl-6 space-y-2" style={bodyStyle}>
                      {section.bullets.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                  )}
                  {section.items && (
                    <List className={(section.ordered ? "list-decimal" : "list-disc") + " mt-4 pl-6 space-y-2"} style={bodyStyle}>
                      {section.items.map((item) => (
                        <li key={item.lead}>
                          <strong style={{ color: "var(--brand-offwhite)", fontWeight: 600 }}>{item.lead}</strong>{" "}
                          {typeof item.text === "string" ? item.text : <RichParts parts={item.text} />}
                        </li>
                      ))}
                    </List>
                  )}
                  {section.closing?.map((p, i) => (
                    <CopyParagraph key={i} value={p} />
                  ))}
                  {section.subsections && (
                    <InfoCards twoColumns cards={section.subsections.map((s) => ({ heading: s.heading, text: s.description }))} />
                  )}
                  {section.faqs && <FaqCards faqs={section.faqs} />}
                  {section.links && (
                    <ul className="mt-4 space-y-2">
                      {section.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} className="underline" style={{ color: "var(--brand-gold-lt)", lineHeight: 1.6 }}>
                            {l.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
                {section.after && <RichText parts={section.after} />}
              </Fragment>
            );
          })}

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

          {service.finalCta ? (
            <>
              <OtherServices current={service.slug} />
              <AreasWeServe pageKey={service.slug} />
              <CustomBookingBlock cta={service.finalCta} refTag={"service-" + service.slug} />
            </>
          ) : (
            <>
              <AreasWeServe pageKey={service.slug} />
              <BookingBlock refTag={"service-" + service.slug} />
              <OtherServices current={service.slug} />
            </>
          )}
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
            <AreasWeServe pageKey="services" />
            <BookingBlock refTag="services-index" />
          </div>
        </div>
      </div>
    </PageShell>
  );
}

