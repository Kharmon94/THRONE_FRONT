// Build-time prerender for the crawlable pages.
//
// Runs after `vite build`. For every page that has its own path, it writes a
// static HTML file into dist/ with that page's own <title>, meta description,
// self-referencing canonical and Open Graph tags. For the service pages it also
// writes the page content into #root, so search engines and visitors without
// JavaScript see the content. React replaces that markup with the interactive
// page when the bundle loads (same content, same source: src/config/services.ts).
//
// Files written:
//   dist/services.html, dist/services/<slug>.html   -> /services, /services/<slug>
//   dist/appointments.html                          -> /appointments
//   dist/projects.html                              -> /projects
//   dist/projects/<slug>.html                       -> /projects/<slug>
//   dist/tools/shopify-app-cost-calculator.html     -> /tools/shopify-app-cost-calculator
//   dist/privacy.html, dist/newsletter.html         -> /privacy, /newsletter
// public/serve.json rewrites each path to its file.

import ts from "typescript";
import { mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

// Load the TypeScript content/config modules by transpiling them with the
// project's own TypeScript (a dev dependency), so no extra package is needed.
async function loadTs(entry, name) {
  const dir = path.join(root, "node_modules", ".prerender");
  mkdirSync(dir, { recursive: true });
  let src = readFileSync(path.join(root, entry), "utf8");
  // These modules read build-time env; at prerender time use their defaults.
  src = src.replace(/import\.meta\.env\.(\w+)/g, "undefined");
  const { outputText } = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  const outfile = path.join(dir, name + ".mjs");
  writeFileSync(outfile, outputText);
  return import(pathToFileURL(outfile).href);
}

const { SERVICES, SERVICES_INDEX, SERVICES_INDEX_PATH, BLOG_ORIGIN, servicePath } = await loadTs(
  "src/config/services.ts",
  "services",
);
const { PROJECTS_CATALOG, projectPath } = await loadTs("src/config/projects.ts", "projects");
const {
  SERVICE_LOCATIONS,
  AREAS_WE_SERVE,
  AREA_NAV_LINKS,
  SERVICE_LOCATION_FOOTER_LINKS,
} = await loadTs("src/config/serviceLocations.ts", "serviceLocations");
const {
  BOOKING_PARTNER_LINE,
  BOOKING_OFFER_LINE,
  INTERNAL_BOOKING_PATH,
  PARTNER_URL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_HOURS,
  SERVICE_AREA_LABEL,
} = await loadTs("src/config/site.ts", "site");

const SITE = (process.env.VITE_SITE_URL || "https://www.thronetechnology.com").replace(/\/$/, "");
const template = readFileSync(path.join(dist, "index.html"), "utf8");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function setTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error("prerender: could not find " + label + " in dist/index.html");
  return html.replace(pattern, replacement);
}

