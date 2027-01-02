// Location pages. Free of imports so scripts/prerender.mjs can load this file.

export type LocationRichText = (string | { href: string; label: string })[];

export type LocationParagraph = string | LocationRichText;

export interface LocationItem {
  lead: string;
  href?: string;
  text: string | LocationRichText;
}

export interface LocationFaq {
  question: string;
  answer: string | LocationRichText;
}

export interface LocationSection {
  heading: string;
  paragraphs?: LocationParagraph[];
  items?: LocationItem[];
  ordered?: boolean;
  closing?: LocationParagraph[];
  /** Rich paragraph rendered after the section body, used for inline links. */
  after?: LocationRichText;
  subsections?: { heading: string; description: string }[];
  faqs?: LocationFaq[];
}

export interface LocationPageContent {
  path: string;
  title: string;
  description: string;
  h1: string;
  crumb: string;
  eyebrow: string;
  intro: string[];
  topRef: string;
  bottomRef: string;
  sections: LocationSection[];
  areaServed: { "@type": string; name: string }[];
  /** Parent location used in the visible breadcrumb and BreadcrumbList. */
  parent?: { path: string; crumb: string };
  serviceName?: string;
  serviceType?: string;
  /** One booking-block disclosure that Black Collar runs the first call. */
  partnerNote?: boolean;
}

