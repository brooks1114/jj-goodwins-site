# CLAUDE.md — JJ Goodwin's website

Notes for Claude Code. Human-facing docs are in README.md; this file records
context and lessons that aren't obvious from the code.

## Who's who
- **The maintainer** is the person you are talking to: the repo owner, who
  looks after the site for a friend. Not a full-time developer.
- **The bar owner** is that friend, who owns JJ Goodwin's. They never touch
  the repo; they send the maintainer menus, photos and corrections, and review
  the site through a preview link.
- **Danni** takes private event bookings, (603) 730-2848 (OK to publish; the
  spelling "Danni" is confirmed).

## The site
- Restaurant/sports pub site for JJ Goodwin's, Center Barnstead NH. Live at
  https://www.jjgoodwinsrestaurant.com (custom domain, `public/CNAME`; the
  domain is registered at Porkbun).
- Vite 8 + React 18 + Tailwind 3 + react-router v6. Migrated off Create React
  App on 2026-12-02. Every page is prerendered to static HTML at build time
  (`scripts/prerender.mjs`); the browser then hydrates it (`src/main.jsx`).
- Content is typed text in `src/data/` (see "Current content state"). The bar
  owner still sends updates as menu/hours images, which get transcribed.
- Facts from the bar owner: open since 1995; DoorDash is active; two floors,
  the top floor has a bar, a lounge, many TVs and an outdoor deck and hosts
  private events. Happy hour is Tue–Fri; closed Mondays. Official spelling is
  "JJ Goodwin's" (as on the logo).
- Facebook page: https://www.facebook.com/jjgoodwinsrestaurantandsportspub/

## Status (update this when it changes)
- **2026-12-03: the redesign is NOT published yet.** `master` (= the live
  site) still holds the pre-redesign site. All the work described below is on
  branch `redesign` (which sits on top of `modernize-foundation`), pushed to
  GitHub as a backup on 2026-12-03; pushing that branch publishes nothing. The bar
  owner is reviewing a Netlify preview; the maintainer will say when to
  publish. When that happens, replace this bullet with the publish date.
- Check right after the first publish:
  - `/menu`, `/about` etc. return 200 on the live site (GitHub Pages serving
    `menu.html` at `/menu`; this worked on the Netlify preview but has not
    been seen on GitHub Pages for this site yet), and an unknown address
    returns the 404 page.
  - A visit to the real domain shows up in Google Analytics → Realtime.
    (Collection itself works: on 2026-12-03 the maintainer saw their visits
    to the Netlify preview in Analytics.)