function withHead(html, { pagePath, title, description, robots }) {
  const url = SITE + pagePath;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>", "title");
  html = setTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    '<meta name="description" content="' + esc(description) + '" />',
    "description",
  );
  html = setTag(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    '<link rel="canonical" href="' + esc(url) + '" />',
    "canonical",
  );
  html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, "$1" + esc(title) + "$2");
  html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, "$1" + esc(description) + "$2");
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, "$1" + esc(url) + "$2");
  html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, "$1" + esc(title) + "$2");
  html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, "$1" + esc(description) + "$2");
  if (robots) html = html.replace(/(<meta name="robots" content=")[^"]*(")/, "$1" + robots + "$2");
  return html;
}

function withBody(html, body, jsonLd) {
  const rootDiv = '<div id="root"></div>';
  if (!html.includes(rootDiv)) throw new Error("prerender: #root not found");
  html = html.replace(rootDiv, '<div id="root">' + body + "</div>");
  // The homepage noscript block would duplicate the H1 on these pages.
  html = html.replace(/\s*<noscript>[\s\S]*?<\/noscript>/, "");
  if (jsonLd) {
    html = html.replace(
      "</head>",
      '  <script type="application/ld+json">\n' + JSON.stringify(jsonLd, null, 2) + "\n    <\/script>\n  </head>",
    );
  }
  return html;
}

function partnerText(text) {
  return esc(text).replace(
    "Black Collar",
    '<a href="' + PARTNER_URL + '" target="_blank" rel="noopener" style="color:#D4AF37;text-decoration:underline">Black Collar</a>',
  );
}

const bookingLink = (ref, label) =>
  '<a class="brand-btn" href="' + INTERNAL_BOOKING_PATH + "?ref=" + encodeURIComponent(ref) + '">' + esc(label) + "</a>";

const partnerNote =
  '<div class="mt-4" style="max-width:40rem;color:#cbced4;font-size:0.92rem;line-height:1.65"><p>' +
  partnerText(BOOKING_PARTNER_LINE) +
  '</p><p class="mt-1" style="color:#F0D060;font-weight:600">' +
  esc(BOOKING_OFFER_LINE) +
  "</p></div>";

// Mirrors the drawer navigation in SiteHeader.tsx. <details> keeps the links
// crawlable and usable before (or without) JavaScript.
function header() {
  const links = [
    ["/services", "Services"],
    ["/projects", "Projects"],
    ["/about", "About"],
    ["/tools/shopify-app-cost-calculator", "Calculator"],
    [BLOG_ORIGIN + "/", "Blog"],
  ]
    .map(([href, label]) => {
      const external = href.startsWith("http");
      return '<a class="block py-4 brand-nav-link" style="border-bottom:1px solid rgba(212,175,55,0.14);font-size:1rem" href="' + href + '"' + (external ? ' target="_blank" rel="noopener"' : "") + ">" + esc(label) + "</a>";
    })
    .join("") +
    SERVICES.map((s) => '<a class="block py-3 brand-nav-link" style="border-bottom:1px solid rgba(212,175,55,0.1);font-size:0.92rem;color:#cbced4" href="' + servicePath(s.slug) + '">' + esc(s.navLabel) + "</a>").join("") +
    '<p class="pt-5 pb-2" style="color:#D4AF37;font-size:0.72rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase">Areas we serve</p>' +
    AREA_NAV_LINKS.map((item) => '<a class="block py-3 brand-nav-link" style="border-bottom:1px solid rgba(212,175,55,0.1);font-size:0.92rem;color:#cbced4" href="' + item.href + '">' + esc(item.label) + "</a>").join("");
  return (
    '<header class="sticky top-0 z-40" style="background:rgba(3,2,19,0.86);border-bottom:1px solid rgba(212,175,55,0.12)">' +
    '<div class="max-w-6xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">' +
    '<a href="/" aria-label="Throne Tech home" class="flex items-center"><img src="/brand/throne-tech-avatar.svg" alt="" width="64" height="64" class="block shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-[22%]" /></a>' +
    '<div class="flex items-center gap-4">' +
    '<a class="brand-btn hidden md:inline-flex" style="white-space:nowrap" href="' + INTERNAL_BOOKING_PATH + '?ref=header">Schedule a Conversation</a>' +
    '<details style="position:relative"><summary class="brand-btn-ghost" style="padding:8px 14px;cursor:pointer;list-style:none">Menu</summary>' +
    '<nav aria-label="Primary" style="position:absolute;right:0;top:calc(100% + 12px);width:min(86vw,340px);max-height:calc(100dvh - 90px);overflow-y:auto;padding:12px 24px 24px;background:#030213;border:1px solid #D4AF37;border-radius:16px">' +
    links +
    '<a class="brand-btn mt-8 w-full" href="' + INTERNAL_BOOKING_PATH + '?ref=header-menu">Schedule a Conversation</a>' +
    "</nav></details>" +
    "</div></div></header>"
  );
}

function footer() {
  const year = new Date().getFullYear();
  return (
    '<footer class="mt-16 px-4" style="background:#030213;border-top:1px solid rgba(212,175,55,0.18)">' +
    '<div class="max-w-6xl mx-auto py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-5">' +
    '<div><img src="/brand/throne-tech-avatar.svg" alt="" width="48" height="48" style="border-radius:11px" /><p class="mt-4" style="color:#cbced4;font-size:0.9rem;line-height:1.7">Throne Technology builds websites, booking and custom software, Shopify stores, business app integrations, and AI consulting and automation for businesses across New York City and Long Island. Founded in 2018.</p><ul class="mt-4 space-y-2" style="color:#cbced4;font-size:0.9rem;line-height:1.6"><li><a class="brand-nav-link" href="' + CONTACT_PHONE_HREF + '">' + esc(CONTACT_PHONE) + '</a></li><li><a class="brand-nav-link" href="' + CONTACT_EMAIL_HREF + '">' + esc(CONTACT_EMAIL) + "</a></li><li>" + esc(CONTACT_HOURS) + "</li><li>" + esc(SERVICE_AREA_LABEL) + "</li></ul></div>" +
    '<nav aria-label="Footer"><h2 style="color:#D4AF37;font-size:0.72rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase">Throne Technology</h2><ul class="mt-4 space-y-2"><li><a class="brand-nav-link" href="/services">Services</a></li><li><a class="brand-nav-link" href="/projects">Projects</a></li><li><a class="brand-nav-link" href="/about">About</a></li><li><a class="brand-nav-link" href="' +
    INTERNAL_BOOKING_PATH +
    '?ref=footer">Schedule a Conversation</a></li></ul></nav>' +
    '<nav aria-label="Service pages"><h2 style="color:#D4AF37;font-size:0.72rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase">What we do</h2><ul class="mt-4 space-y-2">' +
    SERVICES.map((s) => '<li><a class="brand-nav-link" href="' + servicePath(s.slug) + '">' + esc(s.navLabel) + "</a></li>").join("") +
    "</ul></nav>" +
    '<div><h2 style="color:#D4AF37;font-size:0.72rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase">Resources</h2><ul class="mt-4 space-y-2"><li><a class="brand-nav-link" href="/tools/shopify-app-cost-calculator">Shopify app cost calculator</a></li><li><a class="brand-nav-link" href="' +
    BLOG_ORIGIN +
    '/">Throne Technology blog</a></li></ul></div>' +
    '<nav aria-label="Service areas"><h2 style="color:#D4AF37;font-size:0.72rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase">Service areas</h2><ul class="mt-4 space-y-2">' +
    AREA_NAV_LINKS.concat(SERVICE_LOCATION_FOOTER_LINKS).map((item) => '<li><a class="brand-nav-link" href="' + item.href + '">' + esc(item.label) + "</a></li>").join("") +
    "</ul></nav>" +
    "</div>" +
    '<div class="max-w-6xl mx-auto py-6 text-sm" style="color:rgba(243,243,245,0.6);border-top:1px solid rgba(243,243,245,0.08)">© ' +
    year +
    ' Throne Technology. All rights reserved. <a href="/privacy" class="underline" style="color:inherit">Privacy</a></div>' +
    "</footer>"
  );
}

const h2 = (text, id) =>
  '<h2 class="font-display"' + (id ? ' id="' + id + '"' : "") + ' style="font-size:clamp(1.5rem, 3vw, 2rem);color:#f3f3f5;line-height:1.2">' + esc(text) + "</h2>";
const bodyP = 'color:#cbced4;line-height:1.75;font-size:1rem';

function bookingBlock(ref) {
  return (
    '<section aria-labelledby="service-booking-title" class="mt-14 p-6 sm:p-8 rounded-2xl" style="background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.22)">' +
    h2("Talk it through on a free call", "service-booking-title") +
    '<div class="mt-5">' + bookingLink(ref, "Book a free 15-minute call") + "</div>" +
    partnerNote +
    "</section>"
  );
}

function shell(main) {
  return (
    '<div class="min-h-screen relative overflow-x-hidden" style="font-family:var(--font-ui);color:#f3f3f5">' +
    '<a href="#main" class="skip-link">Skip to content</a>' +
    '<div class="relative z-10">' +
    header() +
    '<main id="main" tabindex="-1">' + main + "</main>" +
    footer() +
    "</div></div>"
  );
}

const richP = (parts) =>
  '<p class="mt-4" style="' + bodyP + '">' +
  parts.map((part) => typeof part === "string"
    ? esc(part)
    : '<a href="' + esc(part.href) + '" class="underline" style="color:#F0D060;overflow-wrap:anywhere' + (part.href.startsWith("tel:") ? ";white-space:nowrap" : "") + '">' + esc(part.label) + "</a>",
  ).join("") + "</p>";

const infoCards = (cards, twoColumns) =>
  '<div class="mt-6 grid gap-4' + (twoColumns ? " sm:grid-cols-2" : "") + '">' +
  cards.map(([heading, text]) =>
    '<div class="p-5 sm:p-6 rounded-2xl" style="background:rgba(255,255,255,0.03);border:1px solid rgba(212,175,55,0.18)">' +
    '<h3 class="font-display" style="font-size:1.35rem;color:#f3f3f5;line-height:1.25">' + esc(heading) + "</h3>" +
    '<p class="mt-3" style="' + bodyP + '">' + esc(text) + "</p></div>",
  ).join("") + "</div>";

const richInline = (parts) =>
  parts.map((part) => typeof part === "string"
    ? esc(part)
    : '<a href="' + esc(part.href) + '" class="underline" style="color:#F0D060;overflow-wrap:anywhere">' + esc(part.label) + "</a>",
  ).join("");

const faqAnswerText = (answer) =>
  typeof answer === "string" ? answer : answer.map((part) => (typeof part === "string" ? part : part.label)).join("");

const faqCards = (faqs) =>
  '<div class="mt-6 grid gap-4">' +
  faqs.map((faq) =>
    '<div class="p-5 sm:p-6 rounded-2xl" style="background:rgba(255,255,255,0.03);border:1px solid rgba(212,175,55,0.18)">' +
    '<h3 class="font-display" style="font-size:1.35rem;color:#f3f3f5;line-height:1.25">' + esc(faq.question) + "</h3>" +
    '<p class="mt-3" style="' + bodyP + '">' + (typeof faq.answer === "string" ? esc(faq.answer) : richInline(faq.answer)) + "</p></div>",
  ).join("") + "</div>";

function customBookingBlock(cta, ref) {
  return (
    '<section aria-labelledby="service-booking-title" class="mt-14 p-6 sm:p-8 rounded-2xl" style="background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.22)">' +
    h2(cta.heading, "service-booking-title") +
    cta.paragraphs.map(richP).join("") +
    '<div class="mt-5">' + bookingLink(ref, cta.label) + "</div>" +
    "</section>"
  );
}

function serviceBody(s) {
  const crumb =
    '<nav aria-label="Breadcrumb" style="font-size:0.85rem;color:#cbced4"><a class="brand-nav-link" href="/">Home</a> <span aria-hidden="true">/</span> <a class="brand-nav-link" href="/services">Services</a> <span aria-hidden="true">/</span> <span aria-current="page">' +
    esc(s.navLabel) +
    "</span></nav>";
  const sections = s.sections
    .map((sec) => {
      let out = '<section class="mt-12">' + h2(sec.heading);
      for (const p of sec.paragraphs || []) out += typeof p === "string" ? '<p class="mt-4" style="' + bodyP + '">' + esc(p) + "</p>" : richP(p);
      if (sec.bullets) out += '<ul class="mt-4 list-disc pl-6 space-y-2" style="' + bodyP + '">' + sec.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul>";
      if (sec.items) {
        const tag = sec.ordered ? "ol" : "ul";
        out += "<" + tag + ' class="' + (sec.ordered ? "list-decimal" : "list-disc") + ' mt-4 pl-6 space-y-2" style="' + bodyP + '">' +
          sec.items.map((i) => '<li><strong style="color:#f3f3f5;font-weight:600">' + esc(i.lead) + "</strong> " + (typeof i.text === "string" ? esc(i.text) : richInline(i.text)) + "</li>").join("") +
          "</" + tag + ">";
      }
      for (const p of sec.closing || []) out += typeof p === "string" ? '<p class="mt-4" style="' + bodyP + '">' + esc(p) + "</p>" : richP(p);
      if (sec.subsections) out += infoCards(sec.subsections.map((x) => [x.heading, x.description]), true);
      if (sec.faqs) out += faqCards(sec.faqs);
      if (sec.links) out += '<ul class="mt-4 space-y-2">' +
        sec.links.map((l) => '<li><a href="' + esc(l.href) + '" class="underline" style="color:#F0D060;line-height:1.6">' + esc(l.label) + "</a></li>").join("") +
        "</ul>";
      return out + "</section>" + (sec.after ? richP(sec.after) : "");
    })
    .join("");
  const articles = s.articles.length
    ? '<section class="mt-12">' + h2("From the blog") + '<ul class="mt-4 space-y-2">' +
      s.articles.map((a) => '<li><a href="' + BLOG_ORIGIN + a.path + '" class="underline" style="color:#F0D060;line-height:1.6">' + esc(a.title) + "</a></li>").join("") +
      "</ul></section>"
    : "";
  const others =
    '<nav aria-labelledby="other-services-title" class="mt-14">' + h2("Other services", "other-services-title") +
    '<ul class="mt-4 grid gap-3 sm:grid-cols-3">' +
    SERVICES.filter((o) => o.slug !== s.slug)
      .map((o) => '<li><a class="brand-nav-link" href="' + servicePath(o.slug) + '" style="opacity:1">' + esc(o.navLabel) + "</a></li>")
      .join("") +
    "</ul></nav>";
  const areas = areasWeServeHtml(s.slug);
  return shell(
    '<article class="px-4 pt-12 pb-8 md:pt-16"><div class="max-w-3xl mx-auto">' +
      crumb +
      '<p class="mt-6" style="color:#D4AF37;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em">' + esc(s.eyebrow) + "</p>" +
      '<h1 class="font-display mt-3" style="font-size:clamp(2.1rem, 5vw, 3.4rem);line-height:1.1">' + esc(s.h1) + "</h1>" +
      s.intro.map((p) => '<p class="mt-5" style="color:#cbced4;line-height:1.75;font-size:1.05rem">' + esc(p) + "</p>").join("") +
      '<div class="mt-7">' + bookingLink("service-" + s.slug + "-top", s.finalCta ? s.finalCta.label : "Book a free 15-minute call") + "</div>" +
      sections +
      articles +
      (s.finalCta
        ? others + areas + customBookingBlock(s.finalCta, "service-" + s.slug)
        : areas + bookingBlock("service-" + s.slug) + others) +
      "</div></article>",
  );
}

function areasWeServeHtml(key) {
  const block = AREAS_WE_SERVE[key];
  if (!block) return "";
  const areaLink = (href, label) =>
    '<a href="' + esc(href) + '" class="underline" style="color:#F0D060;line-height:1.6">' + esc(label) + "</a>";
  let out = '<section id="areas-we-serve" class="mt-12">' + h2("Areas we serve") +
    '<p class="mt-4" style="' + bodyP + '">' + esc(block.intro) + "</p>" +
    '<ul class="mt-4 space-y-2">' +
    block.links.map((link) => "<li>" + areaLink(link.href, link.label) + "</li>").join("") +
    "</ul>";
  for (const group of block.groups || []) {
    out += '<div class="mt-6"><h3 class="font-display" style="font-size:1.2rem;color:#f3f3f5;line-height:1.25">' + esc(group.heading) + "</h3>" +
      '<ul class="mt-3 space-y-2">' +
      group.links.map((link) => "<li>" + areaLink(link.href, link.label) + "</li>").join("") +
      "</ul></div>";
  }
  return out + "</section>";
}

function indexBody() {
  return shell(
    '<div class="px-4 pt-12 pb-8 md:pt-16"><div class="max-w-5xl mx-auto">' +
      '<nav aria-label="Breadcrumb" style="font-size:0.85rem;color:#cbced4"><a class="brand-nav-link" href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">Services</span></nav>' +
      '<h1 class="font-display mt-6" style="font-size:clamp(2.1rem, 5vw, 3.4rem);line-height:1.1">' + esc(SERVICES_INDEX.h1) + "</h1>" +
      '<p class="mt-5 max-w-3xl" style="color:#cbced4;line-height:1.75;font-size:1.05rem">' + esc(SERVICES_INDEX.intro) + "</p>" +
      '<ul class="mt-10 grid gap-5 md:grid-cols-2">' +
      SERVICES.map(
        (s) =>
          '<li class="p-6 rounded-2xl" style="background:rgba(255,255,255,0.03);border:1px solid rgba(212,175,55,0.18)"><h2 class="font-display" style="font-size:clamp(1.5rem, 3vw, 2rem);color:#f3f3f5;line-height:1.2"><a href="' +
          servicePath(s.slug) + '">' + esc(s.navLabel) + '</a></h2><p class="mt-3" style="' + bodyP + '">' + esc(SERVICES_INDEX.summaries[s.slug]) +
          '</p><p class="mt-4"><a href="' + servicePath(s.slug) + '" style="color:#F0D060;font-weight:600;font-size:0.9rem">Learn more</a></p></li>',
      ).join("") +
      "</ul>" +
      '<div class="max-w-3xl">' + areasWeServeHtml("services") + bookingBlock("services-index") + "</div>" +
      "</div></div>",
  );
}

function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + p })),
  };
}

