import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useReduceAnimations } from "../../hooks/useReduceAnimations";
import { SERVICES, SERVICES_INDEX, servicePath } from "../../config/services";

// Homepage #services: the four services Throne Technology sells, each linking
// to its own service page. Content comes from src/config/services.ts.
export function Services() {
  const reduce = useReduceAnimations();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="pt-12 pb-6 md:pt-14 md:pb-8 px-4 relative" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(212,175,55,0.04) 0%, transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduce ? 0.3 : 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <span style={{ color: "#D4AF37", fontFamily: "var(--font-ui)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.15em" }}>What we do</span>
          <h2
            className="mt-2"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--brand-offwhite)",
              letterSpacing: "-0.01em",
            }}
          >
            Our Services
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto"
            style={{ color: "var(--brand-muted)", fontFamily: "var(--font-ui)", fontSize: "0.95rem" }}
          >
            Websites, booking and custom software, Shopify development, business app integrations, AI consulting and automation, and marketing with our partner Black Collar.
          </p>
        </motion.div>

        {/* Service pages: crawlable pages for each core service. */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: reduce ? 0.3 : 0.5, delay: reduce ? 0.05 : 0.1 + i * 0.08 }}
            >
              <a
                href={servicePath(s.slug)}
                className="block h-full p-5 rounded-2xl transition-colors"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,175,55,0.2)" }}
              >
                <span className="font-display block" style={{ color: "var(--brand-offwhite)", fontSize: "1.25rem" }}>
                  {s.navLabel}
                </span>
                <span className="block mt-2" style={{ color: "var(--brand-muted)", fontSize: "0.87rem", lineHeight: 1.6 }}>
                  {SERVICES_INDEX.summaries[s.slug]}
                </span>
                <span className="inline-flex items-center gap-1.5 mt-3" style={{ color: "var(--brand-gold-lt)", fontSize: "0.85rem", fontWeight: 600 }}>
                  Learn more <ArrowRight size={13} aria-hidden="true" />
                </span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
