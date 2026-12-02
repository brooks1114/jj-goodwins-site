# CLAUDE.md — JJ Goodwin's website

Notes for Claude Code. Human-facing docs are in README.md; this file records
context and lessons that aren't obvious from the code.

## The site
- Restaurant/sports pub site for JJ Goodwin's, Center Barnstead NH, maintained
  by the repo owner for a friend (the bar owner). Live at
  https://www.jjgoodwinsrestaurant.com (custom domain, `public/CNAME`).
- Vite 8 + React 18 + Tailwind 3 + react-router v6. Migrated off Create React
  App on 2026-12-02. Every page is prerendered to static HTML at build time
  (`scripts/prerender.mjs`); the browser then hydrates it (`src/main.jsx`).
- Content is mostly images in `public/assets/` (menu pages, hours). Updates are
  usually "swap these JPEGs", not code changes.

## Publishing (since 2026-11-18)
- `.github/workflows/deploy.yml` builds and deploys on every push to `master`
  (or manually: Actions → Deploy site → Run workflow). Pages source is set to
  "GitHub Actions" in repo settings. The old `gh-pages` branch and
  `npm run deploy` script were deleted — don't reintroduce them.
- Workflow uses Node from `.nvmrc` (26). The lockfile is written by npm 11;
  npm 10 (Node 22) rejects it in `npm ci`. If you change Node versions, change
  `.nvmrc` and regenerate `package-lock.json` together.
- There is no lint or test step. `npm run build` renders every page, so a page
  that crashes fails the build. Run it locally before pushing, and check pages
  with `npm run preview`.
- Verify a deploy via the public API (no auth needed):
  `curl -s https://api.github.com/repos/brooks1114/jj-goodwins-site/actions/runs?per_page=1`
  Job logs need auth (no `gh` CLI installed), so reproduce failures locally.

## Workflow the owner likes
- Work on a branch, preview with `npm start` (http://localhost:3000), owner
  reviews, then commit → fast-forward merge into `master` → push. Ask before
  committing/deploying.
- Owner is not a full-time developer: explain in plain language, point out
  problems found along the way, recommend rather than list options.

## Current content state (2026-11-18)
- Menu page shows `menu-1.jpg`…`menu-4.jpg` (1: winter hours/weekly
  specials/happy hour, 2: apps/soups/salads, 3: burgers/entrées/sides/kids,
  4: pizza/desserts). List is at the top of `src/pages/Menu.jsx`.
- `winter-hours.jpg` is used on Home, Menu, About, Contact. Its alt text spells
  out the hours — update the alt text in all four pages if hours change.
- Hidden (kept in `src/pages/`, routes redirect): Daily Specials and Happy Hour
  → `/menu`, Gallery → `/`. Restore steps are in the comment at the top of
  `src/App.jsx`. Gallery still references old images (`hours.jpg`,
  `weekly-specials.jpg`, `happy-hour.jpg`) — update before un-hiding.
- Happy hour is Tue–Fri; closed Mondays. Keep page text consistent with the
  menu images (About page mentions happy hour days).
- `public/assets/pizza-menu.jpeg` and several other old images are unused.

## Gotchas
- Prerendering: `/menu` is published as `build/menu.html` (GitHub Pages serves
  extensionless URLs from `.html` files, so no trailing-slash redirect). The
  `pages` and `redirects` lists in `scripts/prerender.mjs` must match the routes
  in `src/App.jsx`; the sitemap is generated from `pages`. Hidden pages are
  static meta-refresh redirects. `404.html` is the prerendered NotFound page;
  `src/main.jsx` only hydrates when `data-prerendered` matches the URL.
- Code that runs during render must work without a browser (no `window`,
  `document`, `sessionStorage` outside `useEffect`), or the prerender fails.
- Every page needs a `<Helmet>` with a `<title>`; `index.html` has none of its
  own and the prerender script throws if one is missing.
- Files containing JSX must be `.jsx` (Vite does not parse JSX in `.js`).
- `react-helmet-async` is CommonJS; it must stay in `ssr.noExternal` in
  `vite.config.mjs` or the prerender step fails with a named-export error.
- Asset paths are plain `/assets/...` strings (no `process.env.PUBLIC_URL`).
- Images the owner drops in sometimes land in the wrong folder or are
  duplicates — check location and compare checksums before using them.
- Stop the `npm start` dev server before `npm ci` on Windows (it locks
  `node_modules/.cache` → ENOTEMPTY).
- Node is at `C:\Program Files\nodejs`; Git Bash may not have it on PATH until
  VS Code restarts — prepend it in PowerShell if `node` isn't found.
- Git identity is set repo-locally on this PC (matches earlier commits).

## Modernization plan (agreed 2026-12-02)
1. Foundation: Vite + prerendering (done on branch `modernize-foundation`).
2. Redesign + real text content: text menu transcribed from the menu images
   (owner proofreads), hours as text from one source, Private Events page from
   `public/assets/Private Event Room Pricing Guide.pdf`, mobile action bar,
   new icons (favicon/logo192/logo512 are still the default React logo).
3. SEO layer: Restaurant structured data, Open Graph tags, titles/headings.
4. Analytics: GA4 + Search Console under a new free Gmail for the business.
- Facts from the owner: open since 1995; DoorDash is active; two floors, the
  top floor has a bar, many TVs and an outdoor deck and hosts private events.
  Events are booked through Danni, (603) 730-2848 (OK to publish).
- Facebook page: https://www.facebook.com/jjgoodwinsrestaurantandsportspub/
