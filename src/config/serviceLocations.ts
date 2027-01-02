// Service-plus-location pages and Areas we serve links.
// Free of imports so scripts/prerender.mjs can load this file.

export type ServiceLocationRichText = (string | { href: string; label: string })[];
export type ServiceLocationParagraph = string | ServiceLocationRichText;

export interface ServiceLocationItem {
  lead: string;
  href?: string;
  text: string | ServiceLocationRichText;
}

export interface ServiceLocationFaq {
  question: string;
  answer: string | ServiceLocationRichText;
}

export interface ServiceLocationSection {
  heading: string;
  paragraphs?: ServiceLocationParagraph[];
  items?: ServiceLocationItem[];
  ordered?: boolean;
  closing?: ServiceLocationParagraph[];
  after?: ServiceLocationRichText;
  subsections?: { heading: string; description: string }[];
  faqs?: ServiceLocationFaq[];
}

export interface ServiceLocationPageContent {
  path: string;
  title: string;
  description: string;
  h1: string;
  crumb: string;
  eyebrow: string;
  intro: string[];
  topRef: string;
  bottomRef: string;
  sections: ServiceLocationSection[];
  areaServed: { "@type": string; name: string }[];
  parent: { path: string; crumb: string };
  serviceName: string;
  serviceType: string;
  partnerNote: boolean;
}

export interface AreaLink {
  href: string;
  label: string;
}

export interface AreasWeServeBlock {
  intro: string;
  links: AreaLink[];
  groups?: { heading: string; links: AreaLink[] }[];
}

const NYC_AREA = [
  { "@type": "City", name: "New York City" },
  { "@type": "AdministrativeArea", name: "Manhattan" },
  { "@type": "AdministrativeArea", name: "Brooklyn" },
  { "@type": "AdministrativeArea", name: "Queens" },
  { "@type": "AdministrativeArea", name: "The Bronx" },
  { "@type": "AdministrativeArea", name: "Staten Island" },
];

const LI_AREA = [
  { "@type": "AdministrativeArea", name: "Long Island" },
  { "@type": "AdministrativeArea", name: "Nassau County" },
  { "@type": "AdministrativeArea", name: "Suffolk County" },
];

export const AREA_NAV_LINKS: AreaLink[] = [
  { href: "/web-design-nyc", label: "Web design in New York City" },
  { href: "/web-design-long-island", label: "Web design in Long Island" },
];

export const SERVICE_LOCATION_FOOTER_LINKS: AreaLink[] = [
  { href: "/shopify-developer-nyc", label: "Shopify developer in New York City" },
  { href: "/shopify-developer-long-island", label: "Shopify developer on Long Island" },
  { href: "/custom-booking-software-nyc", label: "Custom booking software in New York City" },
  { href: "/ai-automation-consultant-nyc", label: "AI automation consultant in New York City" },
];

const LOCATION_LINKS: AreaLink[] = [
  { href: "/web-design-nyc", label: "New York City web design and custom software" },
  { href: "/web-design-long-island", label: "Long Island web design and custom software" },
];

