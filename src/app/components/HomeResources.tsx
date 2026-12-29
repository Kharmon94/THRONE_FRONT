import { ArrowRight } from "lucide-react";
import { HOME_EXPLORE } from "../../config/publicPages";
import { pageBody, pageCard } from "./PublicPageParts";

export function HomeResources() {
  return (
    <section aria-labelledby="home-resources-title" className="px-4 pb-10">
      <div className="max-w-6xl mx-auto">
        <h2 id="home-resources-title" className="font-display text-center" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", lineHeight: 1.2 }}>
          Explore more from Throne Technology
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {HOME_EXPLORE.map((item) => (
            <div key={item.href} className="p-5 rounded-2xl flex flex-col" style={pageCard}>
              <h3 className="font-display" style={{ fontSize: "1.25rem" }}>{item.title}</h3>
              <p className="mt-2 flex-1" style={{ ...pageBody, fontSize: "0.95rem" }}>{item.text}</p>
              <a href={item.href} className="mt-4 inline-flex items-center gap-2 self-start" style={{ color: "var(--brand-gold-lt)", fontWeight: 600 }}>
                {item.label} <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