function write(file, html) {
  const out = path.join(dist, file);
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log("prerendered dist/" + file);
}

// Services index
write(
  "services.html",
  withBody(
    withHead(template, { pagePath: SERVICES_INDEX_PATH, title: SERVICES_INDEX.title, description: SERVICES_INDEX.description }),
    indexBody(),
    breadcrumbLd([["Home", "/"], ["Services", "/services"]]),
  ),
);

// Service pages
for (const s of SERVICES) {
  const p = servicePath(s.slug);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.navLabel,
        serviceType: s.navLabel,
        description: s.description,
        url: SITE + p,
        provider: { "@type": "Organization", name: "Throne Technology", url: SITE + "/" },
      },
      breadcrumbLd([["Home", "/"], ["Services", "/services"], [s.navLabel, p]]),
    ],
  };
  if (s.schema) {
    const [service, crumbs] = ld["@graph"];
    const faqs = s.sections.flatMap((sec) => sec.faqs || []);
    ld["@graph"] = [
      {
        "@type": service["@type"],
        "@id": SITE + p + "#service",
        ...service,
        serviceType: s.schema.serviceType,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: s.schema.catalogName,
          itemListElement: s.sections.flatMap((sec) => sec.subsections || []).map((x) => ({
            "@type": "Service",
            name: x.catalogName || x.heading,
            description: x.catalogDescription || x.description,
          })),
        },
      },
      ...(faqs.length
        ? [{
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: faqAnswerText(f.answer) },
            })),
          }]
        : []),
      crumbs,
    ];
  }
  write(
    "services/" + s.slug + ".html",
    withBody(withHead(template, { pagePath: p, title: s.title, description: s.description }), serviceBody(s), ld),
  );
}