export const AREAS_WE_SERVE: Record<string, AreasWeServeBlock> = {
  services: {
    intro:
      "Throne Technology works with businesses across New York City and Long Island. Use the regional pages for a fuller picture of websites, Shopify, booking software and automation in each area.",
    links: LOCATION_LINKS,
    groups: [
      {
        heading: "New York City",
        links: [
          { href: "/shopify-developer-nyc", label: "Shopify developer in New York City" },
          { href: "/custom-booking-software-nyc", label: "Custom booking software in New York City" },
          { href: "/ai-automation-consultant-nyc", label: "AI automation consultant in New York City" },
        ],
      },
      {
        heading: "Long Island",
        links: [{ href: "/shopify-developer-long-island", label: "Shopify developer on Long Island" }],
      },
    ],
  },
  websites: {
    intro:
      "Website projects are scoped for businesses in all five New York City boroughs and across Nassau and Suffolk counties. The regional pages cover how local customers find, compare and contact a business from a phone.",
    links: LOCATION_LINKS,
  },
  "shopify-development": {
    intro:
      "Shopify work is available to clothing and retail brands in New York City and on Long Island. The pages below go deeper on hiring a Shopify developer in each area.",
    links: [
      ...LOCATION_LINKS,
      { href: "/shopify-developer-nyc", label: "Shopify developer in New York City" },
      { href: "/shopify-developer-long-island", label: "Shopify developer on Long Island" },
    ],
  },
  "booking-custom-software": {
    intro:
      "Custom booking and software projects are planned with teams in New York City and on Long Island. City studios, venues and offices can also read the dedicated booking page.",
    links: [
      ...LOCATION_LINKS,
      { href: "/custom-booking-software-nyc", label: "Custom booking software in New York City" },
    ],
  },
  "business-app-integrations": {
    intro:
      "Integrations are scoped for businesses that operate across New York City and Long Island, including teams that already use a CRM, calendar, payments or email tools.",
    links: LOCATION_LINKS,
  },
  "ai-consulting-automation": {
    intro:
      "AI consulting starts with the same workflow review for New York City and Long Island teams. City businesses can also read how an AI automation consultant approaches that first map.",
    links: [
      ...LOCATION_LINKS,
      { href: "/ai-automation-consultant-nyc", label: "AI automation consultant in New York City" },
    ],
  },
  marketing: {
    intro:
      "Marketing planned with our partner Black Collar is available alongside website work for businesses in New York City and on Long Island.",
    links: LOCATION_LINKS,
  },
};

