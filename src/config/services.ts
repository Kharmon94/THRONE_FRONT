// Service pages. This file is the single source for the service page content:
// the React pages (src/app/pages/ServicePage.tsx) render it in the browser, and
// scripts/prerender.mjs writes the same content into static HTML at build time
// so search engines and visitors without JavaScript see it too.
//
// Rules for this copy: no prices, no address, no personal names, no
// testimonials, client results or statistics.

export interface ServiceLink {
  href: string;
  label: string;
}

/** A paragraph that mixes plain text and inline links. */
export type ServiceRichText = (string | ServiceLink)[];

export interface ServiceItem {
  /** Bold lead-in. */
  lead: string;
  /** Plain text, or mixed text and links. */
  text: string | ServiceRichText;
}

export interface ServiceSubsection {
  heading: string;
  description: string;
  /** Overrides used only in the structured data catalog. */
  catalogName?: string;
  catalogDescription?: string;
}

export interface ServiceFaq {
  question: string;
  /** Plain text, or mixed text and links. JSON-LD uses the visible text. */
  answer: string | ServiceRichText;
}

// Fields render in the order they are declared here.
export interface ServiceSection {
  heading: string;
  paragraphs?: (string | ServiceRichText)[];
  bullets?: string[];
  items?: ServiceItem[];
  /** Render `items` as a numbered list. */
  ordered?: boolean;
  /** Paragraphs shown after the list. */
  closing?: (string | ServiceRichText)[];
  subsections?: ServiceSubsection[];
  faqs?: ServiceFaq[];
  links?: ServiceLink[];
  /** Standalone paragraph placed directly after this section. */
  after?: ServiceRichText;
}

export interface ServiceFinalCta {
  heading: string;
  paragraphs: ServiceRichText[];
  /** Label for both booking buttons on the page. */
  label: string;
}

export interface ServiceSchema {
  serviceType: string;
  catalogName: string;
}

export interface ServiceArticle {
  /** Path on https://blog.thronetechnology.com (checked to return 200). */
  path: string;
  title: string;
}

export interface ServicePageContent {
  slug: string;
  /** Short label for navigation. */
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  sections: ServiceSection[];
  articles: ServiceArticle[];
  /** Replaces the generic booking block and is rendered last on the page. */
  finalCta?: ServiceFinalCta;
  schema?: ServiceSchema;
}

export const SERVICES_INDEX_PATH = "/services";
export const BLOG_ORIGIN = "https://blog.thronetechnology.com";