// Existing path routes that were served the homepage HTML (and so pointed
// search engines at the homepage canonical). Each now gets its own head.
// Shared content for dedicated public pages.
const P = await loadTs("src/config/publicPages.ts", "publicPages");
const C = await loadTs("src/utils/shopifyCalculator.ts", "shopifyCalculator");

const textLink = (href, label) =>
  '<a href="' + esc(href) + '" class="underline" style="color:#F0D060;line-height:1.6">' + esc(label) + "</a>";
const para = (text, cls = "mt-4") => '<p class="' + cls + '" style="' + bodyP + '">' + esc(text) + "</p>";
const staticCard = "background:rgba(255,255,255,0.03);border:1px solid rgba(212,175,55,0.18)";

function staticSections(sections) {
  return sections.map((s) => {
    let out = '<section class="mt-12">' + h2(s.heading);
    for (const p of s.paragraphs || []) out += para(p);
    if (s.bullets) {
      const tag = s.ordered ? "ol" : "ul";
      out += "<" + tag + ' class="' + (s.ordered ? "list-decimal" : "list-disc") +
        ' mt-4 pl-6 space-y-2" style="' + bodyP + '">' +
        s.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</" + tag + ">";
    }
    if (s.links) out += '<ul class="mt-4 space-y-2">' +
      s.links.map((l) => {
        const external = /^https:\/\//i.test(l.href);
        return "<li><a href=\"" + esc(l.href) + "\" class=\"underline\" style=\"color:#F0D060;line-height:1.6\"" + (external ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l.label) + "</a></li>";
      }).join("") + "</ul>";
    return out + "</section>";
  }).join("");
}

function staticPage(meta, intro, content) {
  return shell(
    '<div class="px-4 pt-12 pb-8 md:pt-16"><div class="max-w-5xl mx-auto">' +
    '<nav aria-label="Breadcrumb" style="font-size:0.85rem;color:#cbced4"><a class="brand-nav-link" href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">' +
    esc(meta.crumb) + "</span></nav>" +
    '<h1 class="font-display mt-6" style="font-size:clamp(2.1rem, 5vw, 3.4rem);line-height:1.1">' + esc(meta.h1) + "</h1>" +
    intro.map((p) => para(p, "mt-5 max-w-3xl")).join("") +
    content + "</div></div>",
  );
}

function finalCall(heading) {
  return '<section class="mt-14 p-6 sm:p-8 rounded-2xl" style="background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.22)">' +
    h2(heading) + '<div class="mt-5"><a class="brand-btn" href="/appointments">Book a free 15-minute call</a></div>' +
    partnerNote + "</section>";
}

function calculatorBody() {
  const input = C.exampleInput();
  const c = C.calculate(input);
  if (!c.ok) throw new Error("prerender: invalid calculator example");
  const r = c.result;
  const money = (n) => esc(C.formatUsd(n));
  const items = input.apps.map((a) => a.name + ": " + C.formatUsd(Number(a.cost)) + " per month");
  items.push(
    "One-time custom build cost (example): " + C.formatUsd(Number(input.buildCost)),
    "Monthly maintenance and hosting (example): " + C.formatUsd(Number(input.maintenance)),
    "Comparison period (example): " + input.horizon + " months",
  );
  const rows = r.cumulative.map((row) =>
    '<tr style="border-top:1px solid rgba(243,243,245,0.1)"><th scope="row" class="p-3 text-left">' + row.month +
    '</th><td class="p-3">' + money(row.apps) + '</td><td class="p-3">' + money(row.custom) +
    '</td><td class="p-3">' + money(row.difference) + "</td></tr>",
  ).join("");
  const diff = r.totals.difference;
  return staticPage(P.CALCULATOR_META, [P.CALCULATOR_INTRO],
    '<p class="mt-4" style="' + bodyP + '">Prefer to read the background first? See ' + textLink(P.SHOPIFY_ARTICLE, P.SHOPIFY_ARTICLE_TITLE) + ".</p>" +
    '<div class="mt-8 p-4 sm:p-5 rounded-2xl" style="' + staticCard + '">' + para(P.EXAMPLE_NOTICE, "") + "</div>" +
    '<section class="mt-8 p-4 sm:p-6 rounded-2xl" style="' + staticCard + '">' + h2("Enter your costs") +
    para("Enable JavaScript to add or remove Shopify app subscriptions and enter your own custom build cost, monthly maintenance and hosting, and comparison period.") +
    '<h3 class="font-display mt-6" style="font-size:1.35rem">Example values only</h3>' +
    '<ul class="mt-4 list-disc pl-6 space-y-2" style="' + bodyP + '">' + items.map((i) => "<li>" + esc(i) + "</li>").join("") + "</ul></section>" +
    '<section class="mt-10">' + h2("Estimated comparison for the example values") +
    '<dl class="mt-5 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">' +
    [
      ["Total monthly app spend", C.formatUsd(r.monthlyApps)],
      ["Total annual app spend", C.formatUsd(r.annualApps)],
      ["Monthly savings", C.formatUsd(r.monthlySavings)],
      ["Break-even month", C.breakEvenText(r)],
    ].map(([k, v]) => '<div class="p-4 rounded-2xl" style="' + staticCard + '"><dt style="color:#cbced4;font-size:0.88rem">' + esc(k) +
      '</dt><dd class="font-display mt-2" style="color:#F0D060;font-size:1.65rem">' + esc(v) + "</dd></div>").join("") +
    "</dl>" + para(C.breakEvenExplanation(r, input.horizon)) +
    para("Over " + input.horizon + " months: " + C.formatUsd(r.totals.apps) + " for Shopify app subscriptions and " +
      C.formatUsd(r.totals.custom) + " for the custom app. " +
      (diff > 0 ? "The custom app costs an estimated " + C.formatUsd(diff) + " less." :
        diff < 0 ? "The app subscriptions cost an estimated " + C.formatUsd(-diff) + " less." : "Both options cost the same.")) +
    '<h3 class="font-display mt-10" style="font-size:1.4rem">Cumulative cost comparison</h3>' +
    '<div class="mt-5 max-h-[28rem] overflow-auto rounded-xl" tabindex="0" role="region" aria-label="Cumulative cost table, scrollable" style="border:1px solid rgba(243,243,245,0.2)">' +
    '<table class="w-full text-sm text-right" style="min-width:560px;border-collapse:collapse;color:#cbced4">' +
    '<caption class="text-left p-3">Cumulative costs in USD by month for the example values. Positive differences mean the custom app costs less.</caption>' +
    '<thead><tr><th scope="col" class="p-3 text-left">Month</th><th scope="col" class="p-3">Shopify app subscriptions</th><th scope="col" class="p-3">Custom app</th><th scope="col" class="p-3">Difference (apps − custom)</th></tr></thead>' +
    "<tbody>" + rows + "</tbody></table></div></section>" +
    '<section class="mt-12">' + h2("Assumptions used in this calculation") +
    '<ul class="mt-4 list-disc pl-6 space-y-2" style="' + bodyP + '">' +
    P.CALCULATOR_ASSUMPTIONS.map((a) => "<li>" + esc(a) + "</li>").join("") + "</ul>" +
    para("Estimate only. " + P.CALCULATOR_DISCLAIMER, "mt-5") + "</section>" +
    staticSections(P.CALCULATOR_GUIDE) + finalCall("Discuss your app costs on a free call"),
  );
}

