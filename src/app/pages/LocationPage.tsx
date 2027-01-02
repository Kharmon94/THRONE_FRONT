import { Fragment, useEffect } from "react";
import { CalendarDays } from "lucide-react";
import {
  PublicPageShell,
  pageBody,
  pageCard,
  pageH2,
} from "../components/PublicPageParts";
import type { LocationFaq, LocationPageContent, LocationParagraph, LocationRichText } from "../../config/locations";

const h3Style = { fontSize: "1.35rem", color: "var(--brand-offwhite)", lineHeight: 1.25 } as const;

function RichInline({ parts }: { parts: LocationRichText }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <a key={i} href={part.href} className="underline" style={{ color: "var(--brand-gold-lt)", overflowWrap: "anywhere" }}>
            {part.label}
          </a>
        ),
      )}
    </>
  );
}

function RichParagraph({ parts }: { parts: LocationRichText }) {
  return (
    <p className="mt-4" style={pageBody}>
      <RichInline parts={parts} />
    </p>
  );
}

function Paragraph({ value }: { value: LocationParagraph }) {
  if (typeof value === "string") return <p className="mt-4" style={pageBody}>{value}</p>;
  return <RichParagraph parts={value} />;
}

function FaqCards({ faqs }: { faqs: LocationFaq[] }) {
  return (
    <div className="mt-6 grid gap-4">
      {faqs.map((faq) => (
        <div key={faq.question} className="p-5 sm:p-6 rounded-2xl" style={pageCard}>
          <h3 className="font-display" style={h3Style}>{faq.question}</h3>
          {typeof faq.answer === "string" ? (
            <p className="mt-3" style={pageBody}>{faq.answer}</p>
          ) : (
            <p className="mt-3" style={pageBody}>
              <RichInline parts={faq.answer} />
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export function LocationPage({ page }: { page: LocationPageContent }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page.path]);

  return (
    <PublicPageShell>
      <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", color: "var(--brand-muted)" }}>
        <a href="/" className="brand-nav-link">Home</a> <span aria-hidden="true">/</span>{" "}
        {page.parent ? (
          <>
            <a href={page.parent.path} className="brand-nav-link">{page.parent.crumb}</a>{" "}
            <span aria-hidden="true">/</span>{" "}
          </>
        ) : null}
        <span aria-current="page">{page.crumb}</span>
      </nav>
      <p className="mt-6" style={{ color: "var(--brand-gold)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>
        {page.eyebrow}
      </p>
      <h1 className="font-display mt-3" style={{ fontSize: "clamp(2.1rem, 5vw, 3.4rem)", lineHeight: 1.1 }}>
        {page.h1}
      </h1>
      {page.intro.map((p) => (
        <p key={p} className="mt-5" style={{ ...pageBody, fontSize: "1.05rem" }}>{p}</p>
      ))}
      <div className="mt-7">
        <a href={"/appointments?ref=" + encodeURIComponent(page.topRef)} className="brand-btn">
          <CalendarDays size={16} aria-hidden="true" /> Book a free 15-minute call
        </a>
      </div>

      {page.sections.map((section) => {
        const List = section.ordered ? "ol" : "ul";
        return (
          <Fragment key={section.heading}>
            <section className="mt-12">
              <h2 className="font-display" style={pageH2}>{section.heading}</h2>
              {section.paragraphs?.map((p, i) => <Paragraph key={i} value={p} />)}
              {section.items && (
                <List className={(section.ordered ? "list-decimal" : "list-disc") + " mt-4 pl-6 space-y-2"} style={pageBody}>
                  {section.items.map((item) => (
                    <li key={item.lead}>
                      {item.href ? (
                        <a href={item.href} className="underline" style={{ color: "var(--brand-gold-lt)", fontWeight: 600 }}>{item.lead}</a>
                      ) : (
                        <strong style={{ color: "var(--brand-offwhite)", fontWeight: 600 }}>{item.lead}</strong>
                      )}{" "}
                      {typeof item.text === "string" ? item.text : <RichInline parts={item.text} />}
                    </li>
                  ))}
                </List>
              )}
              {section.closing?.map((p, i) => <Paragraph key={i} value={p} />)}
              {section.subsections && (
                <div className="mt-6 grid gap-4">
                  {section.subsections.map((sub) => (
                    <div key={sub.heading} className="p-5 sm:p-6 rounded-2xl" style={pageCard}>
                      <h3 className="font-display" style={h3Style}>{sub.heading}</h3>
                      <p className="mt-3" style={pageBody}>{sub.description}</p>
                    </div>
                  ))}
                </div>
              )}
              {section.faqs && <FaqCards faqs={section.faqs} />}
            </section>
            {section.after && <RichParagraph parts={section.after} />}
          </Fragment>
        );
      })}

      <section aria-labelledby="location-booking-title" className="mt-14 p-6 sm:p-8 rounded-2xl" style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.22)" }}>
        <h2 id="location-booking-title" className="font-display" style={pageH2}>Book a free 15-minute call</h2>
        {page.partnerNote && (
          <p className="mt-4" style={pageBody}>The free 15-minute call is run by our partner Black Collar.</p>
        )}
        <div className="mt-5">
          <a href={"/appointments?ref=" + encodeURIComponent(page.bottomRef)} className="brand-btn">
            <CalendarDays size={16} aria-hidden="true" /> Book a free 15-minute call
          </a>
        </div>
      </section>
    </PublicPageShell>
  );
}
