// Service pages. This file is the single source for the service page content:
// the React pages (src/app/pages/ServicePage.tsx) render it in the browser, and
// scripts/prerender.mjs writes the same content into static HTML at build time
// so search engines and visitors without JavaScript see it too.
//
// Rules for this copy: no prices, no address, no personal names, no
// testimonials, client results or statistics.

export interface ServiceSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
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
}

export const SERVICES_INDEX_PATH = "/services";
export const BLOG_ORIGIN = "https://blog.thronetechnology.com";

export const SERVICES: ServicePageContent[] = [
  {
    slug: "websites",
    navLabel: "Websites",
    title: "Small Business Website Design | Throne Technology",
    description:
      "Websites for event venues, halls, salons and online stores that make it easy for customers to see what you offer and book, call or order.",
    eyebrow: "Websites",
    h1: "Websites that turn visitors into bookings",
    intro: [
      "Your website is often the first look a customer gets at your business. It should load fast on a phone, show clearly what you offer, and make the next step obvious: book a date, reserve a chair, place an order or send an inquiry.",
      "Throne Technology builds websites around how your business actually gets customers, whether you run an event venue or hall, a salon, or a Shopify store.",
    ],
    sections: [
      {
        heading: "What we build",
        bullets: [
          "Business websites that explain your services, show your space or work, and lead visitors to book or contact you.",
          "Landing pages for one offer, event or campaign, with a single clear action.",
          "Online stores and store improvements, including Shopify.",
          "Refreshes of an existing site that is slow, hard to use on mobile, or out of date.",
        ],
      },
      {
        heading: "Built for how customers decide",
        bullets: [
          "Mobile-first layouts, since most people will check you out on their phone.",
          "Clear calls to action: book, call, get directions or shop.",
          "Contact and inquiry forms that reach you and keep spam out.",
          "Page titles, descriptions and structure that search engines can read.",
          "Ownership basics handled: your domain, hosting and business email stay in your control.",
        ],
      },
      {
        heading: "How a project runs",
        paragraphs: [
          "It starts with a free 15-minute call about your business and what you want the site to do. From there we agree on the pages and content, build the site, review it with you, and launch it. After launch we can keep it maintained and updated.",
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
  },
  {
    slug: "booking-custom-software",
    navLabel: "Booking & custom software",
    title: "Booking Systems & Custom Software | Throne Technology",
    description:
      "Online booking and custom software for venues, halls, salons and small businesses: let customers request or book times, and replace spreadsheets with tools built around your process.",
    eyebrow: "Booking & custom software",
    h1: "Booking and custom software built around how you work",
    intro: [
      "If bookings come in by phone, text, DM and email, details get lost and evenings disappear into back-and-forth. If the business runs on spreadsheets and copy-paste, the same information gets typed in more than once.",
      "Throne Technology builds booking flows and custom software that fit the way you already work, so customers can book more easily and your team spends less time on admin.",
    ],
    sections: [
      {
        heading: "What we build",
        bullets: [
          "Online booking and appointment scheduling with the days, times and rules you choose.",
          "Inquiry and date-request forms for venues and halls, so every request lands in one place with the details you need.",
          "Customer portals and internal dashboards for bookings, clients, orders or jobs.",
          "Custom tools that replace spreadsheets and repeated manual steps.",
          "Automatic confirmation and reminder emails.",
        ],
      },
      {
        heading: "Off-the-shelf or custom?",
        paragraphs: [
          "Sometimes an existing booking or scheduling tool is the right answer, and we'll tell you so. Custom software makes sense when your process doesn't fit the tools available, when you're paying for several apps that don't talk to each other, or when the manual work is costing you real time.",
        ],
      },
      {
        heading: "How a project runs",
        paragraphs: [
          "On a free 15-minute call we map how bookings or work move through your business today. Then we agree on what to build first, build it in steps you can review, and launch it with you.",
        ],
      },
    ],
    articles: [
      { path: "/2026/11/prepare-before-hiring-developer.html", title: "What to prepare before hiring a developer for a custom website or app" },
      { path: "/2026/12/website-forms-and-spam.html", title: "Website forms and spam: how to protect contact forms without losing real inquiries" },
      { path: "/2026/12/webhooks-vs-api-polling.html", title: "Webhooks vs API polling: how to keep your business apps in sync" },
    ],
  },
  {
    slug: "business-app-integrations",
    navLabel: "Business app integrations",
    title: "Business App Integrations: CRM, Payments & Email | Throne Technology",
    description:
      "Connect your website, booking, CRM, payments, email and Shopify apps so information flows between them automatically instead of being copied by hand.",
    eyebrow: "Business app integrations",
    h1: "Connect the apps your business already runs on",
    intro: [
      "Most small businesses use several tools: a website, a booking calendar, a CRM, payments, email marketing, and for stores, Shopify and its apps. When those tools don't share information, someone ends up copying it between them, and things slip through.",
      "Throne Technology connects your apps so a new booking, order or inquiry shows up where it needs to be, without retyping.",
    ],
    sections: [
      {
        heading: "What we connect",
        bullets: [
          "Website forms and bookings to your CRM or customer list.",
          "Payments to orders, bookings and your records.",
          "Email tools, so new contacts get the right follow-up.",
          "Shopify stores with the apps and systems around them.",
          "Calendars, spreadsheets and internal tools your team uses every day.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Apps can notify each other the moment something happens (webhooks), or one app can check another on a schedule (API polling). We pick the approach that fits your tools, handle errors so data isn't silently lost, and document what was connected so you aren't dependent on guesswork later.",
        ],
      },
      {
        heading: "Signs it's time",
        bullets: [
          "You copy the same customer details into more than one system.",
          "Inquiries or orders get missed because they arrive in different places.",
          "Your store relies on several apps that overlap or don't work well together.",
          "Reports take hours to put together by hand.",
        ],
      },
    ],
    articles: [
      { path: "/2026/11/connect-website-crm-payments-email.html", title: "How to connect your website, CRM, payments and email: a planning guide" },
      { path: "/2026/12/webhooks-vs-api-polling.html", title: "Webhooks vs API polling: how to keep your business apps in sync" },
      { path: "/2026/11/shopify-apps-vs-custom-app.html", title: "Shopify apps vs a custom app: signs your store has outgrown its apps" },
    ],
  },
  {
    slug: "marketing",
    navLabel: "Marketing",
    title: "Digital Marketing with Black Collar | Throne Technology",
    description:
      "Marketing for small businesses, run with our partner Black Collar: campaigns, social media and content that send more of the right people to your website and booking calendar.",
    eyebrow: "Marketing · with our partner Black Collar",
    h1: "Marketing that brings in more bookings",
    intro: [
      "A good website and booking setup only pay off when the right people find them. Throne Technology works with our partner Black Collar on marketing, so the site, the booking flow and the promotion are planned together.",
      "On a free 15-minute call we look at what would bring you more bookings, whether that's your website, software or marketing.",
    ],
    sections: [
      {
        heading: "What we can help with",
        bullets: [
          "Marketing campaigns planned around the bookings or sales you want.",
          "Social media content and posting for your business.",
          "Landing pages and offers that give people a clear reason to book.",
          "Making sure visitors who arrive from marketing can easily book, call or buy.",
        ],
      },
      {
        heading: "Website and marketing, handled together",
        paragraphs: [
          "Because Throne Technology builds the website, booking and integrations, marketing isn't planned in isolation. If the page people land on is slow, confusing or hard to book from, that gets fixed as part of the same conversation.",
        ],
      },
      {
        heading: "The offer",
        paragraphs: ["Ask about 3 months of marketing with no retainer."],
      },
    ],
    articles: [
      { path: "/2026/11/landing-page-vs-full-website.html", title: "Landing page vs full website: which your business actually needs" },
      { path: "/2026/12/domain-hosting-email-ownership.html", title: "Who should own your domain, hosting and business email: an account ownership checklist" },
    ],
  },
];

export const SERVICES_INDEX = {
  title: "Services: Websites, Booking Software, Integrations & Marketing | Throne Technology",
  description:
    "Throne Technology services for small businesses: websites, booking and custom software, business app integrations, and marketing with our partner Black Collar.",
  h1: "Services for businesses that run on bookings and customers",
  intro:
    "Websites, booking and custom software, business app integrations, and marketing with our partner Black Collar. Start with a free 15-minute call about what would bring you more bookings.",
  summaries: {
    websites: "Sites that load fast on a phone, show what you offer, and make it easy to book, call or buy.",
    "booking-custom-software":
      "Online booking, inquiry flows and custom tools that cut down the back-and-forth and admin.",
    "business-app-integrations":
      "Connect your website, CRM, payments, email and store apps so details aren't copied by hand.",
    marketing: "Campaigns and content, run with our partner Black Collar, that bring more of the right people to you.",
  } as Record<string, string>,
};

export function servicePath(slug: string): string {
  return SERVICES_INDEX_PATH + "/" + slug;
}