function headFor(meta) {
  return withHead(template, { pagePath: meta.path, title: meta.title, description: meta.description });
}

write("appointments.html", withBody(
  headFor(P.APPOINTMENTS_META),
  staticPage(P.APPOINTMENTS_META, [P.APPOINTMENTS_INTRO],
    '<section id="contact" class="mt-8">' + h2("Schedule a Conversation") +
    para("Enable JavaScript to load available appointment times and use the booking form.") + partnerNote + "</section>" +
    para(P.APPOINTMENTS_CONTACT_LINE, "mt-6 max-w-3xl") +
    '<div class="max-w-3xl">' + staticSections(P.APPOINTMENTS_AFTER) +
    '<section class="mt-14 p-6 sm:p-8 rounded-2xl" style="background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.22)">' +
    h2("Ready to choose a time?") + '<p class="mt-4" style="' + bodyP + '">Return to the calendar above, or ' +
    textLink("/services", "browse all Throne Technology services") + " first.</p>" +
    '<a href="#contact" class="brand-btn mt-5">Choose an appointment time</a></section></div>'),
  breadcrumbLd([["Home", "/"], [P.APPOINTMENTS_META.crumb, "/appointments"]]),
));

function projectCard(project) {
  const href = project.hasDetailPage ? projectPath(project.slug) : project.live;
  const external = !project.hasDetailPage;
  const cue = project.hasDetailPage
    ? "View project details"
    : "Visit " + project.title;
  return (
    '<li class="rounded-2xl overflow-hidden min-w-0" style="' + staticCard + '"><article class="h-full">' +
    '<img src="' + esc(project.image) + '" alt="' + esc(project.title) + '" width="800" height="450" loading="lazy" class="w-full h-52 object-cover" />' +
    '<div class="p-5 sm:p-6">' +
    '<p style="color:#D4AF37;font-size:0.85rem">' + esc(project.category) + (project.featured ? " · Featured" : "") + "</p>" +
    '<h3 class="font-display mt-2" style="font-size:1.6rem;line-height:1.2">' + esc(project.title) + "</h3>" +
    para(project.summary, "mt-3") +
    '<ul class="mt-4 flex flex-wrap gap-2" aria-label="Technologies and skills">' +
    project.stack.map((tag) =>
      '<li class="px-3 py-1 rounded-full text-sm" style="color:#f3f3f5;border:1px solid rgba(243,243,245,0.2)">' + esc(tag) + "</li>",
    ).join("") +
    "</ul>" +
    '<p class="mt-5"><a href="' + esc(href) + '"' + (external ? ' target="_blank" rel="noopener"' : "") +
    ' class="underline" style="color:#F0D060;line-height:1.6">' + esc(cue) + "</a></p>" +
    "</div></article></li>"
  );
}

function projectListHtml() {
  return '<ul class="mt-6 grid gap-6 md:grid-cols-2">' + PROJECTS_CATALOG.map(projectCard).join("") + "</ul>";
}

function projectDetailBody(project) {
  const related = (project.related || [])
    .map((link) => "<li>" + textLink(link.href, link.label) + "</li>")
    .join("");
  return shell(
    '<article class="px-4 pt-12 pb-8 md:pt-16"><div class="max-w-3xl mx-auto">' +
      '<nav aria-label="Breadcrumb" style="font-size:0.85rem;color:#cbced4"><a class="brand-nav-link" href="/">Home</a> <span aria-hidden="true">/</span> <a class="brand-nav-link" href="/projects">Projects</a> <span aria-hidden="true">/</span> <span aria-current="page">' +
      esc(project.title) + "</span></nav>" +
      (project.eyebrow
        ? '<p class="mt-6" style="color:#D4AF37;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em">' + esc(project.eyebrow) + "</p>"
        : "") +
      '<h1 class="font-display mt-3" style="font-size:clamp(2.1rem, 5vw, 3.4rem);line-height:1.1">' + esc(project.title) + "</h1>" +
      para(project.summary, "mt-5") +
      '<img src="' + esc(project.image) + '" alt="' + esc(project.title) + '" width="800" height="450" class="mt-8 w-full h-auto rounded-2xl" />' +
      '<ul class="mt-5 flex flex-wrap gap-2" aria-label="Technologies and skills">' +
      project.stack.map((tag) =>
        '<li class="px-3 py-1 rounded-full text-sm" style="color:#f3f3f5;border:1px solid rgba(243,243,245,0.2)">' + esc(tag) + "</li>",
      ).join("") +
      "</ul>" +
      '<p class="mt-6"><a class="brand-btn" href="' + esc(project.live) + '" target="_blank" rel="noopener">Visit live site</a></p>' +
      (project.overview && project.overview.length
        ? '<section class="mt-12">' + h2("Overview") + project.overview.map((p) => para(p)).join("") + "</section>"
        : "") +
      (project.built && project.built.length
        ? '<section class="mt-12">' + h2("What we built") +
          '<ul class="mt-4 list-disc pl-6 space-y-2" style="' + bodyP + '">' +
          project.built.map((item) => "<li>" + esc(item) + "</li>").join("") +
          "</ul></section>"
        : "") +
      (project.storefront && project.storefront.length
        ? '<section class="mt-12">' + h2(project.currentSiteHeading || "The storefront today") +
          para(project.currentSiteIntro || "The current public store:") +
          '<ul class="mt-4 list-disc pl-6 space-y-2" style="' + bodyP + '">' +
          project.storefront.map((item) => "<li>" + esc(item) + "</li>").join("") +
          "</ul></section>"
        : "") +
      (related
        ? '<section class="mt-12">' + h2("Related services") + '<ul class="mt-4 space-y-2">' + related + "</ul></section>"
        : "") +
      '<section aria-labelledby="project-booking-title" class="mt-14 p-6 sm:p-8 rounded-2xl" style="background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.22)">' +
      h2("Talk it through on a free call", "project-booking-title") +
      '<p class="mt-4" style="' + bodyP + '">Call <a href="' + CONTACT_PHONE_HREF + '" class="underline" style="color:#F0D060;white-space:nowrap">' +
      esc(CONTACT_PHONE) + '</a> or email <a href="' + CONTACT_EMAIL_HREF + '" class="underline" style="color:#F0D060">' +
      esc(CONTACT_EMAIL) + "</a>. The free 15-minute call is run by our partner Black Collar.</p>" +
      '<div class="mt-5">' + bookingLink("project-" + project.slug, "Book a free 15-minute call") + "</div>" +
      "</section>" +
      "</div></article>",
  );
}

