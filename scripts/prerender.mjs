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
//   dist/projects.html                              -> /projects (work section)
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
const { BOOKING_PARTNER_LINE, BOOKING_OFFER_LINE, INTERNAL_BOOKING_PATH, PARTNER_URL } = await loadTs(
  "src/config/site.ts",
  "site",
);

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

const SHORT = { "booking-custom-software": "Booking & software", "business-app-integrations": "Integrations" };

function header() {
  const links = [
    ['/#services', "Services"],
    ...SERVICES.map((s) => [servicePath(s.slug), SHORT[s.slug] || s.navLabel]),
    ['/#projects', "Work"],
    [BLOG_ORIGIN + "/", "Blog"],
  ]
    .map(([href, label]) => '<a class="brand-nav-link' + (SERVICES.some((x) => servicePath(x.slug) === href) ? ' hidden xl:inline' : '') + '" style="white-space:nowrap" href="' + href + '">' + esc(label) + "</a>")
    .join(" ");
  return (
    '<header class="sticky top-0 z-40" style="background:rgba(3,2,19,0.86);border-bottom:1px solid rgba(212,175,55,0.12)">' +
    '<div class="max-w-6xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">' +
    '<a href="/" aria-label="Throne Tech home" class="flex items-center"><img src="/brand/throne-tech-avatar.svg" alt="" width="64" height="64" class="block shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-[22%]" /></a>' +
    '<nav aria-label="Primary" class="hidden md:flex items-center gap-5">' +
    links +
    " " +
    bookingLink("header", "Schedule a Conversation") +
    "</nav>" +
    '<a class="md:hidden brand-btn" href="' + INTERNAL_BOOKING_PATH + '?ref=header-menu">Book a call</a>' +
    "</div></header>"
  );
}

function footer() {
  const year = new Date().getFullYear();
  return (
    '<footer class="mt-16 px-4" style="background:#030213;border-top:1px solid rgba(212,175,55,0.18)">' +
    '<div class="max-w-6xl mx-auto py-12 grid gap-10 md:grid-cols-4">' +
    '<div><img src="/brand/throne-tech-avatar.svg" alt="" width="48" height="48" style="border-radius:11px" /><p class="mt-4" style="color:#cbced4;font-size:0.9rem;line-height:1.7">Websites, booking and custom software, and business app integrations by Throne Technology. Marketing with our partner Black Collar.</p></div>' +
    '<nav aria-label="Footer"><h2 style="color:#D4AF37;font-size:0.72rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase">Throne Technology</h2><ul class="mt-4 space-y-2"><li><a class="brand-nav-link" href="/services">Services</a></li><li><a class="brand-nav-link" href="/#projects">Work</a></li><li><a class="brand-nav-link" href="' +
    INTERNAL_BOOKING_PATH +
    '?ref=footer">Schedule a Conversation</a></li></ul></nav>' +
    '<nav aria-label="Service pages"><h2 style="color:#D4AF37;font-size:0.72rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase">What we do</h2><ul class="mt-4 space-y-2">' +
    SERVICES.map((s) => '<li><a class="brand-nav-link" href="' + servicePath(s.slug) + '">' + esc(s.navLabel) + "</a></li>").join("") +
    "</ul></nav>" +
    '<div><h2 style="color:#D4AF37;font-size:0.72rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase">Blog</h2><ul class="mt-4 space-y-2"><li><a class="brand-nav-link" href="' +
    BLOG_ORIGIN +
    '/">Latest articles</a></li></ul></div>' +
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

function serviceBody(s) {
  const crumb =
    '<nav aria-label="Breadcrumb" style="font-size:0.85rem;color:#cbced4"><a class="brand-nav-link" href="/">Home</a> <span aria-hidden="true">/</span> <a class="brand-nav-link" href="/services">Services</a> <span aria-hidden="true">/</span> <span aria-current="page">' +
    esc(s.navLabel) +
    "</span></nav>";
  const sections = s.sections
    .map((sec) => {
      let out = '<section class="mt-12">' + h2(sec.heading);
      for (const p of sec.paragraphs || []) out += '<p class="mt-4" style="' + bodyP + '">' + esc(p) + "</p>";
      if (sec.bullets) out += '<ul class="mt-4 list-disc pl-6 space-y-2" style="' + bodyP + '">' + sec.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul>";
      return out + "</section>";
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
  return shell(
    '<article class="px-4 pt-12 pb-8 md:pt-16"><div class="max-w-3xl mx-auto">' +
      crumb +
      '<p class="mt-6" style="color:#D4AF37;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.15em">' + esc(s.eyebrow) + "</p>" +
      '<h1 class="font-display mt-3" style="font-size:clamp(2.1rem, 5vw, 3.4rem);line-height:1.1">' + esc(s.h1) + "</h1>" +
      s.intro.map((p) => '<p class="mt-5" style="color:#cbced4;line-height:1.75;font-size:1.05rem">' + esc(p) + "</p>").join("") +
      '<div class="mt-7">' + bookingLink("service-" + s.slug + "-top", "Book a free 15-minute call") + "</div>" +
      sections +
      articles +
      bookingBlock("service-" + s.slug) +
      others +
      "</div></article>",
  );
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
      '<div class="max-w-3xl">' + bookingBlock("services-index") + "</div>" +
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
  write(
    "services/" + s.slug + ".html",
    withBody(withHead(template, { pagePath: p, title: s.title, description: s.description }), serviceBody(s), ld),
  );
}

// Existing path routes that were served the homepage HTML (and so pointed
// search engines at the homepage canonical). Each now gets its own head.
const headOnly = [
  {
    file: "appointments.html",
    pagePath: "/appointments",
    title: "Book a Free 15-Minute Call | Throne Technology",
    description:
      "Pick a time for a free 15-minute call with Throne Technology to see what would bring your business more bookings: your website, software or marketing.",
  },
  {
    file: "projects.html",
    pagePath: "/projects",
    title: "Our Work | Throne Technology",
    description: "Websites, apps and software built by Throne Technology.",
  },
  {
    file: "privacy.html",
    pagePath: "/privacy",
    title: "Privacy notice | Throne Technology",
    description: "How Throne Technology handles information collected through www.thronetechnology.com, including booking requests and email updates.",
  },
  {
    file: "newsletter.html",
    pagePath: "/newsletter",
    title: "Throne Tech articles by email",
    description: "Get new Throne Technology blog articles by email.",
  },
];
for (const h of headOnly) write(h.file, withHead(template, h));

// Homepage: list the service pages in the noscript fallback.
{
  const home = path.join(dist, "index.html");
  let html = readFileSync(home, "utf8");
  if (!html.includes('href="/services"')) {
    html = html.replace(
      "</noscript>",
      '<p>Services: <a href="/services">all services</a>' +
        SERVICES.map((s) => ', <a href="' + servicePath(s.slug) + '">' + esc(s.navLabel) + "</a>").join("") +
        '.</p>\n    </noscript>',
    );
    writeFileSync(home, html);
  }
}

rmSync(path.join(root, "node_modules", ".prerender"), { recursive: true, force: true });
