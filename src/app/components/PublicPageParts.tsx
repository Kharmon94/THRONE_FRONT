import type { CSSProperties, ReactNode } from "react";
import { Background } from "./Background";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { BookingPartnerNote } from "./BookingCta";
import type { CopySection, PageMeta } from "../../config/publicPages";
import { AREAS_WE_SERVE } from "../../config/serviceLocations";

export const pageBody: CSSProperties = { color: "var(--brand-muted)", lineHeight: 1.75, fontSize: "1rem" };
export const pageH2: CSSProperties = { fontSize: "clamp(1.5rem, 3vw, 2rem)", color: "var(--brand-offwhite)", lineHeight: 1.2 };
export const pageLink: CSSProperties = { color: "var(--brand-gold-lt)", textDecoration: "underline", lineHeight: 1.6 };
export const pageCard: CSSProperties = { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.18)" };

export function PublicPageShell({ wide = false, children }: { wide?: boolean; children: ReactNode }) {
  return (
    <div id="top" className="min-h-screen relative overflow-x-hidden" style={{ fontFamily: "var(--font-ui)", color: "var(--brand-offwhite)" }}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Background />
      <div className="relative z-10">
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          <div className="px-4 pt-12 pb-8 md:pt-16">
            <div className={(wide ? "max-w-5xl" : "max-w-3xl") + " mx-auto"}>
              {children}
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

export function PageHeading({ meta, intro }: { meta: PageMeta; intro: string[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", color: "var(--brand-muted)" }}>
        <a href="/" className="brand-nav-link">Home</a> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">{meta.crumb}</span>
      </nav>
      <h1 className="font-display mt-6" style={{ fontSize: "clamp(2.1rem, 5vw, 3.4rem)", lineHeight: 1.1 }}>
        {meta.h1}
      </h1>
      {intro.map((p) => (
        <p key={p} className="mt-5 max-w-3xl" style={{ ...pageBody, fontSize: "1.05rem" }}>{p}</p>
      ))}
    </>
  );
}

export function CopySections({ sections }: { sections: CopySection[] }) {
  return (
    <>
      {sections.map((s) => {
        const List = s.ordered ? "ol" : "ul";
        return (
          <section key={s.heading} className="mt-12">
            <h2 className="font-display" style={pageH2}>{s.heading}</h2>
            {s.paragraphs?.map((p) => <p key={p} className="mt-4" style={pageBody}>{p}</p>)}
            {s.bullets && (
              <List className={(s.ordered ? "list-decimal" : "list-disc") + " mt-4 pl-6 space-y-2"} style={pageBody}>
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </List>
            )}
            {s.links && (
              <ul className="mt-4 space-y-2">
                {s.links.map((l) => {
                  const external = /^https:\/\//i.test(l.href);
                  return (
                    <li key={l.href}>
                      <a href={l.href} style={pageLink} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
                        {l.label}
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </>
  );
}

export function AreasWeServe({ pageKey }: { pageKey: string }) {
  const block = AREAS_WE_SERVE[pageKey];
  if (!block) return null;
  return (
    <section id="areas-we-serve" className="mt-12">
      <h2 className="font-display" style={pageH2}>Areas we serve</h2>
      <p className="mt-4" style={pageBody}>{block.intro}</p>
      <ul className="mt-4 space-y-2">
        {block.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} style={pageLink}>{link.label}</a>
          </li>
        ))}
      </ul>
      {block.groups?.map((group) => (
        <div key={group.heading} className="mt-6">
          <h3 className="font-display" style={{ fontSize: "1.2rem", color: "var(--brand-offwhite)", lineHeight: 1.25 }}>{group.heading}</h3>
          <ul className="mt-3 space-y-2">
            {group.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} style={pageLink}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export function FinalCallCta({ heading = "Talk it through on a free call" }: { heading?: string }) {
  return (
    <section aria-labelledby="final-call-title" className="mt-14 p-6 sm:p-8 rounded-2xl" style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.22)" }}>
      <h2 id="final-call-title" className="font-display" style={pageH2}>{heading}</h2>
      <div className="mt-5">
        <a href="/appointments" className="brand-btn">Book a free 15-minute call</a>
      </div>
      <BookingPartnerNote />
    </section>
  );
}