function projectDetailLd(project) {
  const path = projectPath(project.slug);
  const work =
    project.schemaType === "WebSite"
      ? {
          "@type": "WebSite",
          name: project.title,
          url: project.live,
          description: project.summary,
        }
      : project.schemaType === "CreativeWork"
        ? {
            "@type": "CreativeWork",
            name: project.title,
            url: SITE + path,
            description: project.summary,
          }
        : {
            "@type": "SoftwareApplication",
            name: project.title,
            url: SITE + path,
            description: project.summary,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
          };
  return {
    "@context": "https://schema.org",
    "@graph": [work, breadcrumbLd([["Home", "/"], ["Projects", "/projects"], [project.title, path]])],
  };
}

write("projects.html", withBody(
  headFor(P.PROJECTS_META),
  staticPage(P.PROJECTS_META, P.PROJECTS_INTRO,
    '<section id="projects" class="mt-12">' + h2("Published projects") +
    projectListHtml() + "</section>" +
    '<div class="max-w-3xl">' + staticSections(P.PROJECTS_AFTER) + finalCall("Discuss a project of your own") + "</div>"),
  breadcrumbLd([["Home", "/"], [P.PROJECTS_META.crumb, "/projects"]]),
));

for (const project of PROJECTS_CATALOG.filter((item) => item.hasDetailPage)) {
  write(
    "projects/" + project.slug + ".html",
    withBody(
      withHead(template, {
        pagePath: projectPath(project.slug),
        title: project.pageTitle,
        description: project.pageDescription,
      }),
      projectDetailBody(project),
      projectDetailLd(project),
    ),
  );
}

write("tools/shopify-app-cost-calculator.html", withBody(
  headFor(P.CALCULATOR_META),
  calculatorBody(),
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Shopify App Cost Calculator",
        description: P.CALCULATOR_META.description,
        url: SITE + P.CALCULATOR_PATH,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        inLanguage: "en",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@type": "Organization", name: "Throne Technology", url: SITE + "/" },
      },
      breadcrumbLd([["Home", "/"], [P.CALCULATOR_META.crumb, P.CALCULATOR_PATH]]),
    ],
  },
));

function privacyBody() {
  const mail = '<a href="' + CONTACT_EMAIL_HREF + '" style="color:#D4AF37;text-decoration:underline">' + esc(CONTACT_EMAIL) + "</a>";
  const h2p = (text) => '<h2 class="font-display mt-10" style="font-size:1.5rem;color:#f3f3f5">' + esc(text) + "</h2>";
  const p = (html) => '<p class="mt-3" style="color:#cbced4;line-height:1.75">' + html + "</p>";
  const ul = (items) => '<ul class="mt-3 list-disc pl-6 space-y-2" style="color:#cbced4;line-height:1.7">' + items.map((item) => "<li>" + item + "</li>").join("") + "</ul>";
  return (
    '<div class="min-h-screen flex flex-col" style="background:#030213;color:#f3f3f5;font-family:var(--font-ui)">' +
    '<header class="px-4 sm:px-6 h-[72px] flex items-center" style="border-bottom:1px solid rgba(212,175,55,0.12)"><a href="/" aria-label="Throne Tech home" class="flex items-center"><img src="/brand/throne-tech-avatar.svg" alt="" width="44" height="44" style="border-radius:10px" /></a></header>' +
    '<main class="flex-1 px-4 py-14 md:py-20"><article class="max-w-2xl mx-auto">' +
    '<h1 class="font-display" style="font-size:clamp(2rem, 5vw, 2.8rem);line-height:1.1">Privacy notice</h1>' +
    '<p class="mt-3" style="color:#cbced4">Effective December 23, 2026</p>' +
    h2p("Who we are") +
    p("This website, www.thronetechnology.com, is run by Throne Technology L.L.C (A Future Scope Labs Company) (“Throne Tech”, “we”). For anything about your data, email " + mail + ".") +
    h2p("Email updates (newsletter)") +
    p("If you sign up at www.thronetechnology.com/newsletter, we collect:") +
    ul([
      "your email address;",
      "a record of your consent: which version of the signup wording you saw, when you asked to subscribe, and when you confirmed;",
      "if you came from one of our own links, which channel (our blog, website, Facebook or Instagram) and a short campaign name.",
    ]) +
    p("We use this only to send you new Throne Tech articles by email, because you asked us to. We add you only after you click the link in our confirmation email. We don’t sell your address or share it for anyone else’s marketing, and we won’t use it for other marketing without asking you first. We don’t store your IP address or browser details in our subscriber records.") +
    p("<strong style=\"color:#f3f3f5\">Unsubscribing:</strong> every newsletter email will include an unsubscribe link, and you can also email " + mail + ". Unsubscribing takes effect immediately.") +
    h2p("Booking a call") +
    p("When you book a call, we collect your name, email address, the time you pick, and anything you add (company, notes). We use it to arrange and, if needed, reschedule the call, including by email. We keep booking records until they are no longer needed; there is currently no automatic deletion schedule, so email " + mail + " if you’d like yours deleted.") +
    p("When you book a call, the site may also record how you found us with your booking request: the page or button you came from, any campaign tags in the link you followed, the website that referred you, and your optional answer to “How did you hear about us?”. We use this to see which channels bring people to us.") +
    h2p("How long we keep newsletter data") +
    ul([
      "Unconfirmed signups: the confirmation link expires after 48 hours. Our server deletes unconfirmed signups older than 7 days; this cleanup runs automatically when our newsletter page or signup is used (at most once an hour), so during quiet periods they can be kept longer, until the next cleanup or a manual cleanup.",
      "Subscribers: while you stay subscribed.",
      "After you unsubscribe: we keep your email address marked as unsubscribed so we don’t email you again. You can ask us to delete it entirely.",
    ]) +
    h2p("Service providers") +
    ul([
      "Railway hosts this website and our server. Railway’s platform logs record visitors’ IP addresses and request details (such as the pages requested) and are kept for up to 90 days. Separately, our application is configured not to write email addresses, names, notes or the codes in our email links into its own request logs; this does not change what Railway’s platform logs record.",
      "Resend delivers our emails. It keeps records of sent emails, including the recipient address and message, for 30 days, plus backups for 7 days. As of November 8, 2026, email open and click tracking is turned off for our sending domain.",
      "Fonts: our pages load fonts from this website. Your browser does not request fonts from Google.",
    ]) +
    p("These providers process data in the United States. This site doesn’t use analytics or advertising cookies.") +
    h2p("Your choices and rights") +
    p("You can ask us to access, correct or delete your data, or withdraw your consent at any time, by emailing " + mail + ". Depending on where you live, you may also have the right to complain to your data protection authority.") +
    h2p("Changes") +
    p("If we change how we handle your data, we’ll update this page and its effective date.") +
    "</article></main>" +
    '<footer class="px-4 py-8 text-center" style="color:#cbced4;font-size:0.85rem"><a href="/" class="brand-nav-link">Throne Tech</a> <span aria-hidden="true">·</span> <a href="/newsletter" class="brand-nav-link">Email updates</a> <span aria-hidden="true">·</span> <a href="' + BLOG_ORIGIN + '/" class="brand-nav-link">Blog</a></footer>' +
    "</div>"
  );
}

