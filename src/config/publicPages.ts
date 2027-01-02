// Shared metadata and copy for the interactive pages and scripts/prerender.mjs.
// Keep this module free of imports so the prerender loader can read it directly.

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  h1: string;
  crumb: string;
}

export interface CopySection {
  heading: string;
  paragraphs?: string[];
  ordered?: boolean;
  bullets?: string[];
  links?: { href: string; label: string }[];
}

export const CALCULATOR_PATH = "/tools/shopify-app-cost-calculator";
export const SHOPIFY_ARTICLE = "https://blog.thronetechnology.com/2026/11/shopify-apps-vs-custom-app.html";
export const SHOPIFY_ARTICLE_TITLE = "Shopify apps vs a custom app: signs your store has outgrown its apps";

export const HOME_META: PageMeta = {
  path: "/",
  title: "Throne Technology | Websites, Custom Software & AI — NYC & Long Island",
  description:
    "Throne Technology builds websites, booking and custom software, Shopify stores, app integrations and AI automation for businesses across New York City and Long Island.",
  h1: "Websites and custom software, built around your business.",
  crumb: "Home",
};

export const APPOINTMENTS_META: PageMeta = {
  path: "/appointments",
  title: "Book a Free 15-Minute Discovery Call | Throne Technology",
  description:
    "Choose a date and time for a free 15-minute call about your website, booking system, custom software, Shopify store, app integrations, AI automation or marketing.",
  h1: "Book a free 15-minute call about your project",
  crumb: "Book a call",
};

export const PROJECTS_META: PageMeta = {
  path: "/projects",
  title: "Projects: Websites, Custom Software & Shopify | Throne Technology",
  description:
    "Browse Throne Technology's published websites, custom web apps, SaaS tools and Shopify storefronts built for businesses in New York City, Long Island and beyond.",
  h1: "Projects: websites, software and connected business tools",
  crumb: "Projects",
};

export const CALCULATOR_META: PageMeta = {
  path: CALCULATOR_PATH,
  title: "Shopify App Cost Calculator: Apps vs Custom App | Throne Technology",
  description:
    "Add up your monthly Shopify app subscriptions and compare them with a one-time custom app build and ongoing maintenance. Estimate monthly savings, break-even month and cumulative costs.",
  h1: "Shopify app cost calculator: subscriptions vs. a custom app",
  crumb: "Shopify app cost calculator",
};

export const OTHER_META: PageMeta[] = [
  {
    path: "/privacy",
    title: "Privacy notice | Throne Technology",
    description:
      "How Throne Technology handles information collected through www.thronetechnology.com, including booking requests and email updates.",
    h1: "",
    crumb: "Privacy",
  },
  {
    path: "/newsletter",
    title: "Throne Tech articles by email",
    description: "Get new Throne Technology blog articles by email.",
    h1: "",
    crumb: "Newsletter",
  },
];

export const APPOINTMENTS_INTRO =
  "Use this booking page to request a free introductory call with our partner Black Collar. Choose from the available times below, then tell us a little about your business and what you want to work on.";

export const APPOINTMENTS_CONTACT_LINE =
  "Prefer to write or call first? Email admin@thronetechnology.com or call 347-659-3024 (Mon–Fri, 1:30–6:30 PM ET).";

export const APPOINTMENTS_AFTER: CopySection[] = [
  {
    heading: "Who runs the first call",
    paragraphs: [
      "The free 15-minute discovery call is run by our partner Black Collar. They handle initial discovery and marketing strategy so we can look at your website, software, integrations, AI automation and marketing together in one conversation. Throne Technology scopes and builds the technical work.",
    ],
    links: [{ href: "https://blackcollar.io/", label: "Black Collar" }],
  },
  {
    heading: "How to request an appointment",
    ordered: true,
    bullets: [
      "Choose a day. Only dates with available times can be selected.",
      "Choose a time. Available times are shown in the time zone displayed above them.",
      "Enter your details: your name and email are required. You can also add your company or project name and notes.",
      "Confirm your booking. After submitting, check your inbox for further details; we will confirm your appointment.",
    ],
  },
  {
    heading: "What to bring to the call",
    paragraphs: [
      "You don't need a finished plan. If it helps, write down the task that's taking too much time, the website or tools you use now, and what you'd like customers or your team to be able to do.",
    ],
    links: [
      {
        href: "https://blog.thronetechnology.com/2026/11/prepare-before-hiring-developer.html",
        label: "What to prepare before hiring a developer for a custom website or app",
      },
      {
        href: CALCULATOR_PATH,
        label: "Compare Shopify app subscriptions with a custom app",
      },
    ],
  },
  {
    heading: "Topics you can discuss",
    paragraphs: [
      "The call is a chance to talk through which part of your business to work on first. Read about each service before or after booking:",
    ],
    links: [
      { href: "/services/websites", label: "Websites, landing pages and online stores" },
      { href: "/services/booking-custom-software", label: "Booking systems and custom software" },
      { href: "/services/business-app-integrations", label: "Business app integrations" },
      { href: "/services/marketing", label: "Marketing with Black Collar" },
      { href: "/projects", label: "See Throne Technology projects" },
    ],
  },
  {
    heading: "Your booking information",
    paragraphs: [
      "The details you enter in the booking form are used to arrange your conversation. Read the privacy notice for information about how booking information is handled.",
    ],
    links: [{ href: "/privacy", label: "Read the privacy notice" }],
  },
];

