import { ArrowRight } from "lucide-react";
import { BookingButton, BookingPartnerNote } from "./BookingCta";

// Copy is limited to facts already stated on the site and the approved blog:
// Throne Technology builds websites and custom software and books conversations.
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="px-4 pt-14 pb-6 md:pt-20 md:pb-10">
      <div className="max-w-6xl mx-auto">
        <p style={{ color: "#D4AF37", fontFamily: "var(--font-ui)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>
          New York City & Long Island · Founded 2018
        </p>
        <h1
          id="hero-title"
          className="font-display mt-3 max-w-3xl"
          style={{ color: "var(--brand-offwhite)", fontSize: "clamp(2.25rem, 5.5vw, 4rem)", lineHeight: 1.08 }}
        >
          Websites and custom software,{" "}
          <em style={{ color: "var(--brand-gold)", fontStyle: "italic" }}>built around your business.</em>
        </h1>
        <p
          className="mt-5 max-w-2xl"
          style={{ color: "var(--brand-muted)", fontSize: "1.05rem", lineHeight: 1.7 }}
        >
          Throne Technology builds websites, booking systems, Shopify stores, business app integrations and AI workflow automation for businesses across New York City and Long Island. Tell us what you're trying to accomplish and we'll talk through the options.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <BookingButton refTag="home-hero" label="Schedule a Conversation" />
          <a href="#projects" className="brand-btn-ghost">
            See our work <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <BookingPartnerNote />
      </div>
    </section>
  );
}
