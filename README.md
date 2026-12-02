# JJ Goodwin's Restaurant & Sports Pub website

Live at **https://www.jjgoodwinsrestaurant.com**, hosted on GitHub Pages.

Built with React, [Vite](https://vite.dev) and Tailwind CSS.

## Where things live

| What | Where |
|---|---|
| Pages (Home, Menu, About, Contact, Job Application, …) | `src/pages/` |
| Navigation bar links | `src/components/Navbar.jsx` |
| Page addresses (routes) | `src/App.jsx` |
| List of published pages, sitemap, old-address redirects | `scripts/prerender.mjs` |
| Images and PDFs (menu pages, hours, logo, …) | `public/assets/` |
| Custom domain, robots.txt, icons | `public/` |
| The HTML shell every page is built from | `index.html` |

### Common updates

- **New menu:** replace `public/assets/menu-1.jpg` … `menu-4.jpg` (same names).
  To change the number of pages, edit the list at the top of `src/pages/Menu.jsx`.
- **New hours:** replace `public/assets/winter-hours.jpg`. It is shown on the
  Home, Menu, About and Contact pages.
- **New page:** add the page file in `src/pages/`, add its route in
  `src/App.jsx`, and add its address to the `pages` list in
  `scripts/prerender.mjs`.

### Hidden pages

Daily Specials, Happy Hour and Gallery are hidden for now (their content was out
of date). The page files are still in `src/pages/`, and their old addresses
forward to the Menu or Home page. To bring one back, follow the note at the top
of `src/App.jsx`.

## Working on the site

Requires [Node.js](https://nodejs.org) version 26 (LTS), the same version the
publishing workflow uses (set in `.nvmrc`).

```
npm ci          # install the exact dependency versions in package-lock.json
npm start       # preview at http://localhost:3000 (updates as you edit)
npm run build   # production build into build/ (optional local check)
npm run preview # view that production build at http://localhost:3000
```

Make changes on a branch, preview them, then merge into `master`.

## Publishing

Publishing is automatic. Every push to `master` runs the **Deploy site**
workflow (`.github/workflows/deploy.yml`), which builds the site and publishes
it to GitHub Pages. It takes a couple of minutes; progress is on the repo's
**Actions** tab.

To re-publish without a code change: **Actions → Deploy site → Run workflow**.

### How pages are published

`npm run build` does three things: it builds the app, builds a second copy that
can run without a browser (`.ssr/`, temporary), and then runs
`scripts/prerender.mjs`. That script writes each page as a ready-made HTML file
(`build/menu.html`, `build/about.html`, …), which GitHub Pages serves at `/menu`,
`/about`, and so on. Search engines and link previews therefore see the real
content of every page. The script also writes `sitemap.xml`, the "page not
found" page (`404.html`), and forwarding pages for old addresses.