export const SERVICES: ServicePageContent[] = [
  {
    slug: "websites",
    navLabel: "Websites",
    title: "Website Design Company & Redesign Services | Throne Technology",
    description:
      "Small business web design, website redesign services and landing pages for NYC, Long Island and remote businesses. Fast mobile sites you own outright.",
    eyebrow: "Websites · NYC, Long Island & Remote",
    h1: "Websites and redesigns built to turn visitors into bookings and inquiries",
    intro: [
      "Your website is usually the first thing a prospective customer checks before calling, booking or placing an order. If it loads slowly on a phone, buries what you do or makes reaching you feel like a chore, visitors leave for the next option.",
      "Throne Technology is a website design company serving small and mid-size businesses across New York City, Long Island and nationwide. Whether you need a new small business web design, website redesign services for an older site, or focused landing page design services for a campaign, we build fast, clear sites around how your business actually wins customers.",
    ],
    sections: [
      {
        heading: "What we build",
        items: [
          {
            lead: "Small business websites:",
            text: "Clear, mobile-first sites for local service companies, event venues, halls, salons, offices and growing brands—structured so visitors immediately understand what you offer and how to take the next step.",
          },
          {
            lead: "Website redesign services:",
            text: "Rebuilding slow, dated or hard-to-edit sites with cleaner structure, modern mobile layouts, compressed media and 301 redirect mapping so you do not lose existing search traffic.",
          },
          {
            lead: "Landing page design services:",
            text: "Focused single-offer pages for ads, promotions, seasonal bookings or new services, built around one clear action.",
          },
          {
            lead: "Online stores and Shopify sites:",
            text: [
              "E-commerce builds and storefront improvements—see our dedicated ",
              { href: "/services/shopify-development", label: "Shopify development" },
              " page for store-specific work.",
            ],
          },
          {
            lead: "Forms that actually reach you:",
            text: "Contact, quote and booking-request forms protected against spam and wired with proper email authentication (SPF, DKIM and DMARC) so inquiries do not land in junk folders.",
          },
        ],
      },
      {
        heading: "Built for how customers decide",
        items: [
          {
            lead: "Mobile-first speed:",
            text: "Most local and referral visitors open your site on a phone over cellular data. We keep page weight low, self-host fonts, compress images and avoid bloated page builders.",
          },
          {
            lead: "Search-ready structure:",
            text: "Clean page titles, meta descriptions, semantic headings, sitemaps and structured data so search engines can crawl and understand every service you offer.",
          },
          {
            lead: "Accessibility basics:",
            text: "Readable typography, strong color contrast, keyboard navigation and alt text built in from the start.",
          },
          {
            lead: "Clear calls to action:",
            text: "Prominent paths to book a time, call, email or request a quote without cluttering the screen.",
          },
        ],
      },
      {
        heading: "How a website project runs and typical timelines",
        ordered: true,
        items: [
          {
            lead: "Free 15-minute call:",
            text: "We review your current website (if you have one), your customers and what you want the site to accomplish.",
          },
          {
            lead: "Written scope and sitemap:",
            text: "You approve the exact list of pages, features, copy needs and timeline before we write code.",
          },
          {
            lead: "Design and staging build:",
            text: "We build on a private staging link so you can test every page on your own phone and computer and request revisions.",
          },
          {
            lead: "Launch and post-launch checks:",
            text: "We verify forms, mobile layouts, redirects, metadata and Google Search Console indexing at launch.",
          },
        ],
        closing: [
          "Timelines depend on page count, custom features and how quickly copy and photos are ready. A focused service website or landing page moves much faster than a large redesign with custom booking or e-commerce workflows—we lock in a realistic schedule in your written scope before starting.",
        ],
      },
      {
        heading: "What you own",
        paragraphs: [
          "You own your domain name, DNS, hosting account, business email and website code. We set everything up under accounts controlled by your business so you are never locked into an agency or proprietary builder.",
        ],
      },
      {
        heading: "What drives the cost of a website",
        paragraphs: [
          "We quote each project after reviewing your goals rather than forcing every business into one template. Cost is shaped by:",
        ],
        items: [
          {
            lead: "Number of unique page layouts:",
            text: "A 5-page service site vs. a multi-service site with location pages, project showcases and custom landing pages.",
          },
          {
            lead: "Copy and media preparation:",
            text: "Whether your text and photos are ready or need organization and editing.",
          },
          {
            lead: "Integrations and forms:",
            text: "Simple contact forms vs. connected CRM, calendar, payment or newsletter workflows.",
          },
          {
            lead: "Redesign migration work:",
            text: "Mapping legacy URLs, redirects and content cleanup from an older platform.",
          },
          {
            lead: "Ongoing maintenance:",
            text: "Launch-only handoff vs. ongoing updates, backups and improvements after launch.",
          },
        ],
      },
      {
        heading: "Related work",
        paragraphs: [
          [
            "See our ",
            { href: "/projects", label: "Projects" },
            " page for published websites and storefronts, including ",
            { href: "/projects/sour-audio", label: "Sour Audio" },
            " (record label e-commerce site), ",
            { href: "/projects/intuition-516", label: "Intuition 516" },
            " (Shopify clothing storefront) and ",
            { href: "/projects/fruits-of-my-labor", label: "Fruits Of My Labor" },
            " (Shopify storefront for FOML NYC). Looking for regional details? Visit our ",
            { href: "/web-design-nyc", label: "New York City web design" },
            " and ",
            { href: "/web-design-long-island", label: "Long Island web design" },
            " pages.",
          ],
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "Should we use a website builder or a custom website?",
            answer:
              "If you only need a simple brochure page and want to edit everything yourself right away, a builder can be enough. A custom website makes sense when speed, search visibility, custom booking or integrations matter—and when you want full control without fighting rigid templates.",
          },
          {
            question: "Will a website redesign hurt our Google rankings?",
            answer:
              "Not when handled properly. We audit your existing URLs before launch, map 301 redirects for any changed paths, keep or strengthen your page titles and headings, and resubmit your sitemap in Google Search Console.",
          },
          {
            question: "Do we need a full website or just a landing page?",
            answer:
              "If you are testing one campaign or offer, a focused landing page can be the fastest start. If customers search for multiple services or research your credibility before booking, a full multi-page site works better.",
          },
          {
            question: "Who maintains the website after launch?",
            answer:
              "You can manage updates yourself using our handoff notes, or keep Throne Technology on for ongoing maintenance, speed checks, backups and new pages.",
          },
          {
            question: "Do you work with businesses outside New York City and Long Island?",
            answer:
              "Yes. While we serve New York City and Long Island closely, we work remotely with small and mid-size businesses across the United States.",
          },
        ],
      },
    ],
    articles: [
      { path: "/2026/11/website-builder-vs-custom-website.html", title: "Website builder vs custom website: how to decide" },
      { path: "/2026/11/landing-page-vs-full-website.html", title: "Landing page vs full website: which your business actually needs" },
      { path: "/2026/11/website-speed-for-small-businesses.html", title: "Website speed for small businesses: what slows a site down and what to fix first" },
      { path: "/2026/12/website-forms-and-spam.html", title: "Website forms and spam: how to protect contact forms without losing real inquiries" },
      { path: "/2026/11/website-maintenance-after-launch.html", title: "Website maintenance: what a business website needs after launch" },
    ],
    finalCta: {
      heading: "Talk it through on a free call",
      paragraphs: [
        [
          "Call ",
          { href: "tel:+13476593024", label: "347-659-3024" },
          " or email ",
          { href: "mailto:admin@thronetechnology.com", label: "admin@thronetechnology.com" },
          ". The free 15-minute call is run by our partner Black Collar.",
        ],
      ],
      label: "Book a free 15-minute call",
    },
    schema: {
      serviceType: "Website design",
      catalogName: "Website design services",
    },
  },
  {
    slug: "shopify-development",
    navLabel: "Shopify development",
    title: "Shopify Developer & Custom Shopify Development | Throne Technology",
    description:
      "Shopify development company serving NYC, Long Island and remote brands. Custom Liquid themes, private Shopify apps, Shopify Flow automation and integrations.",
    eyebrow: "Shopify development",
    h1: "Shopify development for stores that have outgrown off-the-shelf themes and app stacks",
    intro: [
      "Shopify makes it fast to launch an online store, but growing brands eventually hit the same walls: slow themes weighed down by stacked apps, rigid product pages that do not fit how you sell, and monthly app bills that keep climbing for features you barely use.",
      "Throne Technology is a Shopify development company serving brands across New York City, Long Island and nationwide. Whether you need a Shopify developer for a custom Liquid storefront, a private Shopify app, cleaner product data with metafields and metaobjects, or Shopify Flow and back-office integrations, we build directly in your store and hand over clean code you own.",
    ],
    sections: [
      {
        heading: "What we build on Shopify",
        items: [
          {
            lead: "Custom Shopify storefronts and Liquid themes:",
            text: "Fast, mobile-first storefronts designed around your catalog, brand and checkout flow—without bloated page builders.",
          },
          {
            lead: "Theme upgrades and speed fixes:",
            text: "Cleaning up unused app scripts, optimizing images and templates, and modernizing older themes to Online Store 2.0 sections.",
          },
          {
            lead: "Private and custom Shopify apps:",
            text: "Purpose-built apps for custom pricing, bundles, fulfillment logic, supplier feeds or internal operations when public apps do not fit.",
          },
          {
            lead: "Metafields and metaobjects architecture:",
            text: "Structured product specs, size guides, lookbooks and repeatable content blocks your team can edit in Shopify admin without touching code.",
          },
          {
            lead: "Shopify Flow and business app integrations:",
            text: "Connecting Shopify orders, customers and inventory to your CRM, email marketing, accounting or internal tools so your team stops copying data by hand.",
          },
          {
            lead: "Liquid vs. headless guidance:",
            text: "Straight answers on when a tuned Liquid theme is the right call and when a headless storefront actually makes sense.",
          },
        ],
      },
      {
        heading: "Public Shopify apps vs. a custom app",
        paragraphs: [
          "Most stores start by installing public apps for reviews, upsells, subscriptions, custom fields and fulfillment rules. Over time, overlapping apps slow down page loads, break after theme updates and add up to hundreds of dollars a month in recurring fees.",
          "Sometimes a public app or Shopify Flow is still the simplest answer, and we will tell you when it is. When your store needs behavior that spans multiple tools, or when app subscriptions are costing more than a focused build, a private app gives you exact fit and full control.",
        ],
        after: [
          "Use our ",
          { href: "/tools/shopify-app-cost-calculator", label: "Shopify app cost calculator" },
          " to compare your current monthly app subscriptions against a one-time custom build, or read our guide on ",
          { href: "https://blog.thronetechnology.com/2026/11/shopify-apps-vs-custom-app.html", label: "Shopify apps vs a custom app: signs your store has outgrown its apps" },
          ".",
        ],
      },
      {
        heading: "Related Shopify work",
        paragraphs: [
          "We have built and customized Shopify storefronts for New York City and Long Island clothing and retail brands using Shopify Liquid, HTML, CSS and JavaScript:",
        ],
        items: [
          {
            lead: "Fruits Of My Labor (FOML NYC):",
            text: "Shopify clothing storefront built with Liquid, HTML, CSS and JavaScript.",
          },
          {
            lead: "Intuition 516:",
            text: [
              "Shopify storefront for the Long Island-based ",
              { href: "/projects/intuition-516", label: "Intuition 516" },
              " clothing brand, built with Liquid, HTML, CSS and JavaScript.",
            ],
          },
        ],
        after: [
          "See all published builds on our ",
          { href: "/projects", label: "Projects" },
          " page.",
        ],
      },
      {
        heading: "How a Shopify project runs and what you own",
        ordered: true,
        items: [
          {
            lead: "Free 15-minute call:",
            text: "We look at your store, your current theme and apps, and the bottlenecks holding back sales or operations.",
          },
          {
            lead: "Written scope:",
            text: "You receive a clear breakdown of pages, templates, integrations or app features, plus a realistic timeline before work begins.",
          },
          {
            lead: "Staging build and review:",
            text: "We work in a duplicate theme or development store so your live store stays safe while you test every template and flow on mobile and desktop.",
          },
          {
            lead: "Launch and handoff:",
            text: "Everything lives in your Shopify admin, your domain and your repository. You own the custom code, theme files and accounts—no lock-in.",
          },
        ],
      },
      {
        heading: "What drives the cost of Shopify development",
        paragraphs: [
          "Every Shopify build is quoted after we review your store, because scope varies widely. The main factors that shape timeline and budget are:",
        ],
        items: [
          {
            lead: "Theme customization vs. full custom design:",
            text: "Adapting an Online Store 2.0 theme takes less time than designing and coding every template from scratch.",
          },
          {
            lead: "Catalog complexity:",
            text: "Number of product types, variants, custom metafields, size charts, bundles or B2B rules.",
          },
          {
            lead: "Custom app or integration logic:",
            text: "Connecting external APIs, ERPs, CRMs, fulfillment partners or custom checkout/cart rules.",
          },
          {
            lead: "Data migration and cleanup:",
            text: "Moving products, customers, redirects and URLs from another platform without losing search traffic.",
          },
          {
            lead: "Ongoing care:",
            text: "Whether you only need a launch or want post-launch updates, theme maintenance and new landing pages.",
          },
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "Do you work with Shopify stores in NYC and Long Island, or only locally?",
            answer:
              "We serve businesses across New York City and Long Island—whether you are looking for a Shopify developer on Long Island or a Shopify developer in NYC—and we also work remotely with brands across the United States.",
          },
          {
            question: "Should we build a headless Shopify store or stay on a Liquid theme?",
            answer: [
              "For most small and mid-size brands, a well-built Online Store 2.0 Liquid theme is faster to build, easier for your team to edit and cheaper to maintain than headless. Headless only pays off when you have complex multi-channel or custom front-end requirements. We walk through the trade-offs on our ",
              { href: "https://blog.thronetechnology.com/2026/12/headless-shopify-vs-liquid-theme.html", label: "Headless Shopify vs a Liquid Theme" },
              " guide.",
            ],
          },
          {
            question: "Can you fix a slow Shopify store without rebuilding it from scratch?",
            answer:
              "Yes. Many slow stores only need an app audit, removal of leftover scripts, image compression and template cleanup rather than a full redesign.",
          },
          {
            question: "When should we use Shopify Flow instead of custom code?",
            answer:
              "Start with Shopify Flow for straightforward trigger-and-action rules inside Shopify (like tagging orders, alerting staff or routing VIP customers). Custom code or a private app is better when you need custom UI, complex transformations or reliable syncing with external systems.",
          },
          {
            question: "Will we own our Shopify store, theme code and domain?",
            answer: [
              "Yes. Your Shopify account, domain, theme code and any private app repository stay in your name. You can read our ",
              { href: "https://blog.thronetechnology.com/2026/12/domain-hosting-email-ownership.html", label: "account ownership checklist" },
              " for what every store owner should control.",
            ],
          },
        ],
        links: [
          { href: "/tools/shopify-app-cost-calculator", label: "Shopify app cost calculator" },
          { href: "/services/business-app-integrations", label: "Business app integrations" },
          { href: "/services/websites", label: "Websites" },
          { href: "/projects", label: "Projects" },
        ],
      },
    ],
    articles: [
      { path: "/2026/11/shopify-apps-vs-custom-app.html", title: "Shopify apps vs a custom app: signs your store has outgrown its apps" },
      { path: "/2026/12/shopify-flow-automation-guide.html", title: "Shopify Flow: What to Automate Before Custom Code" },
      { path: "/2026/12/shopify-metafields-vs-metaobjects.html", title: "Shopify Metafields vs Metaobjects: A Plain-English Guide" },
      { path: "/2026/12/headless-shopify-vs-liquid-theme.html", title: "Headless Shopify vs a Liquid Theme: Which Fits Your Store?" },
      { path: "/2026/11/website-speed-for-small-businesses.html", title: "Website speed for small businesses: what slows a site down and what to fix first" },
    ],
    finalCta: {
      heading: "Talk it through on a free call",
      paragraphs: [
        [
          "Call ",
          { href: "tel:+13476593024", label: "347-659-3024" },
          " or email ",
          { href: "mailto:admin@thronetechnology.com", label: "admin@thronetechnology.com" },
          ". The free 15-minute call is run by our partner Black Collar.",
        ],
      ],
      label: "Book a free 15-minute call",
    },
    schema: {
      serviceType: "Shopify development",
      catalogName: "Shopify development services",
    },
  },
  {
    slug: "booking-custom-software",
    navLabel: "Booking & custom software",
    title: "Custom Software Development & Booking Systems | Throne Technology",
    description:
      "Custom software development company in New York building online booking systems, client portals, dashboards and custom web apps with React, TypeScript and Ruby on Rails.",
    eyebrow: "Booking & Custom Software",
    h1: "Booking systems and custom software built around how your business operates",
    intro: [
      "When bookings arrive across phone calls, texts, Instagram DMs and email, details get missed and evenings disappear into back-and-forth. When operations run on sprawling spreadsheets and copy-paste, your team spends hours doing work software should handle automatically.",
      "Throne Technology is a custom software development company serving New York City, Long Island and remote businesses. We build online booking systems, custom web applications, client portals and internal dashboards—using proven stacks like React, TypeScript and Ruby on Rails—so your tools fit your workflow instead of forcing your team to work around them.",
    ],
    sections: [
      {
        heading: "What we build",
        items: [
          {
            lead: "Booking system development:",
            text: "Online appointment scheduling and date-request flows with the hours, buffers, staff rules, room availability or intake questions your business actually needs.",
          },
          {
            lead: "Venue, hall and studio inquiry workflows:",
            text: "Structured date-request forms that capture event type, headcount, preferred dates and requirements in one place instead of scattered DMs.",
          },
          {
            lead: "Custom web app development:",
            text: "Full-stack customer portals, member areas, course platforms and SaaS applications built with React, TypeScript and Ruby on Rails.",
          },
          {
            lead: "Internal dashboards and spreadsheet replacements:",
            text: "Purpose-built tools for tracking jobs, clients, orders, schedules or campaigns without fragile spreadsheet formulas.",
          },
          {
            lead: "Automated confirmations and notifications:",
            text: "Instant confirmation emails, calendar updates and internal alerts triggered as soon as a request or booking comes in.",
          },
        ],
      },
      {
        heading: "Off-the-shelf tool or custom software?",
        paragraphs: [
          "We do not push custom code when an existing tool will solve the problem cleanly. If a standard scheduling app or SaaS tool covers 90% of what you need, we will say so on the first call and help you configure or integrate it.",
          "Custom software pays off when:",
        ],
        bullets: [
          "Your booking or pricing rules do not fit off-the-shelf calendars.",
          "You are paying for three or four disconnected apps that still require manual copy-paste between them.",
          "Your team loses hours every week to manual tracking, reporting or status updates.",
          "You are building a proprietary customer-facing product or SaaS tool you want to own.",
        ],
      },
      {
        heading: "How a software project runs and typical timelines",
        ordered: true,
        items: [
          {
            lead: "Free 15-minute discovery call:",
            text: "Walk through how bookings or internal work move through your business today.",
          },
          {
            lead: "Written scope and first-phase plan:",
            text: "We define the smallest useful first version so you get working software in your hands quickly instead of waiting months for a bloated launch.",
          },
          {
            lead: "Iterative build on staging:",
            text: "Features are delivered in reviewable milestones you can test with real scenarios.",
          },
          {
            lead: "Launch, documentation and ownership:",
            text: "We deploy to your hosting environment, document the setup and hand over full repository and account access.",
          },
        ],
        closing: [
          "Focused booking flows and internal tools take significantly less time than multi-role portals or SaaS products; every written scope includes milestone dates before work starts.",
        ],
      },
      {
        heading: "What you own",
        paragraphs: [
          "You own the source code repository, database, hosting accounts, domain and customer data. Nothing is held behind a proprietary license.",
        ],
      },
      {
        heading: "What drives the cost of custom software and booking builds",
        items: [
          {
            lead: "User roles and permissions:",
            text: "A single admin + customer booking flow is simpler than multi-tenant staff, partner and customer portals.",
          },
          {
            lead: "Business logic and rules:",
            text: "Deposits, dynamic availability, recurring schedules, approvals or custom calculations.",
          },
          {
            lead: "Third-party integrations:",
            text: "Connecting Stripe/payments, calendars, CRMs, SMS/email providers or accounting software.",
          },
          {
            lead: "Data migration:",
            text: "Importing existing customer records, schedules or spreadsheets cleanly.",
          },
          {
            lead: "Ongoing support:",
            text: "Post-launch maintenance, hosting monitoring and phase-two features.",
          },
        ],
      },
      {
        heading: "Related work",
        paragraphs: [
          [
            "Explore our custom web app and SaaS builds on our ",
            { href: "/projects", label: "Projects" },
            " page, including ",
            { href: "/projects/queens-avengers", label: "Queens Avengers" },
            " (full-stack React, TypeScript and Ruby on Rails application), ",
            { href: "/projects/links", label: "Links" },
            " (React and Rails link-campaign management SaaS for Black Collar Media Group) and ",
            { href: "/projects/black-collar", label: "Black Collar" },
            " (internal tools and customer-facing applications for Black Collar Media Group).",
          ],
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "What tech stack do you use for custom web applications?",
            answer:
              "Most of our custom web apps and booking systems are built with React, TypeScript and Ruby on Rails, chosen for long-term maintainability, security and clean APIs.",
          },
          {
            question: "Can you add online booking to our existing website without rebuilding the whole site?",
            answer: [
              "Yes. We can embed or connect a custom booking flow into your current site, or build it alongside a ",
              { href: "/services/websites", label: "website redesign" },
              ".",
            ],
          },
          {
            question: "What should we prepare before hiring a developer for custom software?",
            answer: [
              "Start by listing the daily tasks taking too much time, the tools you use now, and the core steps a customer or staff member needs to complete. Our guide on ",
              { href: "https://blog.thronetechnology.com/2026/11/prepare-before-hiring-developer.html", label: "what to prepare before hiring a developer" },
              " walks through a simple checklist.",
            ],
          },
          {
            question: "Will we be locked into Throne Technology to host or update the app?",
            answer:
              "No. Your code lives in a standard repository and deploys to standard cloud hosting in your own accounts, so your team or any qualified developer can maintain it.",
          },
          {
            question: "Can you connect custom software to our CRM, email or AI workflows?",
            answer: [
              "Yes—see our ",
              { href: "/services/business-app-integrations", label: "Business app integrations" },
              " and ",
              { href: "/services/ai-consulting-automation", label: "AI consulting & automation" },
              " pages for how we connect tools end to end.",
            ],
          },
        ],
      },
    ],
    articles: [
      { path: "/2026/11/prepare-before-hiring-developer.html", title: "What to prepare before hiring a developer for a custom website or app" },
      { path: "/2026/12/website-forms-and-spam.html", title: "Website forms and spam: how to protect contact forms without losing real inquiries" },
      { path: "/2026/12/webhooks-vs-api-polling.html", title: "Webhooks vs API polling: how to keep your business apps in sync" },
    ],
    finalCta: {
      heading: "Talk it through on a free call",
      paragraphs: [
        [
          "Call ",
          { href: "tel:+13476593024", label: "347-659-3024" },
          " or email ",
          { href: "mailto:admin@thronetechnology.com", label: "admin@thronetechnology.com" },
          ". The free 15-minute call is run by our partner Black Collar.",
        ],
      ],
      label: "Book a free 15-minute call",
    },
    schema: {
      serviceType: "Custom software development",
      catalogName: "Booking and custom software services",
    },
  },
  {
    slug: "business-app-integrations",
    navLabel: "Business app integrations",
    title: "Business App Integrations & CRM Integration Services | Throne Technology",
    description:
      "CRM integration services, API and webhook integrations, and business process automation connecting your website, bookings, payments, email and Shopify store.",
    eyebrow: "Business App Integrations",
    h1: "Connect the apps your business already runs on—without manual copy-paste",
    intro: [
      "Most small businesses rely on five to ten separate tools: a website, a booking calendar, a CRM, a payment processor, email marketing, accounting software and—for e-commerce—Shopify and its apps. When those tools do not talk to each other, someone on your team ends up copying the same customer details by hand until records fall out of sync.",
      "Throne Technology provides CRM integration services, API integrations and business process automation so a new inquiry, booking, invoice or order flows cleanly to every system that needs it—with error handling and clear documentation.",
    ],
    sections: [
      {
        heading: "What we connect",
        items: [
          {
            lead: "Website forms and bookings to your CRM:",
            text: "New leads and appointments create or update CRM contacts automatically with source tracking intact.",
          },
          {
            lead: "Payments to orders, bookings and accounting:",
            text: "Connecting Stripe or checkout events to your booking records, customer portal or accounting tools such as QuickBooks.",
          },
          {
            lead: "Email and follow-up tools:",
            text: "Triggering clean confirmations, onboarding messages and list updates without duplicate contacts or broken deliverability.",
          },
          {
            lead: "Shopify stores and back-office systems:",
            text: "Syncing orders, inventory, customer tags and fulfillment updates through Shopify Flow, webhooks or custom APIs.",
          },
          {
            lead: "Calendars, spreadsheets and internal apps:",
            text: "Replacing manual exports and weekly copy-paste reporting with scheduled or real-time syncs.",
          },
        ],
      },
      {
        heading: "How we build reliable integrations",
        paragraphs: [
          "Integrations fail silently when they are glued together without monitoring. We choose the right mechanism for each tool:",
        ],
        items: [
          {
            lead: "Webhooks",
            text: "when an app can notify another the instant an event happens (new booking, paid order, submitted form).",
          },
          {
            lead: "API polling",
            text: "when an older system needs to be checked on a reliable schedule.",
          },
          {
            lead: "Off-the-shelf automation (Zapier, Make, n8n, Shopify Flow) vs. custom middleware:",
            text: "We use off-the-shelf automation tools inside your own accounts whenever they are clean and cost-effective, and write custom code only when rate limits, complex data mapping or reliability require it.",
          },
          {
            lead: "Error handling and documentation:",
            text: "Every connection is documented—what triggers it, what fields map where, and how failures are logged—so your team is never guessing how things stay in sync.",
          },
        ],
      },
      {
        heading: "Signs your business is ready for app integration",
        bullets: [
          "Staff copy the same customer name, email or order details into two or more systems every day.",
          "Leads or bookings slip through the cracks because inquiries arrive in different inboxes and tools.",
          "Weekly reports take hours of exporting CSVs and stitching spreadsheets together.",
          "Your Shopify store runs overlapping apps that conflict or require manual reconciliation.",
        ],
        after: [
          "(Need AI to sort inquiries, extract details from PDFs or draft replies inside those workflows? See our ",
          { href: "/services/ai-consulting-automation", label: "AI consulting & automation" },
          " page.)",
        ],
      },
      {
        heading: "How a project runs, timelines and ownership",
        ordered: true,
        items: [
          {
            lead: "Free 15-minute call:",
            text: "Map the exact tools you use today and where data is being retyped or dropped.",
          },
          {
            lead: "Written integration plan:",
            text: "Clear diagram and field mapping of what connects to what, plus timeline.",
          },
          {
            lead: "Build and test:",
            text: "Tested with real edge cases (duplicates, missing fields, retries) before turning on live traffic.",
          },
          {
            lead: "Handoff in your accounts:",
            text: "All automations, API keys and custom scripts live in accounts you own and control.",
          },
        ],
      },
      {
        heading: "What drives the cost of an integration project",
        items: [
          {
            lead: "Number of systems and sync direction:",
            text: "One-way form-to-CRM syncs are simpler than two-way syncs between a CRM, Shopify and accounting software.",
          },
          {
            lead: "API quality and documentation:",
            text: "Modern REST/webhook APIs move much faster than legacy software with limited endpoints.",
          },
          {
            lead: "Data cleanup and deduplication:",
            text: "Handling messy historical records before turning on automated syncing.",
          },
          {
            lead: "Custom error alerts and retry logic:",
            text: "Ensuring failed webhooks or temporary outages never drop an order or lead.",
          },
        ],
      },
      {
        heading: "Related work",
        paragraphs: [
          [
            "We have built internal tools, GoHighLevel integrations and customer-facing web applications for ",
            { href: "/projects/black-collar", label: "Black Collar" },
            " and ",
            { href: "/projects/links", label: "Links" },
            ", plus Shopify storefronts on our ",
            { href: "/projects", label: "Projects" },
            " page.",
          ],
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "Do we need custom code, or can you build in Zapier, Make, n8n or Shopify Flow?",
            answer:
              "Whenever an off-the-shelf tool in your own account can do the job reliably, we use it. We build custom API/webhook integrations when you need tighter reliability, complex data rules or lower recurring task fees.",
          },
          {
            question: "What happens if one of our apps goes down temporarily?",
            answer:
              "We design integrations with retries, logging and failure alerts so a brief outage does not silently lose a booking, lead or order.",
          },
          {
            question: "Can you fix our email deliverability while connecting our forms and CRM?",
            answer: [
              "Yes. We check SPF, DKIM and DMARC records so automated confirmations and follow-ups land in inboxes rather than spam. See our ",
              { href: "https://blog.thronetechnology.com/2026/12/spf-dkim-dmarc-business-email.html", label: "SPF, DKIM and DMARC guide" },
              ".",
            ],
          },
          {
            question: "Will we own the automation workflows and API credentials?",
            answer:
              "Yes. Everything is built inside your own Zapier, Make, n8n, Shopify or cloud accounts with plain-English documentation.",
          },
          {
            question: "Can you also add AI steps—like sorting leads or reading documents—into our integrations?",
            answer: [
              "Yes. Our ",
              { href: "/services/ai-consulting-automation", label: "AI consulting & automation" },
              " service starts with an AI Workflow Map and builds directly into the tools you already use.",
            ],
          },
        ],
      },
    ],
    articles: [
      { path: "/2026/11/connect-website-crm-payments-email.html", title: "How to connect your website, CRM, payments and email: a planning guide" },
      { path: "/2026/12/webhooks-vs-api-polling.html", title: "Webhooks vs API polling: how to keep your business apps in sync" },
      { path: "/2026/11/shopify-apps-vs-custom-app.html", title: "Shopify apps vs a custom app: signs your store has outgrown its apps" },
      { path: "/2026/12/shopify-flow-automation-guide.html", title: "Shopify Flow: What to Automate Before Custom Code" },
    ],
    finalCta: {
      heading: "Talk it through on a free call",
      paragraphs: [
        [
          "Call ",
          { href: "tel:+13476593024", label: "347-659-3024" },
          " or email ",
          { href: "mailto:admin@thronetechnology.com", label: "admin@thronetechnology.com" },
          ". The free 15-minute call is run by our partner Black Collar.",
        ],
      ],
      label: "Book a free 15-minute call",
    },
    schema: {
      serviceType: "Business app integrations",
      catalogName: "Business app integration services",
    },
  },
  {
    slug: "ai-consulting-automation",
    navLabel: "AI Consulting & Automation",
    title: "AI Consulting Services & AI Automation | Throne Technology",
    description:
      "AI consulting services and AI workflow automation for small businesses. Start with an AI audit and get a written plan in 10 business days.",
    eyebrow: "AI Consulting & Automation",
    h1: "AI consulting and automation for the tasks that eat your team's week",
    intro: [
      "Most businesses have tried AI tools. Fewer have connected AI to the work their team repeats every week, such as sorting inquiries, pulling details out of documents, updating records and drafting replies.",
      "Throne Technology is an AI automation agency for small and mid-size businesses. Our AI consulting services, sometimes called AI enablement, cover the work from deciding where to start to putting automation into the tools you already use. We work as your AI consultant and as the team that builds it, with a person reviewing anything that goes to a customer.",
    ],
    sections: [
      {
        heading: "Start with the AI Workflow Map, our AI audit",
        paragraphs: [
          "The AI Workflow Map is our AI audit. We review up to three workflows your team repeats every week and deliver the following within 10 business days:",
        ],
        bullets: [
          "A written plan ranking your top three AI opportunities by the hours each could save.",
          "One quick win set up for your team, such as a tested set of prompts or an inbox sorting rule.",
          "A data-safety checklist covering which AI tools your team can use and what information can go into them.",
          "A fixed quote and timeline for building the first automation.",
        ],
        closing: [
          "The AI Workflow Map has a fixed fee, which we tell you before you commit. If you go ahead with the build within 30 days, the full fee is credited toward the build. If the Map finds nothing worth automating, we refund the fee.",
        ],
      },
      {
        heading: "What we can automate",
        paragraphs: ["These are the kinds of AI workflow automation we plan and build:"],
        items: [
          {
            lead: "Email and document automation:",
            text: "Sort incoming inquiries, pull details from PDFs and forms, and draft replies for someone on your team to approve.",
          },
          {
            lead: "AI inside the tools you already use:",
            text: "Add AI steps to your CRM, helpdesk, inbox, spreadsheets or Shopify store, such as summarizing customer conversations, sorting support requests or drafting product descriptions for review.",
          },
        ],
        closing: [
          "We can also build an AI assistant or chatbot that answers questions from your company documents, FAQs and policies. This is available on request and quoted separately.",
        ],
      },
      {
        heading: "How a project runs",
        ordered: true,
        items: [
          {
            lead: "Free 15-minute call.",
            text: "Tell us which tasks take up your team's time and which tools you use. We'll tell you whether the AI Workflow Map is a good fit.",
          },
          {
            lead: "AI Workflow Map.",
            text: "You fill out an intake form, and we go over your workflows with you on one 60-minute call. You receive the Map within 10 business days.",
          },
          {
            lead: "Pilot build, if you choose to continue.",
            text: "We build and launch one workflow in your own accounts.",
          },
          {
            lead: "Ongoing support, if you want it.",
            text: "You can add monthly support or a training session for your team.",
          },
        ],
      },
      {
        heading: "AI automation services",
        subsections: [
          {
            heading: "AI Workflow Map",
            description:
              "Our AI audit: a review of up to three weekly workflows, with a ranked written plan, one quick win, a data-safety checklist and a fixed quote for the first build. Delivered in 10 business days.",
            catalogName: "AI Workflow Map (AI audit)",
            catalogDescription:
              "A review of up to three weekly workflows, delivered in 10 business days with a ranked written plan, one quick win, a data-safety checklist and a fixed quote for the first build.",
          },
          {
            heading: "Pilot build",
            description:
              "We build, test and launch one workflow in your own tools, using established automation and AI tools where they fit. The workflow includes a human review step, and you receive documentation explaining how it works. The pilot includes one revision round and two weeks of support after launch. Work outside the agreed scope is quoted separately before we start it.",
            catalogName: "AI Pilot Build",
          },
          {
            heading: "AI Care",
            description:
              "Optional monthly support after a pilot launch. Each month covers up to four hours of fixes, prompt updates and one small improvement to the automation we built.",
          },
          {
            heading: "Team training",
            description:
              "A 90-minute remote session in which your team practices using AI on its own work and reviews the rules for handling company information.",
            catalogName: "AI Team Training",
          },
        ],
      },
      {
        heading: "Your accounts and your data",
        bullets: [
          "We build in your own accounts, so you keep control of your tools and data.",
          "Before we build, we tell you which services are involved and what information each one receives. We choose business services whose terms say your data isn't used to train their models.",
          "We test the workflow before launch and include a step where a person reviews the output.",
          "We document what was built and how it works.",
        ],
        closing: [
          "You pay software subscriptions and AI usage fees directly through your own accounts. We list the expected services and usage in your quote.",
        ],
      },
      {
        heading: "What this service doesn't include",
        paragraphs: [
          "We don't train custom AI models, build AI voice agents that answer phone calls, or provide compliance certifications.",
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "What is an AI audit?",
            answer:
              "An AI audit reviews how your team does its recurring work and identifies where AI or automation would help. Our AI audit is the AI Workflow Map. It ends with a written plan, one quick win already set up, a data-safety checklist and a fixed quote for the first build.",
          },
          {
            question: "Do we need to be using AI already to work with an AI consultant?",
            answer:
              "No. Start with the tasks your team repeats every week. On the free 15-minute call, we can talk through those tasks and the tools you use now.",
          },
          {
            question: "How is an AI automation agency different from buying an AI tool?",
            answer:
              "A tool gives your team something to use. We choose or keep the right tools, connect them to your existing workflow, set up a human review step and document how everything works.",
          },
          {
            question: "Do we have to hire you for a build after the AI Workflow Map?",
            answer:
              "No. The written plan is yours to keep. If you go ahead with the build within 30 days, the full Map fee is credited toward it.",
          },
          {
            question: "Will the automation send messages to customers on its own?",
            answer:
              "The workflows we build include a human review step. Your team checks customer-facing output before it goes out.",
          },
          {
            question: "Who pays for the software and AI usage?",
            answer: "You do, directly in your own accounts. We list the expected software and AI usage in your quote.",
          },
          {
            question: "Can you add AI to our existing software or website?",
            answer:
              "Often, yes. Throne Technology also builds custom software, websites and business app integrations, and we can scope that work separately if your project needs it.",
          },
        ],
      },
      {
        heading: "Related work",
        paragraphs: [
          [
            "Related published applications include ",
            { href: "/projects/black-collar", label: "Black Collar" },
            ", covering internal tools and customer-facing applications for Black Collar Media Group, and ",
            { href: "/projects/links", label: "Links" },
            ", a campaign-link application. These notes stay with the published project records and do not add claims about specific AI features.",
          ],
        ],
      },
      {
        heading: "Related services",
        links: [
          { href: "/services/business-app-integrations", label: "Business app integrations" },
          { href: "/services/booking-custom-software", label: "Booking & custom software" },
          { href: "/services/websites", label: "Website design" },
          { href: "/services", label: "View all services" },
        ],
      },
    ],
    articles: [
      { path: "/2026/12/shopify-flow-automation-guide.html", title: "Shopify Flow: What to Automate Before Custom Code" },
      { path: "/2026/12/webhooks-vs-api-polling.html", title: "Webhooks vs API polling: how to keep your business apps in sync" },
      { path: "/2026/11/connect-website-crm-payments-email.html", title: "How to connect your website, CRM, payments and email: a planning guide" },
    ],
    finalCta: {
      heading: "Find out which task to automate first",
      paragraphs: [
        [
          "Tell us which tasks take up your team's time. In a free 15-minute call, we'll go over them and tell you whether the AI Workflow Map makes sense for your business.",
        ],
        [
          "If you'd rather reach us directly, call ",
          { href: "tel:+13476593024", label: "347-659-3024" },
          " or email ",
          { href: "mailto:admin@thronetechnology.com", label: "admin@thronetechnology.com" },
          ". We're available Monday to Friday, 1:30–6:30 PM ET. The free call is run by our partner Black Collar.",
        ],
        ["Book your free 15-minute call today."],
      ],
      label: "Book a free 15-minute call",
    },
    schema: {
      serviceType: "AI consulting and AI workflow automation",
      catalogName: "AI consulting and automation services",
    },
  },
  {
    slug: "marketing",
    navLabel: "Marketing",
    title: "Digital Marketing for Small Businesses with Black Collar | Throne Technology",
    description:
      "Small business digital marketing run with our partner Black Collar: campaigns, social media and landing pages connected directly to your website and booking flow.",
    eyebrow: "Marketing · with our partner Black Collar",
    h1: "Marketing planned alongside your website and booking flow",
    intro: [
      "A fast website and clean booking calendar only pay off when the right customers actually find them. Conversely, paying for ads or social content while sending visitors to a slow, confusing website wastes your budget.",
      "Throne Technology partners with Black Collar so your marketing campaigns, social media, landing pages, website and booking flow are planned and executed together—not split between two teams pointing fingers at each other.",
    ],
    sections: [
      {
        heading: "What we help with",
        items: [
          {
            lead: "Booking-focused campaigns:",
            text: "Paid and organic campaigns structured around qualified inquiries, phone calls, bookings or online orders rather than vanity clicks.",
          },
          {
            lead: "Social media content and posting:",
            text: "Consistent, on-brand content that keeps your business visible to local and target customers.",
          },
          {
            lead: "Campaign landing pages:",
            text: "Fast, focused pages engineered by Throne Technology to match the exact promise of each campaign and make the next step obvious.",
          },
          {
            lead: "Conversion and tracking cleanup:",
            text: "Making sure booking buttons, inquiry forms and source tracking actually work on mobile before ad spend goes live.",
          },
        ],
      },
      {
        heading: "How the Throne Technology + Black Collar partnership works",
        paragraphs: [
          [
            "When you book a free 15-minute discovery call on our ",
            { href: "/appointments", label: "Appointments" },
            " page, Black Collar runs that first conversation so we can look at your whole picture at once:",
          ],
        ],
        items: [
          {
            lead: "Black Collar",
            text: "leads marketing strategy, campaigns, social media and content.",
          },
          {
            lead: "Throne Technology",
            text: [
              "handles the technical foundation—your ",
              { href: "/services/websites", label: "website" },
              ", ",
              { href: "/services/shopify-development", label: "Shopify store" },
              ", ",
              { href: "/services/booking-custom-software", label: "booking system" },
              ", ",
              { href: "/services/business-app-integrations", label: "CRM integrations" },
              " and ",
              { href: "/services/ai-consulting-automation", label: "AI automation" },
              ".",
            ],
          },
        ],
        closing: [
          "If the biggest bottleneck is your website or booking flow, we fix that first. If your site is ready and you need consistent traffic, Black Collar steps in with a focused plan.",
        ],
      },
      {
        heading: "The no-retainer offer",
        paragraphs: [
          "Ask about 3 months of marketing with no retainer during your free 15-minute discovery call.",
        ],
      },
      {
        heading: "What you own",
        paragraphs: [
          "Just like our technical builds, your ad accounts, social profiles, domain, analytics and website stay in your business's name. You should never have to start over if you change partners later.",
        ],
      },
      {
        heading: "What drives marketing scope",
        items: [
          {
            lead: "Current foundation:",
            text: "Whether your website, landing pages and booking tracking are already solid or need cleanup before running traffic.",
          },
          {
            lead: "Channels and content volume:",
            text: "Social posting cadence, paid ad management, or local visibility work.",
          },
          {
            lead: "Offer clarity:",
            text: "Single core service vs. multiple service lines or seasonal events.",
          },
        ],
      },
      {
        heading: "Related work",
        paragraphs: [
          [
            "We also build internal tools and customer-facing web applications for Black Collar Media Group—including ",
            { href: "/projects/links", label: "Links" },
            "—so our engineering and marketing workflows stay tightly aligned. See all published work on our ",
            { href: "/projects", label: "Projects" },
            " page.",
          ],
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "Why does Black Collar run the first 15-minute call?",
            answer:
              "Black Collar is our partner for discovery and marketing. Running the first call together lets us identify whether your biggest lever right now is marketing, your website, booking software, integrations or AI automation—without making you book separate calls.",
          },
          {
            question: "Can we hire Throne Technology for a website or software without marketing?",
            answer:
              "Yes. Many clients hire Throne Technology strictly for web design, Shopify, custom software, integrations or AI automation. Marketing is optional.",
          },
          {
            question: "Should we fix our website before spending money on ads?",
            answer:
              "Usually yes. Sending paid traffic to a slow mobile page or a broken inquiry form burns budget. Even a single focused landing page built cleanly can fix that before campaigns launch.",
          },
          {
            question: "Will we keep ownership of our ad accounts and social channels?",
            answer:
              "Yes. Your ad accounts, social profiles, domain and customer lists stay under your business's control.",
          },
          {
            question: "How does the 3-month no-retainer marketing offer work?",
            answer: [
              "Bring it up on your free 15-minute call on our ",
              { href: "/appointments", label: "Appointments" },
              " page, or email ",
              { href: "mailto:admin@thronetechnology.com", label: "admin@thronetechnology.com" },
              " and we will walk through what is included and whether it fits your business.",
            ],
          },
        ],
      },
    ],
    articles: [
      { path: "/2026/11/landing-page-vs-full-website.html", title: "Landing page vs full website: which your business actually needs" },
      { path: "/2026/12/domain-hosting-email-ownership.html", title: "Who should own your domain, hosting and business email: an account ownership checklist" },
      { path: "/2026/12/google-search-console-setup-guide.html", title: "Google Search Console Setup Guide for Small Business Sites" },
    ],
    finalCta: {
      heading: "Talk it through on a free call",
      paragraphs: [
        [
          "Call ",
          { href: "tel:+13476593024", label: "347-659-3024" },
          " or email ",
          { href: "mailto:admin@thronetechnology.com", label: "admin@thronetechnology.com" },
          ". The free 15-minute call is run by our partner Black Collar.",
        ],
      ],
      label: "Book a free 15-minute call",
    },
    schema: {
      serviceType: "Digital marketing",
      catalogName: "Digital marketing services",
    },
  },
];