export const LOCATIONS: LocationPageContent[] = [
  {
    path: "/web-design-long-island",
    title: "Long Island Web Design, Shopify & Custom Software | Throne Technology",
    description:
      "Web design, Shopify development, booking software, integrations and AI automation for Long Island businesses across Nassau and Suffolk counties. Founded 2018.",
    h1: "Long Island web design and custom software built for local businesses",
    crumb: "Long Island Web Design",
    eyebrow: "Long Island · Nassau & Suffolk Counties",
    intro: [
      "Long Island businesses compete for customers who search on their phone, compare options in seconds and expect to book, call or order without friction. A dated website, a broken mobile layout or a slow inquiry process quietly hands those customers to the next business on the list.",
      "Throne Technology has built websites, Shopify stores, booking systems, business app integrations and AI workflow automation since 2018. We work directly with business owners across Nassau County and Suffolk County to build fast, reliable sites and custom tools that fit how your operation actually runs.",
    ],
    topRef: "location-long-island-top",
    bottomRef: "location-long-island",
    areaServed: [
      { "@type": "AdministrativeArea", name: "Long Island" },
      { "@type": "AdministrativeArea", name: "Nassau County" },
      { "@type": "AdministrativeArea", name: "Suffolk County" },
    ],
    sections: [
      {
        heading: "What we build for Long Island businesses",
        items: [
          {
            lead: "Small business websites & redesigns",
            href: "/services/websites",
            text: "Mobile-first sites for local service businesses, event venues, halls, salons and offices—built to load fast, explain your offer clearly and turn visitors into calls or bookings.",
          },
          {
            lead: "Booking systems & custom software",
            href: "/services/booking-custom-software",
            text: "Online scheduling, venue date-request flows, client portals and internal dashboards that replace spreadsheets and phone tag.",
          },
          {
            lead: "Shopify development",
            href: "/services/shopify-development",
            text: "Custom Liquid storefronts, theme speed fixes, metafields and private Shopify apps for Long Island retail and apparel brands.",
          },
          {
            lead: "Business app integrations",
            href: "/services/business-app-integrations",
            text: "Connecting your website forms, booking calendar, CRM, payments and email so customer details flow automatically instead of being retyped.",
          },
          {
            lead: "AI consulting & automation",
            href: "/services/ai-consulting-automation",
            text: "Practical AI workflow automation—starting with an AI audit (our AI Workflow Map)—to handle repetitive inquiry sorting, document extraction and follow-up drafts with human review.",
          },
          {
            lead: "Digital marketing with Black Collar",
            href: "/services/marketing",
            text: "Campaigns, social media and landing pages planned alongside your website so traffic lands on a page built to convert.",
          },
        ],
      },
      {
        heading: "Serving Nassau County and Suffolk County",
        paragraphs: [
          "We work with businesses across Long Island without forcing you to deal with an account-manager layer or offshore handoffs. Our service area spans both counties, including businesses in:",
        ],
        items: [
          {
            lead: "Nassau County:",
            text: "Garden City, Hempstead, Mineola, Great Neck, Massapequa, Rockville Centre, Hicksville, Syosset, Long Beach and surrounding communities.",
          },
          {
            lead: "Suffolk County:",
            text: "Huntington, Babylon, Smithtown, Hauppauge, Melville, Patchogue, Bay Shore, Riverhead, Islip and surrounding communities.",
          },
        ],
        closing: [
          "(We work remotely by video call and email with all Long Island clients, with clear written scopes and staging previews you can review on your own schedule.)",
        ],
      },
      {
        heading: "How we work and what you own",
        paragraphs: [
          "Too many Long Island business owners come to us stuck on a site controlled by an old agency—unable to access their domain, hosting or code. Every Throne Technology project is built on clear ownership from day one:",
        ],
        ordered: true,
        items: [
          {
            lead: "Free 15-minute discovery call:",
            text: "We talk through your current website or workflow, what is slowing you down and what a practical first phase looks like.",
          },
          {
            lead: "Written scope and timeline:",
            text: "You see the exact pages, features and milestones before any build starts.",
          },
          {
            lead: "Staging review:",
            text: "You review the working site or app on phone and desktop and request refinements before launch.",
          },
          {
            lead: "Full ownership at launch:",
            text: "Your domain, hosting, Shopify account, code repository and business email remain in your name.",
          },
          {
            lead: "Post-launch support:",
            text: "After launch, we can keep your site updated, fast and backed up, or hand it cleanly to your team.",
          },
        ],
      },
      {
        heading: "Long Island and regional work",
        paragraphs: [
          [
            "Our published portfolio includes Shopify storefronts such as ",
            { href: "/projects/intuition-516", label: "Intuition 516" },
            " (a Long Island clothing brand built with Shopify Liquid, HTML, CSS and JavaScript), as well as full-stack React and Ruby on Rails web applications and SaaS tools.",
          ],
        ],
        after: [
          "Explore our ",
          { href: "/projects", label: "Projects" },
          " page to see recent builds. For city work, see ",
          { href: "/web-design-nyc", label: "web design in New York City" },
          ".",
        ],
      },
      {
        heading: "Specialized services for Long Island businesses",
        paragraphs: [
          [
            "Long Island retailers and clothing brands that need storefront work can review our ",
            { href: "/shopify-developer-long-island", label: "Shopify developer on Long Island" },
            " page for catalog, pickup and shipping considerations.",
          ],
        ],
      },
      {
        heading: "What drives the cost of a Long Island website or software build",
        paragraphs: [
          "We quote each project after understanding your goals rather than forcing every business into a rigid tier. Cost and timeline depend on:",
        ],
        items: [
          {
            lead: "Number of unique page layouts:",
            text: "A focused 5-page service site is a different build from a multi-service site with custom landing pages and interactive tools.",
          },
          {
            lead: "Booking or e-commerce complexity:",
            text: "Simple inquiry forms vs. custom availability rules, deposits, Shopify catalogs or private apps.",
          },
          {
            lead: "Integrations and data migration:",
            text: "Connecting a CRM, payment processor or email tool, or migrating an existing site cleanly with redirects so you keep search rankings.",
          },
          {
            lead: "Content and media readiness:",
            text: "Whether your copy, photos and service descriptions are ready or need structure and editing.",
          },
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "Do you only build websites, or can you also connect our booking and CRM tools?",
            answer:
              "We handle both. Many Long Island clients hire us for a website redesign and also connect their inquiry forms, calendar, CRM, payments and email so leads do not slip through the cracks.",
          },
          {
            question: "Can you redesign our current website without losing our Google rankings?",
            answer:
              "Yes. Before launching a redesign, we map existing URLs, set up 301 redirects for any changed paths, preserve or improve page titles and headings, and verify indexing in Google Search Console.",
          },
          {
            question: "How long does a Long Island business website take to build?",
            answer:
              "Timelines depend on scope and how quickly content and feedback come together. Focused business websites typically move faster than custom software or multi-system integrations; we give you a clear schedule in your written scope before starting.",
          },
          {
            question: "Will we own our domain, hosting and website code?",
            answer:
              "Yes, 100%. Everything is set up under accounts you control so you are never locked into a proprietary platform.",
          },
          {
            question: "How do we get started?",
            answer: [
              "Book a free 15-minute call on our ",
              { href: "/appointments", label: "Appointments" },
              " page, call ",
              { href: "tel:+13476593024", label: "347-659-3024" },
              " (Mon–Fri, 1:30–6:30 PM ET), or email ",
              { href: "mailto:admin@thronetechnology.com", label: "admin@thronetechnology.com" },
              ". The first call is run with our partner Black Collar so we can look at your website, software and marketing together.",
            ],
          },
        ],
      },
    ],
  },
  {
    path: "/web-design-nyc",
    title: "NYC Web Design, Shopify & Custom Software | Throne Technology",
    description:
      "Website design, Shopify development, booking software, integrations and AI automation for New York City businesses across Manhattan, Brooklyn, Queens, the Bronx and Staten Island.",
    h1: "New York City web design, Shopify and custom software built to convert",
    crumb: "New York City Web Design",
    eyebrow: "New York City · All Five Boroughs",
    intro: [
      "In New York City, customers check your website on the subway or between meetings and decide in seconds whether you look credible and easy to work with. Slow pages, cluttered navigation or a clunky booking process cost you inquiries before anyone ever picks up the phone.",
      "Throne Technology builds websites, custom web applications, booking systems, Shopify storefronts, business app integrations and AI workflow automation for New York City businesses. Founded in 2018, we combine clean front-end design with real back-end engineering so your site looks sharp and connects directly to the tools your team runs on.",
    ],
    topRef: "location-nyc-top",
    bottomRef: "location-nyc",
    areaServed: [
      { "@type": "City", name: "New York City" },
      { "@type": "AdministrativeArea", name: "Manhattan" },
      { "@type": "AdministrativeArea", name: "Brooklyn" },
      { "@type": "AdministrativeArea", name: "Queens" },
      { "@type": "AdministrativeArea", name: "The Bronx" },
      { "@type": "AdministrativeArea", name: "Staten Island" },
    ],
    sections: [
      {
        heading: "Services for New York City businesses",
        items: [
          {
            lead: "Website design & redesigns",
            href: "/services/websites",
            text: "Fast, mobile-first business websites and campaign landing pages engineered for search visibility, accessibility and clear next steps.",
          },
          {
            lead: "Custom software & booking systems",
            href: "/services/booking-custom-software",
            text: "Online booking flows, date-request forms for venues and studios, customer portals and internal web apps built with React, TypeScript and Ruby on Rails.",
          },
          {
            lead: "Shopify development",
            href: "/services/shopify-development",
            text: "Custom Liquid themes, storefront speed optimization, metafields and private Shopify apps for NYC retail and apparel brands.",
          },
          {
            lead: "Business app integrations",
            href: "/services/business-app-integrations",
            text: "Webhooks and API integrations connecting your site, CRM, payments, email and spreadsheets so nothing gets retyped.",
          },
          {
            lead: "AI consulting & automation",
            href: "/services/ai-consulting-automation",
            text: "Fixed-scope AI Workflow Maps and practical automation for repetitive inbox, document and record-keeping work, always with human review on customer-facing output.",
          },
          {
            lead: "Marketing with Black Collar",
            href: "/services/marketing",
            text: "Coordinated campaigns, social content and landing pages run with our partner Black Collar.",
          },
        ],
      },
      {
        heading: "Working with businesses across all five boroughs",
        paragraphs: [
          "Every borough has a different mix of businesses and customers. We build practical websites and software tailored to how NYC operators actually win and serve clients:",
        ],
        subsections: [
          {
            heading: "Manhattan",
            description:
              "Professional services, studios, hospitality concepts and growing teams that need a credible digital presence, fast landing pages, clean CRM integrations or custom internal web apps without enterprise agency bloat.",
          },
          {
            heading: "Brooklyn",
            description:
              "Independent retail and Shopify brands, creative studios, salons, event spaces and neighborhood service businesses that need mobile-first storefronts, direct booking flows and sites that stand out without slowing down on mobile data.",
          },
          {
            heading: "Queens",
            description:
              "Local service companies, community organizations, venues and multi-location operators across Queens. Our published NYC work includes the full-stack React, TypeScript and Ruby on Rails web application built for the Queens Avengers youth football organization.",
          },
          {
            heading: "The Bronx",
            description:
              "Service businesses, local contractors, hospitality venues and growing storefronts looking for a straightforward website redesign, spam-free inquiry forms, online scheduling and reliable post-launch support.",
          },
          {
            heading: "Staten Island",
            description:
              "Local businesses, salons, event halls and trades that rely on phone calls, local search visibility and clear online booking rather than complicated funnels.",
          },
        ],
        closing: [
          "(We also build for NYC apparel and e-commerce brands such as Fruits Of My Labor / FOML NYC, a custom Shopify storefront built with Liquid, HTML, CSS and JavaScript.)",
        ],
      },
      {
        heading: "How a project runs and what you own",
        ordered: true,
        items: [
          {
            lead: "Free 15-minute call:",
            text: "Talk through what you want your website, store or software to accomplish.",
          },
          {
            lead: "Clear written scope:",
            text: "Pages, features, integrations and milestones agreed up front—no vague retainers.",
          },
          {
            lead: "Build and review:",
            text: "Track progress on a live staging link and test on your own phone and computer.",
          },
          {
            lead: "Launch with full ownership:",
            text: "Your domain, hosting, repository, Shopify store and cloud accounts stay under your business's control.",
          },
        ],
      },
      {
        heading: "Specialized services for New York City businesses",
        paragraphs: [
          [
            "Apparel and retail brands that sell mostly on phones can start with our ",
            { href: "/shopify-developer-nyc", label: "Shopify developer in New York City" },
            " page.",
          ],
          [
            "Studios, venues and offices whose calendars do not fit a stock tool can review ",
            { href: "/custom-booking-software-nyc", label: "custom booking software in New York City" },
            ".",
          ],
          [
            "Teams deciding where automation is useful can read about an ",
            { href: "/ai-automation-consultant-nyc", label: "AI automation consultant in New York City" },
            ", starting with the AI Workflow Map.",
          ],
        ],
        after: [
          "We also serve businesses on ",
          { href: "/web-design-long-island", label: "Long Island" },
          ", across Nassau and Suffolk counties.",
        ],
      },
      {
        heading: "What drives the cost of a New York City web design or software project",
        paragraphs: [
          "We scope every build individually rather than using cookie-cutter packages. The main cost drivers are:",
        ],
        items: [
          {
            lead: "Scope of design and pages:",
            text: "A focused service website vs. a large multi-service site, e-commerce catalog or custom web application.",
          },
          {
            lead: "Custom functionality:",
            text: "Online booking logic, client portals, private Shopify apps or custom React/Rails dashboards.",
          },
          {
            lead: "Integrations:",
            text: "Connecting forms, calendars, CRMs, payment systems, email platforms or AI workflows.",
          },
          {
            lead: "Migration and technical SEO:",
            text: "Redirect mapping, speed optimization and clean metadata when replacing an older site.",
          },
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "Do you build custom web apps as well as marketing websites?",
            answer:
              "Yes. Beyond marketing websites and Shopify stores, we build full-stack web applications and internal tools with React, TypeScript and Ruby on Rails.",
          },
          {
            question: "Can you work with our existing brand, copy or developer?",
            answer:
              "Yes. We can build from your existing brand assets, refresh a dated site without losing search equity, or document our code cleanly so an in-house developer can work alongside us.",
          },
          {
            question: "How does the Black Collar partnership work on the first call?",
            answer:
              "Our partner Black Collar runs the free 15-minute discovery call so we can look at your website, software, AI automation and marketing together. Throne Technology handles the technical scoping and engineering.",
          },
          {
            question: "Do you offer ongoing website maintenance after launch?",
            answer:
              "Yes. We handle updates, speed checks, backups and ongoing improvements after launch, or we can hand the site over cleanly to your team.",
          },
          {
            question: "How do we get in touch without booking a call first?",
            answer: [
              "Email ",
              { href: "mailto:admin@thronetechnology.com", label: "admin@thronetechnology.com" },
              " or call ",
              { href: "tel:+13476593024", label: "347-659-3024" },
              " (Mon–Fri, 1:30–6:30 PM ET), or book directly on our ",
              { href: "/appointments", label: "Appointments" },
              " page.",
            ],
          },
        ],
      },
    ],
  },
];