export const PROJECTS_INTRO = [
  "This portfolio brings together the projects Throne Technology has chosen to publish. Filter the list by category to look at a particular kind of work, and open a project where a public website is available.",
  "Each published project lists the details available for it, such as its category, year, description and the technologies or skills used. The full descriptions on this page give you more context than the shortened previews on the homepage.",
];

export const PROJECTS_AFTER: CopySection[] = [
  {
    heading: "How to read this portfolio",
    bullets: [
      "Category filters separate the published work into groups. Select a category to narrow the list, or select All to see every published project.",
      "The description explains what the project is. Tags identify the technologies or types of work recorded for that project.",
      "A visit link appears when the project has a public website. A source code link appears when a public code repository has been added.",
      "Featured projects are ones Throne Technology has highlighted within the portfolio.",
    ],
  },
  {
    heading: "The kinds of projects Throne Technology takes on",
    paragraphs: [
      "Throne Technology works on websites for event venues, halls, salons and online stores, as well as booking systems, custom software and integrations between business apps. Marketing is offered with our partner Black Collar.",
    ],
  },
  {
    heading: "Websites and online stores",
    paragraphs: [
      "A website project can be a new business website, a landing page for a single offer or event, a Shopify store, or a refresh of an existing site. We agree on the pages and content before building, then review the site with you before launch.",
    ],
    links: [{ href: "/services/websites", label: "Explore website design and development" }],
  },
  {
    heading: "Booking systems and custom software",
    paragraphs: [
      "Software projects include online booking, inquiry and date-request forms, customer portals, internal dashboards and tools that replace spreadsheets or repeated manual steps. We agree on what to build first and deliver the work in steps you can review.",
    ],
    links: [{ href: "/services/booking-custom-software", label: "Explore booking and custom software" }],
  },
  {
    heading: "Connected apps and store systems",
    paragraphs: [
      "Integration projects connect forms and bookings to a CRM, payments to orders, or a Shopify store to the systems around it. The connections are documented so you know what was connected and how.",
    ],
    links: [
      { href: "/services/business-app-integrations", label: "Explore business app integrations" },
      { href: CALCULATOR_PATH, label: "Use the Shopify app cost calculator" },
    ],
  },
  {
    heading: "Marketing",
    paragraphs: [
      "Campaigns and content help bring visitors to your website. This work is run with our partner Black Collar.",
    ],
    links: [
      { href: "/services/marketing", label: "Explore marketing with Black Collar" },
      { href: "https://blog.thronetechnology.com/", label: "Read practical guides on the Throne Technology blog" },
    ],
  },
];

export const CALCULATOR_INTRO =
  "Add the Shopify app subscriptions you would replace, then enter your own estimate for a one-time custom build and its monthly upkeep. See when, if ever, the custom app costs the same or less.";

export const EXAMPLE_NOTICE =
  "Example values: the amounts shown when this calculator opens are for illustration only. They are not Throne Technology pricing, a quote, or typical market costs. Replace them with your own figures.";

export const CALCULATOR_ASSUMPTIONS = [
  "All amounts are in US dollars (USD). If a subscription is billed annually, divide its annual cost by 12 and enter the monthly equivalent.",
  "Include only the app subscriptions that the custom app would replace. Keep apps you would continue to use out of the list.",
  "The one-time custom build cost is paid at month 0. Monthly costs are added at the end of each month.",
  "Every monthly cost stays the same throughout the comparison. Annual app spend is the monthly app total multiplied by 12.",
  "Monthly savings equal total monthly app spend minus monthly custom app maintenance and hosting. A blank maintenance and hosting field counts as $0.",
  "The break-even month is the one-time build cost divided by monthly savings, rounded up to the next whole month. If monthly savings are zero or negative, no break-even is reported.",
  "Completely empty app rows are ignored. If no apps are entered, app spending is $0. An app name is optional when a cost is entered.",
  "Taxes, Shopify plan fees, usage-based charges, subscription changes, migration costs, interest and time savings are excluded. Add any one-time migration costs to the build cost if you want them included.",
];

export const CALCULATOR_DISCLAIMER =
  "This calculator provides an estimate based only on the figures and assumptions above. It is not a quote or a guarantee of savings.";

export const CALCULATOR_GUIDE: CopySection[] = [
  {
    heading: "Deciding beyond the monthly cost",
    paragraphs: [
      "Cost is only one part of the decision. Before replacing an app, list the features your store depends on, check which apps overlap, and consider who will maintain a custom app after it launches.",
    ],
    links: [
      { href: SHOPIFY_ARTICLE, label: SHOPIFY_ARTICLE_TITLE },
      { href: "/services/business-app-integrations", label: "Explore Shopify and business app integrations" },
      { href: "/services/booking-custom-software", label: "Explore booking and custom software" },
    ],
  },
];

export const HOME_EXPLORE = [
  {
    href: CALCULATOR_PATH,
    title: "Shopify app cost calculator",
    text: "Enter your Shopify app subscriptions and compare their ongoing cost with a custom app build.",
    label: "Open the calculator",
  },
  {
    href: "/projects",
    title: "Throne Technology projects",
    text: "Browse published projects with full descriptions, categories and the services behind this kind of work.",
    label: "View all projects",
  },
  {
    href: "https://blog.thronetechnology.com/",
    title: "Throne Technology blog",
    text: "Read practical articles about websites, Shopify stores and connecting business apps.",
    label: "Read the blog",
  },
];