export const SERVICES_INDEX = {
  title: "Services: Websites, Custom Software, Integrations & AI | Throne Technology",
  description:
    "Throne Technology services for NYC, Long Island and remote small businesses: websites, booking and custom software, app integrations, AI consulting and automation, and marketing with Black Collar.",
  h1: "Services for businesses that run on bookings and customers",
  intro:
    "Websites, booking and custom software, business app integrations, AI consulting and automation, and marketing with our partner Black Collar. Start with a free 15-minute call about what would move the needle for your business.",
  summaries: {
    websites: "Sites that load fast on a phone, show what you offer, and make it easy to book, call or buy.",
    "shopify-development":
      "Custom Shopify storefronts, Liquid theme work, private Shopify apps, Flow automation and integrations built for stores that have outgrown templates.",
    "booking-custom-software":
      "Online booking, inquiry flows and custom tools that cut down the back-and-forth and admin.",
    "business-app-integrations":
      "Connect your website, CRM, payments, email and store apps so details aren't copied by hand.",
    "ai-consulting-automation":
      "Find where AI can take on repeat work, then have it built into the tools you already use.",
    marketing: "Campaigns and content, run with our partner Black Collar, that bring more of the right people to you.",
  } as Record<string, string>,
};

export function servicePath(slug: string): string {
  return SERVICES_INDEX_PATH + "/" + slug;
}
