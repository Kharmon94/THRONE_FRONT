import { Fragment, useEffect } from "react";
import { CalendarDays } from "lucide-react";
import {
  PublicPageShell,
  pageBody,
  pageH2,
} from "../components/PublicPageParts";
import {
  ABOUT_EYEBROW,
  ABOUT_INTRO,
  ABOUT_META,
  ABOUT_SECTIONS,
  type AboutRichText,
} from "../../config/about";
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_HOURS,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "../../config/site";

function RichParagraph({ parts }: { parts: AboutRichText }) {
  return (
    <p className="mt-4" style={pageBody}>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <a
            key={i}
            href={part.href}
            className="underline"
            style={{ color: "var(--brand-gold-lt)", overflowWrap: "anywhere" }}
            {...(/^https:\/\//i.test(part.href) ? { target: "_blank", rel: "noopener" } : {})}
          >
            {part.label}
          </a>
        ),
      )}
    </p>
  );
}

const CONTACT_ITEMS = [
  { lead: "Book online:", text: "Schedule a free 15-minute call", href: "/appointments?ref=about" },
  { lead: "Email:", text: CONTACT_EMAIL, href: CONTACT_EMAIL_HREF },
  { lead: "Phone:", text: CONTACT_PHONE, href: CONTACT_PHONE_HREF },
  { lead: "Hours:", text: CONTACT_HOURS },
];

export function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PublicPageShell>
      <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", color: "var(--brand-muted)" }}>
        <a href="/" className="brand-nav-link">Home</a> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">{ABOUT_META.crumb}</span>
      </nav>
      <p className="mt-6" style={{ color: "var(--brand-gold)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>
        {ABOUT_EYEBROW}
      </p>
      <h1 className="font-display mt-3" style={{ fontSize: "clamp(2.1rem, 5vw, 3.4rem)", lineHeight: 1.1 }}>
        {ABOUT_META.h1}
      </h1>
      {ABOUT_INTRO.map((p) => (
        <p key={p} className="mt-5" style={{ ...pageBody, fontSize: "1.05rem" }}>{p}</p>
      ))}

      {ABOUT_SECTIONS.map((section) => {
        const List = section.ordered ? "ol" : "ul";
        const items = section.heading === "Contact Throne Technology" ? CONTACT_ITEMS : section.items;
        return (
          <Fragment key={section.heading}>
            <section className="mt-12">
              <h2 className="font-display" style={pageH2}>{section.heading}</h2>
              {section.paragraphs?.map((parts, i) => <RichParagraph key={i} parts={parts} />)}
              {items && (
                <List className={(section.ordered ? "list-decimal" : "list-disc") + " mt-4 pl-6 space-y-2"} style={pageBody}>
                  {items.map((item) => (
                    <li key={item.lead}>
                      <strong style={{ color: "var(--brand-offwhite)", fontWeight: 600 }}>{item.lead}</strong>{" "}
                      {item.href ? (
                        <a href={item.href} className="underline" style={{ color: "var(--brand-gold-lt)" }}>{item.text}</a>
                      ) : (
                        item.text
                      )}
                    </li>
                  ))}
                </List>
              )}
            </section>
            {section.after && <RichParagraph parts={section.after} />}
          </Fragment>
        );
      })}

      <section aria-labelledby="about-booking-title" className="mt-14 p-6 sm:p-8 rounded-2xl" style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.22)" }}>
        <h2 id="about-booking-title" className="font-display" style={pageH2}>Book a free 15-minute call</h2>
        <div className="mt-5">
          <a href="/appointments?ref=about-bottom" className="brand-btn">
            <CalendarDays size={16} aria-hidden="true" /> Book a free 15-minute call
          </a>
        </div>
      </section>
    </PublicPageShell>
  );
}
