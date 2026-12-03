// Runs at the end of `npm run build`. Writes every page of the site into
// build/ as a real HTML file, so search engines and link previews see the
// actual content (and a normal "200 OK") instead of an empty page.
//
//   /menu  ->  build/menu.html   (GitHub Pages serves it at /menu)
//
// It also writes the sitemap, the "not found" page, and small forwarding pages
// for old addresses.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SITE = "https://www.jjgoodwinsrestaurant.com";

// Pages visitors can reach. Keep in step with the routes in src/App.jsx.
const pages = ["/", "/menu", "/private-events", "/about", "/contact", "/employment-application"];

// Old addresses that now forward somewhere else.
const redirects = {
    "/daily-specials": "/menu",
    "/happy-hour": "/menu",
    "/gallery": "/",
};

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "build");
const serverEntry = path.join(root, ".ssr", "entry-server.mjs");

const { render } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

if (!template.includes("<!--app-head-->") || !template.includes('<div id="root"><!--app-html--></div>')) {
    throw new Error("index.html is missing the <!--app-head--> or <!--app-html--> marker.");
}

function fileFor(route) {
    return path.join(outDir, route === "/" ? "index.html" : `${route.slice(1)}.html`);
}

function renderPage(route) {
    const { html, helmet } = render(route);
    const head = [helmet.title, helmet.meta, helmet.link, helmet.script]
        .map((part) => part.toString())
        .filter(Boolean)
        .join("\n  ");
    if (!head.includes("<title")) {
        throw new Error(`${route} has no <title>. Add a <Helmet> block to that page.`);
    }
    return template
        .replace("<!--app-head-->", head)
        .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-prerendered="${route}">${html}</div>`);
}

for (const route of pages) {
    fs.writeFileSync(fileFor(route), renderPage(route));
    console.log(`prerendered ${route}`);
}

// GitHub Pages serves 404.html (with a "not found" status) for any address
// that has no file. "/404" is not a real route, so this renders NotFound.
fs.writeFileSync(path.join(outDir, "404.html"), renderPage("/404"));
console.log("prerendered 404.html");

for (const [from, to] of Object.entries(redirects)) {
    fs.writeFileSync(
        fileFor(from),
        `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>JJ Goodwins Restaurant &amp; Sports Pub</title>
  <link rel="canonical" href="${SITE}${to}" />
  <meta http-equiv="refresh" content="0; url=${to}" />
</head>
<body>
  <p>This page has moved. <a href="${to}">Continue</a>.</p>
</body>
</html>
`
    );
    console.log(`redirect ${from} -> ${to}`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((route) => `    <url><loc>${SITE}${route}</loc></url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap);
console.log("wrote sitemap.xml");
