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
  text: string;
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
  answer: string;
}

// Fields render in the order they are declared here.
export interface ServiceSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  items?: ServiceItem[];
  /** Render `items` as a numbered list. */
  ordered?: boolean;
  /** Paragraphs shown after the list. */
  closing?: string[];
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
        after: [
          "If some of that work involves reading emails, pulling details from documents or drafting replies, see our ",
          { href: "/services/ai-consulting-automation", label: "AI consulting and automation services" },
          ".",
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
  title: "Services: Websites, Software, Integrations & AI | Throne Technology",
  description:
    "Throne Technology services: websites, booking and custom software, business app integrations, AI consulting and automation, and marketing.",
  h1: "Services for businesses that run on bookings and customers",
  intro:
    "Websites, booking and custom software, business app integrations, AI consulting and automation, and marketing with our partner Black Collar. Start with a free 15-minute call about your business.",
  summaries: {
    websites: "Sites that load fast on a phone, show what you offer, and make it easy to book, call or buy.",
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