- To do after that:
  - Search Console: get a verification code under goodwinsjj@gmail.com,
    replace the one on Home (see "Analytics and Google"), submit
    `/sitemap.xml`.
  - Add Analytics click events for phone and email taps (not tracked
    automatically; outbound links and PDF downloads are). Unconfirmed whether
    a plain `gtag('event', …)` call reaches GA4 with this snippet; test it in
    Realtime rather than assuming.
  - The maintainer will proofread the transcribed menu, specials and event
    pricing on the published site.
  - Switch the public email to info@jjgoodwinsrestaurant.com once its
    forwarding works (see "Current content state"). Still not working on
    2026-12-03; the maintainer has told the bar owner and there is nothing to
    do until one of them says it is fixed. Don't chase it.
  - Ask the bar owner whether the staff member visible in the `event-bar`
    photo is happy to be on the site.
  - Still wanted: photos of the downstairs pub and of plated food. A Google
    Business Profile has been suggested but not set up.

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
  with `npm run preview` (http://localhost:3000, same port as `npm start`).
- Verify a deploy via the public API (no auth needed):
  `curl -s https://api.github.com/repos/brooks1114/jj-goodwins-site/actions/runs?per_page=1`
  Job logs need auth (no `gh` CLI installed), so reproduce failures locally.
- Preview link for the bar owner, without publishing: build, then the
  maintainer drags the `build` folder onto https://app.netlify.com/drop
  (their own Netlify account) and texts the link. Claude cannot do the upload.
  Each drop can produce a new address, so check the address you are given.
  Pages on a preview still name the real domain as their canonical address,
  and its visits count in Analytics.

## Workflow the maintainer likes
- Work on a branch, preview with `npm start` (http://localhost:3000),
  maintainer (and, for bigger changes, the bar owner) reviews, then commit →
  fast-forward merge into `master` → push. Ask before committing/deploying.
- Explain in plain language, point out problems found along the way,
  recommend rather than list options.
- Keep README.md (for people) and this file (for Claude) up to date in the
  same change as the code they describe.
- The maintainer's personal email address must never appear on the site, in
  the repo, or in anything sent to the bar owner or an outside service.
  goodwinsjj@gmail.com is the business's address and is fine to use.

## Current content state (2026-12-02, redesign)
- Content is typed text in data files, not images: `src/data/menu.js` (menu,
  transcribed from menu-2..4.jpg), `src/data/site.js` (name, phone, email,
  address, links, hours, weekly specials, happy hour, from menu-1.jpg) and
  `src/data/events.js` (from the private events pricing PDF). Pages, the
  open-now badge (`src/lib/hours.js`, always Eastern time) and the JSON-LD in
  `src/lib/schema.js` all read from these.
  When the bar owner sends new menu/hours images: update the data files AND
  swap the JPEGs `public/assets/menu-1.jpg`…`menu-4.jpg` (listed in
  `printedMenuImages` in menu.js, shown under "See the printed menu").
- Pages: Home, Menu, Private Events, About, Contact, Jobs
  (`/employment-application`). The Daily Specials / Happy Hour / Gallery page
  files were deleted in the redesign; their URLs still redirect.
- Jobs page: a download link to `public/assets/application.pdf` plus pictures
  of its two sides (`application-front.jpg`, `application-back.jpg`). A new
  application form means replacing all three.
- Design: colours and fonts come from the printed menu (dark green-black, cream,
  gold, brick) in `tailwind.config.js`; shared button/card classes are in
  `src/index.css`. Fonts are self-hosted (@fontsource Oswald + Inter).
- `src/components/Seo.jsx` sets title/description/canonical/Open Graph per
  page; Home carries Restaurant JSON-LD and Menu carries Menu JSON-LD. The
  link-preview picture for every page is `public/assets/share.jpg`.
  `logo-badge.webp` is the logo in the header and footer; `logo-badge.png` is
  the same logo, named in the JSON-LD.
- Home embeds the Facebook Page Plugin (`src/components/FacebookFeed.jsx`, a
  client-only iframe; works logged-out as of 2026-12-02). It stops working if
  the Facebook page gets an age or country restriction.
- Public email is goodwinsjj@gmail.com for now (`site.email` in
  `src/data/site.js`; shown in the footer, on Contact and Private Events, in
  the JSON-LD and in the events PDF). It is the Google account the bar owner
  set up for the business. The intended address is
  info@jjgoodwinsrestaurant.com, but its Porkbun forwarding was tested on
  2026-12-02 and does not deliver; switch back once that is fixed (site.js and
  the PDF). info@jjgoodwins.com, which the PDF originally printed, is a
  different domain that rejects all mail.
- The events PDF (`public/assets/private-events-pricing.pdf`, linked from
  Private Events) is the bar owner's ReportLab-made file, patched in place
  with pdf-lib (decode the page content stream, replace text, re-save): the
  email on page 2, and the column lines of table 2 on page 1 (moved from
  x=120/220 to 88/161, cell text from x=126/226 to 94/167, so "(Premium Liquor
  & Cocktails)" fits inside the table). If the bar owner sends a fresh PDF it
  will need the same two fixes, or a corrected original from them. The patch
  script was a throwaway (not in the repo).
- The About page says the restaurant was "revitalized in the summer of 2025
  under new ownership" (plus "newly renovated bar", "reimagined pub"). That
  wording was on the pre-redesign site and the maintainer wants it kept as it
  was (decided 2026-12-02, after briefly being removed). Don't drop or reword
  it without asking.
- Icons (favicon.ico, logo192/512, apple-touch-icon) are a generated "JJ"
  monogram.

## Photos
- Listed in `src/data/photos.js` (file names, sizes, alt text, captions) and
  shown with `src/components/Photo.jsx` (`Photo`, and `PhotoCard` which adds a
  caption bar). Each is a WebP in two widths in `public/assets/`.
- Full-size originals are in `source-photos/` (repo root, committed but not
  published). The maintainer added them on 2026-12-02. Which original made
  which photo, and the crop used (left, top, width, height in pixels of the
  original; "whole" = not cropped):

  | Photo files (`public/assets/`) | Original (`source-photos/`) | Crop |
  |---|---|---|
  | `upstairs-bar-640/1200.webp` | `upstairsbar1.jpeg` | 0, 290, 1500, 1000 |
  | `upstairs-lounge-640/1200.webp` | `upstairslounge1.jpeg` | whole |
  | `event-tables-640/1200.webp` | `upstairsfunction1.jpeg` | 48, 36, 1452, 1089 |
  | `event-bar-640/1200.webp` | `upstairsbarfunction2.jpeg` | whole |
  | `event-room-640/960.webp` | `buffet3.jpeg` (only 960 px wide) | whole |
  | `buffet-entrees-640/1200.webp` | `buffet1.jpeg` | 0, 600, 1440, 1080 (cuts out a Keno sign) |
  | `buffet-appetizers-640/1200.webp` | `buffet2.jpeg` | 0, 470, 1440, 1080 |
  | `deck-800/1536.webp` | old `porch.jpg` (archive branch, 1536x2048) | cut to 1536x1300; offset not recorded. `deck-800` is really 860 px wide |

- New photos: put the original in `source-photos/`, make ~640px and ~1200px
  WebPs (quality ~74), add an entry to photos.js, then use it on a page.
  Images were made with a throwaway sharp script (not in the repo; `npm i
  sharp` in a scratch folder, `sharp(file).rotate().extract(crop).resize({
  width }).webp({ quality: 74 })`).
- `event-bar` shows a staff member behind the bar (see Status to-do).
- Old unused images were deleted from `public/assets/` on 2026-12-02 (old
  hours/specials/menu scans, pizza photos, DoorDash image, and `logo.png` /
  `porch.jpg`, the originals of logo-badge / deck). They are still on the
  remote branch `website-prior-to-redesign-archive` (the whole pre-redesign
  site; there is no local branch of that name). To get one back:
  `git fetch origin` then
  `git restore --source=origin/website-prior-to-redesign-archive -- public/assets/porch.jpg`
  (don't use `git show … > file` in PowerShell; it corrupts images).

## Analytics and Google
- Everything Google is under the business account goodwinsjj@gmail.com, which
  the bar owner set up. The maintainer has access; Claude does not, so ask the
  maintainer to look things up in the Analytics screens.
- The Google tag (container GTM-N5P3829T, created by the GA4 setup on
  2026-12-02; it feeds GA4 measurement ID G-Z9REJ373EB) is pasted verbatim at
  the top of `<head>` in `index.html`, so every prerendered page and 404.html
  carry it. Google's new-style snippet loads `gtm.js` and has no
  `gtag('config')` line; that is intended, don't "fix" it.
- Search Console: Home carries a `google-site-verification` tag (the
  `verification` prop on `<Seo>` in `src/pages/Home.jsx`). It predates the
  redesign and belongs to a different Google account, probably the
  maintainer's personal one, which the bar owner must not get access to.
  Replace it with a code generated under goodwinsjj@gmail.com.

## Gotchas
- Prerendering: `/menu` is published as `build/menu.html` (GitHub Pages serves
  extensionless URLs from `.html` files, so no trailing-slash redirect). The
  `pages` and `redirects` lists in `scripts/prerender.mjs` must match the routes
  in `src/App.jsx`; the sitemap is generated from `pages`. Hidden pages are
  static meta-refresh redirects. `404.html` is the prerendered NotFound page;
  `src/main.jsx` only hydrates when `data-prerendered` matches the URL.
- Code that runs during render must work without a browser (no `window`,
  `document`, `sessionStorage` outside `useEffect`), or the prerender fails.
- Every page needs a `<Helmet>` with a `<title>` (use `<Seo>`); `index.html`
  has none of its own and the prerender script throws if one is missing.
- Files containing JSX must be `.jsx` (Vite does not parse JSX in `.js`).
- `react-helmet-async` is CommonJS; it must stay in `ssr.noExternal` in
  `vite.config.mjs` or the prerender step fails with a named-export error.
- Asset paths are plain `/assets/...` strings (no `process.env.PUBLIC_URL`).
- Images the maintainer drops in sometimes land in the wrong folder (e.g.
  originals in `public/assets/`) or are duplicates — check location and
  compare checksums before using them.
- `npm audit` reports four react-router advisories (react-router 6.30.6; no
  6.x release fixes them, only 7.18.3+). Checked against this site on
  2026-12-03 and left alone:
  - GHSA-wrjc-x8rr-h8h6 (open redirect via `<Link>`/`useNavigate`) and
    GHSA-7m2v-44vx-v55w (open redirect via `redirect()`): need visitor input
    used as a link target. Every `to=` here is a fixed string; no
    `useNavigate`, `redirect()`, forms or URL parameters.
  - GHSA-337j-9hxr-rhxg (SSR error hydration): the advisory says declarative
    mode (`<BrowserRouter>`, what this site uses) is not affected.
  - GHSA-x8j4-g9rr-8j87 (slow route matching on a crafted path, rated high):
    does apply, but matching runs only in the visitor's own browser. GitHub
    Pages refuses addresses over roughly 8,000 characters (HTTP 414), and a
    worst-case path of that length took about 33 ms to match.
  This stays true only while the site has no server, no login, and no link or
  redirect built from visitor input; re-check if any of that changes. Don't
  run `npm audit fix --force` (it jumps to v7, a breaking change); moving to
  v7 is its own small piece of work.
- Stop the `npm start` dev server before `npm ci` on Windows (it locks
  `node_modules/.cache` → ENOTEMPTY).
- Node is at `C:\Program Files\nodejs`; Git Bash may not have it on PATH until
  VS Code restarts — prepend it if `node` isn't found.
- Git identity is set repo-locally on this PC (matches earlier commits).
- In the VS Code PowerShell terminal `npm start` fails with "running scripts
  is disabled on this system" (execution policy blocks `npm.ps1`). Use
  `npm.cmd start`, or a Command Prompt terminal.
- Checking pages without the maintainer's eyes: `npm run build`, then
  `npx vite preview --port 4173 --strictPort` in the background and headless
  Chrome from Git Bash (`MSYS_NO_PATHCONV=1 "/c/Program Files/Google/Chrome/Application/chrome.exe"
  --headless --dump-dom <url>` or `--screenshot=<file> --window-size=…`; for a
  phone view, screenshot a small HTML file holding a 390px-wide iframe).
  Stopping the background task can leave the preview server running; if the
  next one fails with a "command-lock" error, find what holds the port
  (`netstat -ano | grep 4173`) and `taskkill //PID <pid> //F`.

## History
- Modernization plan agreed 2026-12-02: (1) foundation: Vite + prerendering,
  branch `modernize-foundation`; (2) redesign + typed text content and
  (3) SEO layer (structured data, Open Graph), built together on branch
  `redesign`; (4) analytics: Google tag installed on `redesign`, follow-ups
  listed under Status.