function newsletterBody() {
  return (
    '<div class="min-h-screen flex flex-col" style="background:#030213;color:#f3f3f5;font-family:var(--font-ui)">' +
    header() +
    '<main class="flex-1 px-4 py-14 md:py-20"><div class="max-w-xl mx-auto">' +
    '<h1 class="font-display" style="font-size:clamp(1.9rem, 5vw, 2.6rem);line-height:1.12">Throne Technology articles by email</h1>' +
    '<p class="mt-4" style="color:#cbced4;line-height:1.7">Sign up to get new Throne Technology articles on websites, Shopify, integrations and AI automation by email.</p>' +
    "</div></main>" +
    footer() +
    "</div>"
  );
}

write(
  "privacy.html",
  withBody(
    withHead(template, {
      pagePath: "/privacy",
      title: "Privacy notice | Throne Technology",
      description: "How Throne Technology handles information collected through www.thronetechnology.com, including booking requests and email updates.",
    }),
    privacyBody(),
  ),
);
write(
  "newsletter.html",
  withBody(
    withHead(template, {
      pagePath: "/newsletter",
      title: "Throne Tech articles by email",
      description: "Get new Throne Technology blog articles by email.",
      robots: "noindex, follow",
    }),
    newsletterBody(),
  ),
);

const LOC = await loadTs("src/config/locations.ts", "locations");
const ABOUT = await loadTs("src/config/about.ts", "about");

const richHtml = (parts) =>
  parts.map((part) => typeof part === "string"
    ? esc(part)
    : '<a href="' + esc(part.href) + '" class="underline" style="color:#F0D060;overflow-wrap:anywhere"' +
      (/^https:\/\//i.test(part.href) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(part.label) + "</a>",
  ).join("");

function locationParagraph(value) {
  if (typeof value === "string") return para(value);
  return '<p class="mt-4" style="' + bodyP + '">' + richHtml(value) + "</p>";
}

function locationBody(page) {
  const sections = page.sections.map((sec) => {
    let out = '<section class="mt-12">' + h2(sec.heading);
    for (const p of sec.paragraphs || []) out += locationParagraph(p);
    if (sec.items) {
      const tag = sec.ordered ? "ol" : "ul";
      out += "<" + tag + ' class="' + (sec.ordered ? "list-decimal" : "list-disc") + ' mt-4 pl-6 space-y-2" style="' + bodyP + '">' +
        sec.items.map((item) => {
          const lead = item.href
            ? '<a href="' + esc(item.href) + '" class="underline" style="color:#F0D060;font-weight:600">' + esc(item.lead) + "</a>"
            : '<strong style="color:#f3f3f5;font-weight:600">' + esc(item.lead) + "</strong>";
          const text = typeof item.text === "string" ? esc(item.text) : richHtml(item.text);
          return "<li>" + lead + " " + text + "</li>";
        }).join("") + "</" + tag + ">";
    }
    for (const p of sec.closing || []) out += locationParagraph(p);
    if (sec.subsections) {
      out += '<div class="mt-6 grid gap-4">' + sec.subsections.map((sub) =>
        '<div class="p-5 sm:p-6 rounded-2xl" style="' + staticCard + '"><h3 class="font-display" style="font-size:1.35rem;color:#f3f3f5;line-height:1.25">' +
        esc(sub.heading) + '</h3><p class="mt-3" style="' + bodyP + '">' + esc(sub.description) + "</p></div>",
      ).join("") + "</div>";
    }
    if (sec.faqs) out += faqCards(sec.faqs);
    return out + "</section>" + (sec.after ? '<p class="mt-4" style="' + bodyP + '">' + richHtml(sec.after) + "</p>" : "");
  }).join("");
  const crumb = page.parent
    ? '<a class="brand-nav-link" href="' + esc(page.parent.path) + '">' + esc(page.parent.crumb) + '</a> <span aria-hidden="true">/</span> <span aria-current="page">' + esc(page.crumb) + "</span>"
    : '<span aria-current="page">' + esc(page.crumb) + "</span>";
  return shell(
    '<div class="px-4 pt-12 pb-8 md:pt-16"><div class="max-w-3xl mx-auto">' +
    '<nav aria-label="Breadcrumb" style="font-size:0.85rem;color:#cbced4"><a class="brand-nav-link" href="/">Home</a> <span aria-hidden="true">/</span> ' + crumb + "</nav>" +
    '<p class="mt-6" style="color:#D4AF37;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em">' + esc(page.eyebrow) + "</p>" +
    '<h1 class="font-display mt-3" style="font-size:clamp(2.1rem, 5vw, 3.4rem);line-height:1.1">' + esc(page.h1) + "</h1>" +
    page.intro.map((p) => '<p class="mt-5" style="color:#cbced4;line-height:1.75;font-size:1.05rem">' + esc(p) + "</p>").join("") +
    '<div class="mt-7">' + bookingLink(page.topRef, "Book a free 15-minute call") + "</div>" +
    sections +
    '<section aria-labelledby="location-booking-title" class="mt-14 p-6 sm:p-8 rounded-2xl" style="background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.22)">' +
    h2("Book a free 15-minute call", "location-booking-title") +
    (page.partnerNote ? para("The free 15-minute call is run by our partner Black Collar.") : "") +
    '<div class="mt-5">' + bookingLink(page.bottomRef, "Book a free 15-minute call") + "</div></section>" +
    "</div></div>",
  );
}

function locationLd(page) {
  const faqs = page.sections.flatMap((sec) => sec.faqs || []);
  const crumbs = page.parent
    ? [["Home", "/"], [page.parent.crumb, page.parent.path], [page.crumb, page.path]]
    : [["Home", "/"], [page.crumb, page.path]];
  const graph = [
    {
      "@type": "ProfessionalService",
      name: "Throne Technology",
      url: SITE + page.path,
      telephone: "+1-347-659-3024",
      email: "admin@thronetechnology.com",
      areaServed: page.areaServed,
    },
  ];
  if (page.serviceName) {
    graph.push({
      "@type": "Service",
      name: page.serviceName,
      serviceType: page.serviceType || page.serviceName,
      description: page.description,
      url: SITE + page.path,
      areaServed: page.areaServed,
      provider: { "@type": "ProfessionalService", name: "Throne Technology", url: SITE + "/" },
    });
  }
  graph.push(breadcrumbLd(crumbs));
  graph.push({
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: faqAnswerText(f.answer) },
    })),
  });
  return { "@context": "https://schema.org", "@graph": graph };
}

