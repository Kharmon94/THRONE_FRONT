// Published project catalog. This file is the static source for homepage,
// /projects, and the project detail pages. Keep it free of imports so
// scripts/prerender.mjs can load it with loadTs().
//
// Only the six published projects belong here. Do not invent client names,
// years, problem statements, features, or metrics.

export interface CatalogLink {
  href: string;
  label: string;
}

export interface CatalogProject {
  slug: string;
  title: string;
  category: string;
  featured: boolean;
  live: string;
  image: string;
  hasDetailPage: boolean;
  stack: string[];
  summary: string;
  pageTitle?: string;
  pageDescription?: string;
  eyebrow?: string;
  overview?: string[];
  built?: string[];
  storefront?: string[];
  currentSiteHeading?: string;
  currentSiteIntro?: string;
  schemaType?: "WebSite" | "SoftwareApplication" | "CreativeWork";
  related?: CatalogLink[];
}

export const PROJECTS_CATALOG: CatalogProject[] = [
  {
    slug: "queens-avengers",
    title: "Queens Avengers",
    category: "Web App",
    featured: true,
    live: "https://www.queensavengers.com/",
    image: "/images/projects/queens-avengers.webp",
    hasDetailPage: true,
    schemaType: "SoftwareApplication",
    stack: ["React", "TypeScript", "Ruby on Rails"],
    summary:
      "A full-stack application for the Queens Avengers youth football team, built with React, TypeScript and Ruby on Rails.",
    pageTitle: "Queens Avengers Web App Case Study | Throne Technology",
    pageDescription:
      "Full-stack web application built for the Queens Avengers youth football organization using React, TypeScript and Ruby on Rails.",
    eyebrow: "Web App · New York City",
    overview: [
      "Queens Avengers is a youth football organization whose administrators, coaches, parents and players each need a different view of the season. The Queens Avengers app brings team management for all of these groups into one portal.",
    ],
    built: [
      "Administrators manage seasons, registration windows, teams, rosters and coaching staff, and can schedule team announcements.",
      "Coaches have tools for practice sessions, attendance, player evaluations, playbooks and game film.",
      "Parents and players can see their schedules and announcements, view shared documents, and visit the team store.",
      "The React and TypeScript frontend connects to a Ruby on Rails backend.",
    ],
    related: [
      { href: "/services/booking-custom-software", label: "Booking & custom software" },
      { href: "/web-design-nyc", label: "New York City web design" },
      { href: "/projects", label: "All projects" },
    ],
  },
  {
    slug: "links",
    title: "Links",
    category: "SaaS",
    featured: false,
    live: "https://links.blackcollar.io",
    image: "/images/projects/links.webp",
    hasDetailPage: true,
    schemaType: "SoftwareApplication",
    stack: ["React", "Ruby on Rails"],
    summary: "A React and Rails application for managing Black Collar Media Group's link campaigns.",
    pageTitle: "Links SaaS Application Case Study | Throne Technology",
    pageDescription:
      "Custom React and Ruby on Rails SaaS application built to manage link campaigns for Black Collar Media Group.",
    eyebrow: "SaaS · React and Ruby on Rails",
    overview: [
      "Black Collar Media Group uses Links to manage its link campaigns. The application combines link creation, campaign organization and click tracking in one place.",
    ],
    built: [
      "Users can create shortened links or randomizer links that send visitors to one of several destinations according to assigned weights.",
      "Links can be grouped by campaign and given campaign tracking parameters, or published on a verified custom domain.",
      "The application records clicks and can send alerts when a link or campaign reaches a set click milestone.",
      "Workspaces organize links and campaigns and control which team members have access. The application is built with React and Ruby on Rails.",
    ],
    related: [
      { href: "/services/booking-custom-software", label: "Booking & custom software" },
      { href: "/services/business-app-integrations", label: "Business app integrations" },
      { href: "/projects", label: "All projects" },
    ],
  },
  {
    slug: "fruits-of-my-labor",
    title: "Fruits Of My Labor",
    category: "E-Commerce",
    featured: false,
    live: "https://www.fruitsofmylabornyc.com/",
    image: "/images/projects/fruits-of-my-labor.webp",
    hasDetailPage: true,
    schemaType: "WebSite",
    stack: ["Shopify", "Shopify Liquid", "HTML5", "CSS", "Vanilla JavaScript"],
    summary: "A Shopify clothing storefront for FOML NYC, built with Liquid, HTML, CSS and JavaScript.",
    pageTitle: "Fruits Of My Labor Shopify Storefront | Throne Technology",
    pageDescription:
      "Custom Shopify clothing storefront for FOML NYC built with Shopify Liquid, HTML5, CSS and JavaScript.",
    eyebrow: "E-Commerce · Shopify",
    overview: [
      "Fruits Of My Labor (FOML NYC) is a clothing brand with an online store built on Shopify. Throne Technology built the storefront with Shopify Liquid, HTML, CSS and JavaScript.",
    ],
    storefront: [
      "Shoppers can browse separate collections for tees, bottoms, outerwear and accessories, or search the catalog.",
      "Product pages let shoppers choose available options, such as color and size, before adding an item to the cart.",
      "The store also links shoppers to order tracking, news and updates, and a community page.",
    ],
    related: [
      { href: "/services/shopify-development", label: "Shopify development" },
      { href: "/web-design-nyc", label: "New York City web design" },
      { href: "/projects", label: "All projects" },
    ],
  },
  {
    slug: "intuition-516",
    title: "Intuition 516",
    category: "E-Commerce",
    featured: false,
    live: "https://www.intuition516.com/",
    image: "/images/projects/intuition-516.webp",
    hasDetailPage: true,
    schemaType: "WebSite",
    stack: ["Shopify", "Shopify Liquid", "HTML5", "CSS", "JavaScript"],
    summary: "A Shopify storefront for the Intuition 516 clothing brand, built with Liquid, HTML, CSS and JavaScript.",
    pageTitle: "Intuition 516 Shopify Storefront | Throne Technology",
    pageDescription:
      "Shopify storefront for the Intuition 516 clothing brand, built with Liquid, HTML, CSS and JavaScript, plus notes on the current public store.",
    eyebrow: "E-Commerce · Shopify",
    overview: [
      "The public projects record describes Intuition 516 as a Shopify storefront for the Intuition 516 clothing brand, built with Liquid, HTML, CSS and JavaScript. The existing Long Island page calls Intuition 516 a Long Island clothing brand.",
    ],
    built: [
      "The published stack for this storefront is Shopify, Shopify Liquid, HTML5, CSS and JavaScript.",
      "The project record does not list later theme changes, apps or catalog updates beyond that original storefront description.",
    ],
    storefront: [
      "The current public store lists hats, T-shirts, activewear, kids' clothing, swimwear and casual pieces.",
      "Shoppers can search the catalog and open a News section.",
      "The storefront currently presents the brand as Intuition NY on the public pages.",
    ],
    related: [
      { href: "/services/shopify-development", label: "Shopify development" },
      { href: "/web-design-long-island", label: "Long Island web design" },
      { href: "/projects", label: "All projects" },
    ],
  },
  {
    slug: "black-collar",
    title: "Black Collar",
    category: "Web App",
    featured: false,
    live: "https://www.blackcollar.io/",
    image: "/images/projects/black-collar.webp",
    hasDetailPage: true,
    schemaType: "SoftwareApplication",
    stack: ["React", "Ruby on Rails", "Ruby", "HTML5", "CSS", "JavaScript", "GoHighLevel", "TypeScript", "AI/ML"],
    summary: "Internal tools and customer-facing applications developed for Black Collar Media Group.",
    pageTitle: "Black Collar Web Applications | Throne Technology",
    pageDescription:
      "Internal tools and customer-facing applications developed for Black Collar Media Group, with notes on the current public Black Collar website.",
    eyebrow: "Web App · Black Collar Media Group",
    overview: [
      "The public projects record describes this work as internal tools and customer-facing applications developed for Black Collar Media Group. The listed stack includes React, Ruby on Rails, Ruby, HTML5, CSS, JavaScript, GoHighLevel, TypeScript and AI/ML.",
    ],
    built: [
      "Throne Technology's published description is limited to internal tools and customer-facing applications for Black Collar Media Group.",
      "The related Links project is a separate React and Rails application for managing Black Collar Media Group's link campaigns.",
    ],
    currentSiteHeading: "The website today",
    currentSiteIntro: "The current public site:",
    storefront: [
      "The current public Black Collar website is a Shopify store that sells NFC keychains and review stands.",
      "Public service pages describe AI reputation management, an AI website chatbot with appointment booking, and SEO.",
      "Those current store and service pages are observations of the live site. They are not a claim that Throne Technology built the current Shopify store.",
    ],
    related: [
      { href: "/services/booking-custom-software", label: "Booking & custom software" },
      { href: "/services/business-app-integrations", label: "Business app integrations" },
      { href: "/projects/links", label: "Links" },
      { href: "/projects", label: "All projects" },
    ],
  },
  {
    slug: "sour-audio",
    title: "Sour Audio",
    category: "Web App",
    featured: false,
    live: "https://www.souraudio.com/",
    image: "/images/projects/sour-audio.webp",
    hasDetailPage: true,
    schemaType: "WebSite",
    stack: ["Squarespace", "HTML5", "CSS"],
    summary: "An e-commerce website for record label Sour Audio, built with Squarespace, HTML and CSS.",
    pageTitle: "Sour Audio E-Commerce Website | Throne Technology",
    pageDescription:
      "E-commerce website for record label Sour Audio, originally built with Squarespace, HTML and CSS, plus notes on the current public site.",
    eyebrow: "E-Commerce · Record label",
    overview: [
      "The public projects record describes Sour Audio as an e-commerce website for record label Sour Audio, built with Squarespace, HTML and CSS.",
    ],
    built: [
      "The published stack for the original build is Squarespace, HTML5 and CSS.",
      "The project record does not list later platform or design changes beyond that original e-commerce description.",
    ],
    currentSiteHeading: "The website today",
    currentSiteIntro: "The current public site:",
    storefront: [
      "The current homepage title is Sour Audio — POTENT MUSIC, and the main heading reads POTENT MUSIC.",
      "The public navigation includes Home, Artists, Limelight and Shop.",
      "The Artists page lists the label's current artists, each with a profile link.",
      "The Shop page describes official merch from Sour Audio artists and the label, with T-shirt and hat categories.",
    ],
    related: [
      { href: "/services/websites", label: "Website design" },
      { href: "/projects", label: "All projects" },
    ],
  },
];

export function projectPath(slug: string): string {
  return "/projects/" + slug;
}

export function detailProjectBySlug(slug: string): CatalogProject | undefined {
  return PROJECTS_CATALOG.find((project) => project.hasDetailPage && project.slug === slug);
}

export function catalogProjectByKey(key: string): CatalogProject | undefined {
  const normalized = key.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return PROJECTS_CATALOG.find(
    (project) =>
      project.slug === normalized ||
      project.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") === normalized,
  );
}