export const SERVICE_LOCATIONS: ServiceLocationPageContent[] = [
  {
    path: "/shopify-developer-nyc",
    title: "Shopify Developer in New York City | Throne Technology",
    description:
      "Shopify development for New York City clothing and retail brands: custom Liquid themes, metafields, apps and store migrations for phone-first shoppers.",
    h1: "Shopify developer in New York City",
    crumb: "Shopify developer in New York City",
    eyebrow: "Shopify development · New York City",
    intro: [
      "A New York City clothing or retail store often reaches a point where the Shopify theme is still live, but nobody on the team wants to touch it. A seasonal drop needs a new collection layout. A pop-up weekend needs a landing page that matches the table at the door. Product pages take too long on a phone, or a stack of apps has made the admin harder to use than the store itself.",
      "Throne Technology builds and edits Shopify storefronts with Liquid, HTML, CSS and JavaScript for apparel and independent retail brands. This page is for NYC store owners deciding whether they need a Shopify developer, what that work usually covers, and how to prepare for a first conversation.",
    ],
    topRef: "location-shopify-developer-nyc-top",
    bottomRef: "location-shopify-developer-nyc",
    partnerNote: true,
    parent: { path: "/web-design-nyc", crumb: "New York City Web Design" },
    serviceName: "Shopify development in New York City",
    serviceType: "Shopify development",
    areaServed: NYC_AREA,
    sections: [
      {
        heading: "When an NYC store starts looking for a Shopify developer",
        paragraphs: [
          "The usual trigger is not a blank store. It is a store that already takes orders, but the current setup fights the way the brand sells. A theme installed years ago may still look acceptable on a laptop and fall apart on a subway connection. Collection filters may ignore the product details shoppers actually use, such as fit, drop name or in-store pickup. Staff may be pasting the same product copy into three apps because the theme cannot show a care note or a size chart in the right place.",
          "Another common situation is a catalog that outgrew the original templates. A brand that started with a dozen tees now carries colorways, kids' sizes and event-only items. If every new product needs a developer, or a workaround in the theme editor, the store is asking for structure rather than another banner.",
        ],
      },
      {
        heading: "Liquid themes, product data and app decisions",
        paragraphs: [
          [
            "Most of this work stays inside a Liquid theme. That means editing templates, sections and snippets so collection, product, cart and content pages match the catalog. Theme edits can also cover speed: oversized images, unused app scripts and extra fonts are frequent reasons a storefront feels slow on mobile. Our article on ",
            { href: "https://blog.thronetechnology.com/2026/11/website-speed-for-small-businesses.html", label: "website speed for small businesses" },
            " explains the first checks that apply to a store as well as a brochure site.",
          ],
          "Product data is the second layer. Metafields can hold fabric, measurements, drop notes or wholesale details without stuffing them into the product description. When those fields are planned before a redesign, the theme can display them consistently instead of relying on one-off HTML in each product.",
          [
            "Not every missing feature needs a private app. A public Shopify app is enough when the store only needs a standard capability the app already provides. Shopify Flow can handle simple store rules, such as tagging an order or notifying staff, without custom code. A private app is more reasonable when the store needs a workflow that apps and Flow cannot express, or when several subscriptions are doing overlapping jobs. The guide ",
            { href: "https://blog.thronetechnology.com/2026/11/shopify-apps-vs-custom-app.html", label: "Shopify apps vs a custom app" },
            " walks through those signs. If you are comparing ongoing app cost with a custom build, the ",
            { href: "/tools/shopify-app-cost-calculator", label: "Shopify app cost calculator" },
            " uses your own figures.",
          ],
          [
            "Some brands later ask whether a headless storefront would be faster or more flexible. For most independent NYC shops, a well-built Liquid theme is the clearer starting point. ",
            { href: "https://blog.thronetechnology.com/2026/12/headless-shopify-vs-liquid-theme.html", label: "Headless Shopify vs a Liquid Theme" },
            " covers when each approach fits.",
          ],
        ],
      },
      {
        heading: "How NYC brands actually sell",
        paragraphs: [
          "These examples are planning situations, not client stories. A clothing brand may release a small collection on a Friday, sell through Instagram and in a weekend pop-up, and still need the same product records to stay accurate in Shopify. The store then has to handle a short burst of phone traffic, a size that sells out in the shop, and a customer who wants to buy the remaining pieces online the next morning.",
          "A shop that sells both in person and online may need collection pages that match the floor display, a clear shipping-or-pickup choice, and product pages that load before a shopper walks away. None of that requires inventing a new platform. It does require templates, inventory notes and checkout settings that a small team can keep current after launch.",
          "Connecting the store to email, a CRM or another business system is a separate decision, scoped after the storefront itself is understandable.",
        ],
      },
      {
        heading: "Redesigns, migrations and what to prepare",
        paragraphs: [
          "A redesign or platform move should keep useful URLs where possible and redirect the rest. Product, collection and policy paths are mapped before launch.",
          "Before a first call, it helps to list the templates that feel broken, the apps currently installed, the products that are hard to present, and any URLs that must survive. Screenshots from a phone are more useful than a general request to make the store look premium. If content or photos are not ready, say so; that changes the schedule.",
          "Scope usually depends on the number of templates, how complex the catalog is, whether metafields or a private app are required, and how much migration or redirect work the current store needs. A theme cleanup is a different project from rebuilding collection logic and connecting orders to another system.",
        ],
      },
      {
        heading: "Related Shopify work and next steps",
        paragraphs: [
          [
            "Published storefronts include ",
            { href: "/projects/fruits-of-my-labor", label: "Fruits Of My Labor" },
            ", a Shopify clothing storefront for FOML NYC, and ",
            { href: "/projects/intuition-516", label: "Intuition 516" },
            ", a Shopify storefront for the Intuition 516 clothing brand. Both were built with Liquid, HTML, CSS and JavaScript.",
          ],
          [
            "For the full service description, see ",
            { href: "/services/shopify-development", label: "Shopify development" },
            ". Broader website and software work for the city is on ",
            { href: "/web-design-nyc", label: "New York City web design" },
            ". Brands on Long Island can also read ",
            { href: "/shopify-developer-long-island", label: "Shopify developer on Long Island" },
            ".",
          ],
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "Do you only redesign Shopify themes, or can you work inside the theme we already use?",
            answer:
              "Both. Some stores need targeted Liquid edits, speed work or metafield displays. Others need a broader template rebuild. The first call is used to see which of those matches the current store.",
          },
          {
            question: "Can you migrate our current store without changing every product URL?",
            answer:
              "We map existing product, collection and content paths before launch and add redirects where a path has to change. The goal is to keep useful URLs and avoid a silent break for returning shoppers.",
          },
          {
            question: "Should we replace our Shopify apps before hiring a developer?",
            answer:
              "Not automatically. We review which apps still earn their place, which jobs Flow can handle, and which gaps actually need custom code.",
          },
          {
            question: "What should we send before the first Shopify conversation?",
            answer:
              "The store URL, a short list of pages or products that are hard to manage, the apps you rely on, and any launch date tied to a drop or event. Phone screenshots help.",
          },
          {
            question: "Will we keep ownership of the Shopify account after launch?",
            answer:
              "Yes. The store, domain and related accounts stay in the business's name. We work in those accounts rather than holding the store on a platform you cannot access.",
          },
        ],
      },
    ],
  },
  {
    path: "/shopify-developer-long-island",
    title: "Shopify Developer on Long Island | Throne Technology",
    description:
      "Shopify development for Long Island retailers and brands across Nassau and Suffolk, including catalogs, local pickup, shipping and remote project reviews.",
    h1: "Shopify developer on Long Island",
    crumb: "Shopify developer on Long Island",
    eyebrow: "Shopify development · Long Island",
    intro: [
      "Long Island retailers and clothing brands often sell to nearby shoppers and to customers who will never visit the store. A basic brochure site, a marketplace listing or a cash-and-card counter can carry the business for a while. The strain shows up when inventory, pickup requests and online orders live in different places, or when a holiday display has no matching collection on the website.",
      "Throne Technology builds Shopify storefronts with Liquid, HTML, CSS and JavaScript. We work remotely with Long Island clients by video call and email. This page covers how a store project can start, what a small team needs after launch, and which decisions change the scope.",
    ],
    topRef: "location-shopify-developer-long-island-top",
    bottomRef: "location-shopify-developer-long-island",
    partnerNote: true,
    parent: { path: "/web-design-long-island", crumb: "Long Island Web Design" },
    serviceName: "Shopify development on Long Island",
    serviceType: "Shopify development",
    areaServed: LI_AREA,
    sections: [
      {
        heading: "Moving a Long Island shop onto Shopify",
        paragraphs: [
          [
            "Some businesses are not replacing a tired theme. They are leaving a general website builder, a marketplace storefront or a process that still depends on phone orders. If the current site cannot hold a real catalog, checkout and order emails, Shopify is often a clearer next step than stretching the old site further. ",
            { href: "https://blog.thronetechnology.com/2026/11/website-builder-vs-custom-website.html", label: "Website builder vs custom website" },
            " is a useful comparison when the question is still whether a builder is enough.",
          ],
          "A first Shopify catalog should be something two people can maintain. That usually means a short set of collections, consistent product titles, and option names that match how staff already talk about size or color. Extra collections created for a single weekend tend to linger and confuse both shoppers and the people packing orders.",
        ],
      },
      {
        heading: "Local pickup, delivery and shipping together",
        paragraphs: [
          "A Nassau or Suffolk store may want nearby customers to collect an order, while other buyers expect standard shipping. Those choices belong in the store setup and in the product pages, not in a buried FAQ that staff have to repeat by phone. Pickup instructions, cutoff notes and which items cannot ship are content decisions as much as theme decisions.",
          "Holiday and seasonal merchandising creates a similar planning problem. A gift collection, a school-season range or a short collaboration needs a place on the storefront that can be unpublished later without dismantling the rest of the catalog. The theme should make that swap possible for the owner after handover.",
        ],
      },
      {
        heading: "Keeping product details and orders usable",
        paragraphs: [
          [
            "As a catalog grows, descriptions alone stop being enough. Metafields and metaobjects can store structured details, such as materials or care, and reuse them across products. ",
            { href: "https://blog.thronetechnology.com/2026/12/shopify-metafields-vs-metaobjects.html", label: "Shopify Metafields vs Metaobjects" },
            " explains the difference in plain language.",
          ],
          [
            "Online orders also need a path into the rest of the business. That might mean a staff notification, a customer email that matches the pickup choice, or a later connection to inventory or a customer record. Shopify Flow can cover some of those rules before anyone writes custom code. ",
            { href: "https://blog.thronetechnology.com/2026/12/shopify-flow-automation-guide.html", label: "Shopify Flow: What to Automate Before Custom Code" },
            " is the right place to start that conversation.",
          ],
          "After launch, the store has to stay maintainable. Owners should be able to add a product, change a collection image and update a policy page without opening the theme code. Custom sections are useful only if the team that inherits them can still edit the content.",
        ],
      },
      {
        heading: "How a remote Long Island project runs",
        paragraphs: [
          "The first conversation is a video call or a scheduled phone call. We look at the current site or sales process, the catalog, and whether the first phase is a new store, a theme rebuild or a cleanup of an existing Shopify shop. The written scope then lists templates, catalog work, integrations and the review points.",
          "You review the store on a staging link from your own phone and computer. Feedback is collected in writing so product and shipping decisions do not get lost between calls. At launch, the Shopify account, domain and related tools remain in the business's name.",
          "Scope is driven by how many templates the store needs, how messy the current product data is, whether pickup and shipping rules need custom presentation, and whether orders must connect to another system on day one. A catalog cleanup with a standard theme structure is a smaller project than a migration plus custom order notifications.",
        ],
      },
      {
        heading: "Published storefronts and related pages",
        paragraphs: [
          [
            "Our Long Island portfolio includes ",
            { href: "/projects/intuition-516", label: "Intuition 516" },
            ", a Shopify storefront for that clothing brand. ",
            { href: "/projects/fruits-of-my-labor", label: "Fruits Of My Labor" },
            " is a separate Shopify clothing storefront for FOML NYC. ",
            { href: "/projects/sour-audio", label: "Sour Audio" },
            " is an e-commerce website for a record label; it is another published store, not a Shopify build.",
          ],
          [
            "The parent service page is ",
            { href: "/services/shopify-development", label: "Shopify development" },
            ". Regional context for websites and software is on ",
            { href: "/web-design-long-island", label: "Long Island web design" },
            ". City apparel stores can compare notes on ",
            { href: "/shopify-developer-nyc", label: "Shopify developer in New York City" },
            ".",
          ],
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "Can a Long Island store offer pickup and shipping on the same Shopify site?",
            answer:
              "Yes, if those options are planned in the store settings and explained on the product or cart pages. The exact rules depend on which items can be collected and which must ship.",
          },
          {
            question: "Do we need to visit an office for Shopify reviews?",
            answer:
              "No. Long Island projects run remotely by video call and email, with a staging link you can open on your own schedule.",
          },
          {
            question: "What if our products currently live on a marketplace or a basic website?",
            answer:
              "We start by listing the products, options and pages that must move, then decide which URLs or listings need redirects or a clean shutdown after the Shopify store is ready.",
          },
          {
            question: "Who updates the catalog after the store launches?",
            answer:
              "Your team should be able to add products and edit collections in Shopify. We can stay on for later changes, or hand the store over with notes on the custom theme pieces.",
          },
          {
            question: "What changes the scope of a Long Island Shopify project?",
            answer:
              "Template count, catalog cleanup, pickup and shipping presentation, and any connection to email, inventory or customer records. Those items are listed in the written scope before work starts.",
          },
        ],
      },
    ],
  },
  {
    path: "/custom-booking-software-nyc",
    title: "Custom Booking Software in New York City | Throne Technology",
    description:
      "Custom booking software for New York City studios, venues and offices whose scheduling does not fit a stock calendar. Built with React, TypeScript and Rails.",
    h1: "Custom booking software in New York City",
    crumb: "Custom booking software in New York City",
    eyebrow: "Booking and custom software · New York City",
    intro: [
      "Some New York City businesses can use an off-the-shelf calendar and be done. Others cannot. A studio may share rooms across instructors. A venue may take date requests rather than instant bookings. A clinic or professional office may need an intake form, a staff review step and a rule that two appointment types cannot sit back to back. When those rules live in a spreadsheet, a group text and a public calendar, double bookings and missed follow-ups become ordinary.",
      "Throne Technology builds booking systems and custom web applications with React, TypeScript and Ruby on Rails. This page is for NYC teams deciding whether custom software is justified, what a first phase should include, and how ownership works at launch.",
    ],
    topRef: "location-custom-booking-software-nyc-top",
    bottomRef: "location-custom-booking-software-nyc",
    partnerNote: true,
    parent: { path: "/web-design-nyc", crumb: "New York City Web Design" },
    serviceName: "Custom booking software in New York City",
    serviceType: "Custom booking software",
    areaServed: NYC_AREA,
    sections: [
      {
        heading: "When a stock booking tool is enough",
        paragraphs: [
          "A single practitioner with one appointment length, open hours and a simple confirmation email can often stay on a hosted scheduler. The same is true for a small salon that only needs clients to pick an open chair and receive a reminder. Paying for custom software in that situation adds maintenance without removing a real constraint.",
          "Custom work becomes reasonable when the public calendar cannot express the business. Examples include several rooms, staff with different skills, buffers for setup, date requests that a manager must approve, or a customer record that has to travel into a CRM after the booking. Those are planning cases, not claims about a particular Throne Technology client.",
        ],
      },
      {
        heading: "Designing the customer flow and the staff view",
        paragraphs: [
          "The customer path should ask only for what the business needs to accept or decline the request: the service, the time or date window, and any intake answers that change availability. A long form that repeats questions the calendar already knows will lose people on a phone.",
          "Behind that form, staff need a view of pending requests, confirmed bookings, cancellations and the rooms or people involved. Permissions matter. A front-desk user may confirm times without seeing every internal note. An instructor may see only their own schedule. Those rules belong in the first scope if more than one person will use the tool.",
          "Rescheduling and cancellation should follow the same rules as a new booking. If a customer can move a time without checking buffers, the custom system has only moved the conflict. Confirmations and reminders are part of the flow, and they should say what happens next rather than leaving the customer to call.",
        ],
      },
      {
        heading: "A hypothetical studio week",
        paragraphs: [
          "Imagine a Brooklyn studio with two rooms and four instructors. A customer wants a Saturday session that needs the larger room and an instructor who can teach that class. The public form offers only combinations that are actually free, including a setup buffer before the next booking. The customer submits an intake answer about experience level. A coordinator sees the request, confirms it, and the customer receives a confirmation. If the instructor later marks the time unavailable, staff can offer another slot without rebuilding the week by hand.",
          "This walkthrough is hypothetical. It shows the kind of rules a custom system can hold: room, person, buffer, intake and a staff confirmation. An off-the-shelf tool might cover part of that list. The decision to build custom software depends on how many of those rules are non-negotiable.",
        ],
      },
      {
        heading: "Connections, privacy and a first phase",
        paragraphs: [
          [
            "Bookings rarely stay inside the calendar. A confirmed time may need to appear on a staff calendar, create or update a CRM record, trigger a payment, or send an email. The planning guide ",
            { href: "https://blog.thronetechnology.com/2026/11/connect-website-crm-payments-email.html", label: "How to connect your website, CRM, payments and email" },
            " covers that map before anyone starts wiring tools together.",
          ],
          [
            "Public forms also attract spam. ",
            { href: "https://blog.thronetechnology.com/2026/12/website-forms-and-spam.html", label: "Website forms and spam" },
            " explains how to protect a form without blocking real inquiries. Access to booking records should be limited to the people who need them, and customer details should not sit in a shared inbox as the only copy.",
          ],
          [
            "A first phase is usually one booking path, the staff view needed to run it, and the one or two connections required at launch. Extra locations, extra appointment types and later reports can wait. ",
            { href: "https://blog.thronetechnology.com/2026/11/prepare-before-hiring-developer.html", label: "What to prepare before hiring a developer" },
            " lists the decisions worth writing down before that scope is drafted. Timeline and cost follow the number of roles, the availability rules, the integrations and whether existing records must be imported.",
          ],
          "At launch, the application, domain and cloud accounts stay under the business's control. Documentation should say how staff confirm a booking and how a developer can find the availability rules later.",
        ],
      },
      {
        heading: "Related custom software",
        paragraphs: [
          [
            "Published applications include ",
            { href: "/projects/queens-avengers", label: "Queens Avengers" },
            ", a full-stack React, TypeScript and Ruby on Rails application for a youth football organization, with registration, schedules and different views for administrators, coaches, parents and players. That project is related custom software; it is not described here as a public booking system.",
          ],
          [
            { href: "/projects/black-collar", label: "Black Collar" },
            " covers internal tools and customer-facing applications developed for Black Collar Media Group. ",
            { href: "/projects/links", label: "Links" },
            " is a separate React and Rails application for managing that organization's link campaigns. Neither project is presented as a booking product.",
          ],
          [
            "The parent service page is ",
            { href: "/services/booking-custom-software", label: "booking and custom software" },
            ". City website and software context is on ",
            { href: "/web-design-nyc", label: "New York City web design" },
            ".",
          ],
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "How do we know a hosted scheduler is no longer enough?",
            answer:
              "If staff still keep a second calendar, a spreadsheet or a message thread to enforce rooms, buffers or approvals, the hosted tool is not holding the real rules.",
          },
          {
            question: "Can customers reschedule without calling the front desk?",
            answer:
              "They can, if the same availability rules apply to a change as to a new booking. That behavior is specified in the scope rather than assumed.",
          },
          {
            question: "What stack do you use for custom booking software?",
            answer:
              "Custom applications are built with React, TypeScript and Ruby on Rails, matching the stack used on our published full-stack work.",
          },
          {
            question: "What belongs in a first booking-software phase?",
            answer:
              "One customer path, the staff screens needed to run it, and the connections required at launch. Extra locations or reports can follow once that path is in use.",
          },
          {
            question: "Who owns the booking application after launch?",
            answer:
              "The business does. Accounts, the domain and the code repository are set up so the team is not locked into a system it cannot access.",
          },
        ],
      },
    ],
  },
  {
    path: "/ai-automation-consultant-nyc",
    title: "AI Automation Consultant in New York City | Throne Technology",
    description:
      "AI automation consulting for New York City businesses, starting with the AI Workflow Map to review repetitive work and decide where AI is actually useful.",
    h1: "AI automation consultant in New York City",
    crumb: "AI automation consultant in New York City",
    eyebrow: "AI consulting and automation · New York City",
    intro: [
      "New York City teams already have inboxes, CRMs, spreadsheets and customer records. The question is rarely whether someone has opened an AI chat tool. It is whether a repeated weekly task, such as sorting inquiries, copying details out of a PDF, or drafting the same follow-up, is a fit for automation, a simpler rule, or a process change that does not need AI at all.",
      "Throne Technology acts as an AI automation consultant and as the team that can build the first workflow. The starting point is the AI Workflow Map, our AI audit. This page explains how that review works for NYC agencies, retailers, service businesses and professional teams, and when we would advise against adding AI.",
    ],
    topRef: "location-ai-automation-consultant-nyc-top",
    bottomRef: "location-ai-automation-consultant-nyc",
    partnerNote: true,
    parent: { path: "/web-design-nyc", crumb: "New York City Web Design" },
    serviceName: "AI automation consulting in New York City",
    serviceType: "AI consulting and AI workflow automation",
    areaServed: NYC_AREA,
    sections: [
      {
        heading: "Finding the repetitive work first",
        paragraphs: [
          "A useful review starts with tasks a person already repeats, not with a list of AI products. Typical candidates are an inbox that mixes sales questions, vendor mail and existing-customer requests; forms or PDFs whose details are retyped into another system; and follow-up drafts that a staff member rewrites from the same notes every afternoon.",
          "Some of those tasks are better handled by a rule or an integration. If every message with a certain subject should go to one folder, a filter may be enough. If a booking confirmation should create a CRM record, that is an integration question. AI is more plausible when the input varies and a person still needs to judge the result.",
        ],
      },
      {
        heading: "What the AI Workflow Map covers",
        paragraphs: [
          "The AI Workflow Map reviews up to three workflows the team repeats every week. Within 10 business days it produces a written plan ranking the top three AI opportunities by the hours each could save, one quick win set up for the team, such as a tested set of prompts or an inbox sorting rule, a data-safety checklist covering which AI tools may be used and what information can go into them, and a quote and timeline for building the first automation.",
          "You fill out an intake form and review the workflows on one 60-minute call. The Map has a fixed fee, stated before you commit. If you continue with the build within 30 days, that fee is credited toward the build. If the Map finds nothing worth automating, the fee is refunded. Those terms match the AI consulting service page; this page does not add a separate package.",
        ],
      },
      {
        heading: "Building into tools the team already uses",
        paragraphs: [
          "When a workflow is worth building, the automation should land in the inbox, CRM, helpdesk, spreadsheet or store the team already opens. A separate AI window that nobody checks will not change the week. Customer-facing output, including a drafted reply, stays behind a human review step.",
          [
            "Connections between systems still matter. ",
            { href: "https://blog.thronetechnology.com/2026/12/webhooks-vs-api-polling.html", label: "Webhooks vs API polling" },
            " explains how apps can stay in sync. A store or operations team that only needs a simple Shopify rule should look at Flow before custom code; see ",
            { href: "https://blog.thronetechnology.com/2026/12/shopify-flow-automation-guide.html", label: "Shopify Flow: What to Automate Before Custom Code" },
            ". The broader map of website, CRM, payments and email is in ",
            { href: "https://blog.thronetechnology.com/2026/11/connect-website-crm-payments-email.html", label: "How to connect your website, CRM, payments and email" },
            ".",
          ],
          "Accounts stay in the business's name. The data-safety checklist is there because staff need a written rule for what may be pasted into an AI tool. An automation that requires handing a vendor unrestricted access to customer records is a reason to stop and redesign the workflow.",
        ],
      },
      {
        heading: "General NYC scenarios, and when to skip AI",
        paragraphs: [
          "An agency might want incoming briefs sorted and summarized before a producer reads them. A retailer might want product-question drafts prepared from existing catalog copy. A service business might want form submissions grouped by urgency. A professional office might want a first-pass extract from a standard intake PDF. These are general situations. They are not descriptions of completed Throne Technology AI projects.",
          "We would advise against AI when the task is rare, when the source data is too inconsistent to review, when a mistake would go out to a customer without a person checking it, or when a filter or integration already solves the problem. Keeping an automation also needs a baseline the team already trusts: how long the task takes today, how often it is wrong, and who reviews the output. Those measures come from the client's own records. We do not quote invented savings.",
        ],
      },
      {
        heading: "Related applications and service pages",
        paragraphs: [
          [
            { href: "/projects/black-collar", label: "Black Collar" },
            " is a published project covering internal tools and customer-facing applications for Black Collar Media Group. The listed stack includes GoHighLevel and AI/ML. This page does not claim specific AI features on that project.",
          ],
          [
            { href: "/projects/links", label: "Links" },
            " is a React and Rails application for campaign links, click tracking and alerts. ",
            { href: "/projects/queens-avengers", label: "Queens Avengers" },
            " includes team announcements and administration for different user groups. Both are related custom software, not AI case studies.",
          ],
          [
            "Read the full offer on ",
            { href: "/services/ai-consulting-automation", label: "AI consulting and automation" },
            ". Broader city services are on ",
            { href: "/web-design-nyc", label: "New York City web design" },
            ".",
          ],
        ],
      },
      {
        heading: "Frequently asked questions",
        faqs: [
          {
            question: "Do we have to buy the AI Workflow Map before a free first call?",
            answer:
              "No. The free 15-minute call is used to hear which tasks take time and whether the Map is a reasonable next step.",
          },
          {
            question: "How many workflows does the Map review?",
            answer:
              "Up to three workflows the team repeats every week. The written plan ranks the top opportunities from that review.",
          },
          {
            question: "Will an automation email customers without a person checking it?",
            answer:
              "The workflows we build include a human review step for customer-facing output. Staff approve that output before it is sent.",
          },
          {
            question: "What if a simpler rule would do the job?",
            answer:
              "Then we recommend the rule or the integration. The Map is allowed to conclude that AI is the wrong tool for a workflow.",
          },
          {
            question: "How do we decide later whether to keep the automation?",
            answer:
              "Compare the live workflow with the baseline your team recorded before the build: time spent, review effort and the kinds of errors that still appear.",
          },
        ],
      },
    ],
  },
];

export function serviceLocationByPath(path: string): ServiceLocationPageContent | undefined {
  return SERVICE_LOCATIONS.find((page) => page.path === path);
}