function aboutBody() {
  const contact = [
    { lead: "Book online:", text: "Schedule a free 15-minute call", href: "/appointments?ref=about" },
    { lead: "Email:", text: CONTACT_EMAIL, href: CONTACT_EMAIL_HREF },
    { lead: "Phone:", text: CONTACT_PHONE, href: CONTACT_PHONE_HREF },
    { lead: "Hours:", text: CONTACT_HOURS },
  ];
  const sections = ABOUT.ABOUT_SECTIONS.map((sec) => {
    let out = '<section class="mt-12">' + h2(sec.heading);
    for (const parts of sec.paragraphs || []) out += '<p class="mt-4" style="' + bodyP + '">' + richHtml(parts) + "</p>";
    const items = sec.heading === "Contact Throne Technology" ? contact : sec.items;
    if (items) {
      const tag = sec.ordered ? "ol" : "ul";
      out += "<" + tag + ' class="' + (sec.ordered ? "list-decimal" : "list-disc") + ' mt-4 pl-6 space-y-2" style="' + bodyP + '">' +
        items.map((item) => {
          const text = item.href
            ? '<a href="' + esc(item.href) + '" class="underline" style="color:#F0D060">' + esc(item.text) + "</a>"
            : esc(item.text);
          return '<li><strong style="color:#f3f3f5;font-weight:600">' + esc(item.lead) + "</strong> " + text + "</li>";
        }).join("") + "</" + tag + ">";
    }
    return out + "</section>" + (sec.after ? '<p class="mt-4" style="' + bodyP + '">' + richHtml(sec.after) + "</p>" : "");
  }).join("");
  return shell(
    '<div class="px-4 pt-12 pb-8 md:pt-16"><div class="max-w-3xl mx-auto">' +
    '<nav aria-label="Breadcrumb" style="font-size:0.85rem;color:#cbced4"><a class="brand-nav-link" href="/">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">About</span></nav>' +
    '<p class="mt-6" style="color:#D4AF37;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em">' + esc(ABOUT.ABOUT_EYEBROW) + "</p>" +
    '<h1 class="font-display mt-3" style="font-size:clamp(2.1rem, 5vw, 3.4rem);line-height:1.1">' + esc(ABOUT.ABOUT_META.h1) + "</h1>" +
    ABOUT.ABOUT_INTRO.map((p) => '<p class="mt-5" style="color:#cbced4;line-height:1.75;font-size:1.05rem">' + esc(p) + "</p>").join("") +
    sections +
    '<section aria-labelledby="about-booking-title" class="mt-14 p-6 sm:p-8 rounded-2xl" style="background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.22)">' +
    h2("Book a free 15-minute call", "about-booking-title") +
    '<div class="mt-5">' + bookingLink("about-bottom", "Book a free 15-minute call") + "</div></section>" +
    "</div></div>",
  );
}

for (const page of [...LOC.LOCATIONS, ...SERVICE_LOCATIONS]) {
  write(
    page.path.slice(1) + ".html",
    withBody(
      withHead(template, { pagePath: page.path, title: page.title, description: page.description }),
      locationBody(page),
      locationLd(page),
    ),
  );
}

write(
  "about.html",
  withBody(
    withHead(template, { pagePath: ABOUT.ABOUT_META.path, title: ABOUT.ABOUT_META.title, description: ABOUT.ABOUT_META.description }),
    aboutBody(),
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          name: ABOUT.ABOUT_META.title,
          url: SITE + ABOUT.ABOUT_META.path,
          description: ABOUT.ABOUT_META.description,
        },
        {
          "@type": "Organization",
          name: "Throne Technology",
          url: SITE + "/",
          foundingDate: "2018",
          telephone: "+1-347-659-3024",
          email: "admin@thronetechnology.com",
        },
        breadcrumbLd([["Home", "/"], ["About", "/about"]]),
      ],
    },
  ),
);

// Homepage: render readable content and links into the initial HTML.
function homeBody() {
  return shell(
    '<section aria-labelledby="hero-title" class="px-4 pt-14 pb-6 md:pt-20 md:pb-10"><div class="max-w-6xl mx-auto">' +
    '<p style="color:#D4AF37;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em">New York City &amp; Long Island · Founded 2018</p>' +
    '<h1 id="hero-title" class="font-display mt-3 max-w-3xl" style="color:#f3f3f5;font-size:clamp(2.25rem, 5.5vw, 4rem);line-height:1.08">' +
    'Websites and custom software, <em style="color:#D4AF37;font-style:italic">built around your business.</em></h1>' +
    para("Throne Technology builds websites, booking systems, Shopify stores, business app integrations and AI workflow automation for businesses across New York City and Long Island. Tell us what you're trying to accomplish and we'll talk through the options.", "mt-5 max-w-2xl") +
    '<div class="mt-8 flex flex-wrap gap-3">' + bookingLink("home-hero", "Schedule a Conversation") +
    '<a href="#projects" class="brand-btn-ghost">See our work</a></div>' + partnerNote + "</div></section>" +
    '<section id="services" class="pt-12 pb-6 md:pt-14 md:pb-8 px-4"><div class="max-w-6xl mx-auto">' +
    h2("Our Services") + para("Websites, booking and custom software, Shopify development, business app integrations, AI consulting and automation, and marketing with our partner Black Collar.") +
    '<div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">' +
    SERVICES.map((s) => '<a href="' + servicePath(s.slug) + '" class="block h-full p-5 rounded-2xl" style="' + staticCard + '">' +
      '<span class="font-display block" style="color:#f3f3f5;font-size:1.25rem">' + esc(s.navLabel) + "</span>" +
      '<span class="block mt-2" style="color:#cbced4;font-size:0.87rem;line-height:1.6">' + esc(SERVICES_INDEX.summaries[s.slug]) + "</span></a>").join("") +
    '</div><p class="mt-6">' + textLink("/services", "View all services") + "</p></div></section>" +
    '<section id="projects" class="px-4 py-10"><div class="max-w-6xl mx-auto">' + h2("Client Work") +
    projectListHtml() +
    '<p class="mt-8 text-center">' + textLink("/projects", "View all Throne Technology projects") + "</p></div></section>" +
    '<section aria-labelledby="home-resources-title" class="px-4 pb-10"><div class="max-w-6xl mx-auto">' +
    h2("Explore more from Throne Technology", "home-resources-title") +
    '<div class="mt-8 grid gap-4 md:grid-cols-3">' +
    P.HOME_EXPLORE.map((item) => '<div class="p-5 rounded-2xl" style="' + staticCard + '"><h3 class="font-display" style="font-size:1.25rem">' +
      esc(item.title) + "</h3>" + para(item.text, "mt-2") + '<p class="mt-4">' + textLink(item.href, item.label) + "</p></div>").join("") +
    "</div></div></section>",
  );
}

write("index.html", withBody(readFileSync(path.join(dist, "index.html"), "utf8"), homeBody()));

rmSync(path.join(root, "node_modules", ".prerender"), { recursive: true, force: true });
