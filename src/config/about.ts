// About page. Free of imports so scripts/prerender.mjs can load this file.

export type AboutRichText = (string | { href: string; label: string })[];

export interface AboutSection {
  heading: string;
  paragraphs?: AboutRichText[];
  items?: { lead: string; text: string; href?: string }[];
  ordered?: boolean;
  after?: AboutRichText;
}

export const ABOUT_PATH = "/about";

export const ABOUT_META = {
  path: ABOUT_PATH,
  title: "About Throne Technology | How We Build Websites & Custom Software",
  description:
    "Founded in 2018, Throne Technology builds websites, custom software, Shopify stores, integrations and AI automation for NYC, Long Island and remote businesses. See our process and ownership standards.",
  h1: "Practical websites, custom software and automation—built so you own it",
  crumb: "About",
};

export const ABOUT_EYEBROW = "About Throne Technology · Founded 2018";

export const ABOUT_INTRO = [
  "Throne Technology was founded in 2018 to build websites, custom software, Shopify stores, business app integrations and AI workflow automation for small and mid-size businesses. Based in the New York metro area, we serve clients across New York City, Long Island and remotely across the United States.",
  "Most businesses do not need bloated agency process or flashy buzzwords. They need a site that loads fast on a phone, a booking or checkout flow that works without friction, and connected tools that stop their team from copying the same details across five apps. That is what we build.",
];

export const ABOUT_SECTIONS: AboutSection[] = [
  {
    heading: "How we work",
    paragraphs: [["Every project follows four straightforward stages:"]],
    ordered: true,
    items: [
      {
        lead: "Free 15-minute discovery call:",
        text: "We talk through what is slowing down your sales or operations today and decide whether a website, Shopify build, custom tool, integration or AI audit is the right starting point.",
      },
      {
        lead: "Written scope before code:",
        text: "You receive a clear written plan covering pages, features, integrations, deliverables and timeline—so there are no surprises halfway through.",
      },
      {
        lead: "Build in reviewable steps:",
        text: "You review real working pages or features on a staging link on your phone and desktop, not just static slides.",
      },
      {
        lead: "Launch and clean handoff:",
        text: "We test forms, speed, mobile layouts, redirects and metadata before going live, then hand over documentation and full access.",
      },
    ],
  },
  {
    heading: "Code and account ownership",
    paragraphs: [["We believe a business should never be held hostage by its developer. On every Throne Technology project:"]],
    items: [
      { lead: "Your domain, DNS and business email", text: "stay in accounts registered to your business." },
      { lead: "Your hosting, Shopify store and cloud accounts", text: "are set up under your ownership." },
      { lead: "Your custom code", text: "is yours at launch, cleanly structured and documented." },
    ],
    after: [
      "Read our full ",
      {
        href: "https://blog.thronetechnology.com/2026/12/domain-hosting-email-ownership.html",
        label: "account ownership checklist",
      },
      " to see what every business should control.",
    ],
  },
  {
    heading: "Maintenance and support after launch",
    paragraphs: [
      [
        "Launching a website or app is the beginning, not the end. Software needs updates, forms need spam protection, and businesses evolve. After launch, you can choose ongoing maintenance and support—covering updates, backups, fixes and small improvements—or run the site independently with our handoff documentation. For AI workflow builds, we also offer ongoing AI Care for prompt updates, fixes and adjustments. See our guide on ",
        { href: "https://blog.thronetechnology.com/2026/11/website-maintenance-after-launch.html", label: "what a business website needs after launch" },
        ".",
      ],
    ],
  },
  {
    heading: "Where we work",
    paragraphs: [
      [
        "We serve businesses across New York City (Manhattan, Brooklyn, Queens, the Bronx and Staten Island) and Long Island (Nassau and Suffolk counties), as well as remote clients nationwide. Explore our ",
        { href: "/web-design-nyc", label: "New York City web design" },
        " and ",
        { href: "/web-design-long-island", label: "Long Island web design" },
        " pages for regional details.",
      ],
    ],
  },
  {
    heading: "Our partnership with Black Collar",
    paragraphs: [
      [
        "Throne Technology partners with ",
        { href: "https://blackcollar.io/", label: "Black Collar" },
        " so website, software and marketing decisions happen in one conversation instead of two disconnected agencies. Black Collar runs the initial free 15-minute discovery call and leads marketing campaigns, social content and growth strategy; Throne Technology scopes and engineers the website, Shopify store, custom software, integrations and AI automation.",
      ],
    ],
  },
  {
    heading: "Contact Throne Technology",
    items: [
      { lead: "Book online:", text: "Schedule a free 15-minute call", href: "/appointments?ref=about" },
      { lead: "Email:", text: "admin@thronetechnology.com", href: "mailto:admin@thronetechnology.com" },
      { lead: "Phone:", text: "347-659-3024", href: "tel:+13476593024" },
      { lead: "Hours:", text: "Mon–Fri, 1:30–6:30 PM ET" },
    ],
  },
];
