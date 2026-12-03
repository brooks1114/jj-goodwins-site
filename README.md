# JJ Goodwin's Restaurant & Sports Pub website

Live at **https://www.jjgoodwinsrestaurant.com**, hosted on GitHub Pages.

The website for JJ Goodwin's, a restaurant and sports pub at 769 Suncook Valley
Rd, Center Barnstead, NH. It has six pages: Home, Menu, Private Events, About,
Contact and Jobs.

Built with React, [Vite](https://vite.dev) and Tailwind CSS.

## Where things live

| What | Where |
|---|---|
| **Menu items and prices** | `src/data/menu.js` |
| **Hours, phone, email, address, weekly specials, happy hour, social links** | `src/data/site.js` |
| **Private event packages and booking contact** | `src/data/events.js` |
| Pages (Home, Menu, Private Events, About, Contact, Jobs) | `src/pages/` |
| Header, footer, phone action bar and other shared pieces | `src/components/` |
| Navigation bar links | `src/components/Navbar.jsx` |
| Colours and fonts | `tailwind.config.js`, `src/index.css` |
| Page addresses (routes) | `src/App.jsx` |
| List of published pages, sitemap, old-address redirects | `scripts/prerender.mjs` |
| Photos shown on the site (which file, description, caption) | `src/data/photos.js` |
| Images and PDFs (menu pages, photos, logo, …) | `public/assets/` |
| Full-size original photos (kept for re-cropping; not published) | `source-photos/` |
| Custom domain, robots.txt, icons | `public/` |
| The HTML shell every page is built from (also holds the Google Analytics code) | `index.html` |
| The "open now" badge and the information given to search engines | `src/lib/` |
| Notes for the Claude Code AI assistant (history, decisions, pitfalls) | `CLAUDE.md` |

### Common updates

The words on the site are typed text, not pictures, so search engines can read
them. Each data file has instructions at the top.

- **Menu or price change:** edit `src/data/menu.js`. If there is a new printed
  menu, also replace `public/assets/menu-1.jpg` … `menu-4.jpg` (same names);
  they are shown under "See the printed menu" on the Menu page.
- **New hours:** edit the `hours` list (and `hoursLabel`, e.g. "Summer Hours")
  in `src/data/site.js`. Every page, the "open now" badge and the information
  given to Google update from that one list.
- **Weekly specials / happy hour:** edit `weeklySpecials` and `happyHour` in
  `src/data/site.js`.
- **Private event pricing:** edit `src/data/events.js`, and replace the
  printable guide `public/assets/private-events-pricing.pdf` (same name).
  Check two things in a new PDF: the email address on page 2, and that the
  last row of the second table fits inside its box. Both were wrong in the
  original and were corrected in the copy here.
- **Email address:** `email` in `src/data/site.js` (and the events PDF).
- **News and events:** post on the Facebook page. The home page shows the
  latest posts automatically.
- **New photo:** save the original in `source-photos/`. Make two smaller
  copies in WebP format, about 640 and 1200 pixels wide (for example with
  https://squoosh.app), and put them in `public/assets/`. Add an entry to
  `src/data/photos.js` with a description and caption. Then add it to a page
  the same way the existing photos are (look for `PhotoCard` in
  `src/pages/PrivateEvents.jsx`).
- **New job application form:** replace `public/assets/application.pdf` and
  the two pictures of it, `application-front.jpg` and `application-back.jpg`
  (same names).
- **New page:** add the page file in `src/pages/`, add its route in
  `src/App.jsx`, and add its address to the `pages` list in
  `scripts/prerender.mjs`.

### Old addresses and the old site

The Daily Specials, Happy Hour and Gallery pages were retired; specials and
happy hour now live on the Home and Menu pages. Their old addresses forward to
Menu or Home (`redirects` in `scripts/prerender.mjs`).

The pre-redesign site, including images that were since deleted, is kept on
GitHub on the `website-prior-to-redesign-archive` branch. To bring one file
back from it:

```
git fetch origin
git restore --source=origin/website-prior-to-redesign-archive -- public/assets/porch.jpg
```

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

There are no automated tests. `npm run build` is the check: it builds every
page, and stops with an error if one of them is broken.

**Windows note:** if the VS Code terminal answers `npm start` with "running
scripts is disabled on this system", type `npm.cmd start` instead (the same
goes for the other commands: `npm.cmd ci`, `npm.cmd run build`).

### Showing someone the site before it is published

1. Run `npm run build`.
2. Sign in at https://app.netlify.com/drop and drag the `build` folder onto
   the page.
3. Netlify gives back a web address (something like
   `https://some-name.netlify.app`). Send that to whoever needs to look.

The preview is a separate copy; nothing on the real site changes. Delete the
preview site in Netlify when it is no longer needed.

## Publishing

Publishing is automatic. Every push to `master` runs the **Deploy site**
workflow (`.github/workflows/deploy.yml`), which builds the site and publishes
it to GitHub Pages. It takes a couple of minutes; progress is on the repo's
**Actions** tab, where a green tick means it worked.

To re-publish without a code change: **Actions → Deploy site → Run workflow**.

### How pages are published

`npm run build` does three things: it builds the app, builds a second copy that
can run without a browser (`.ssr/`, temporary), and then runs
`scripts/prerender.mjs`. That script writes each page as a ready-made HTML file
(`build/menu.html`, `build/about.html`, …), which GitHub Pages serves at `/menu`,
`/about`, and so on. Search engines and link previews therefore see the real
content of every page. The script also writes `sitemap.xml`, the "page not
found" page (`404.html`), and forwarding pages for old addresses.

## Accounts and services

- **Hosting:** GitHub Pages, from this repository. Free.
- **Domain:** jjgoodwinsrestaurant.com is registered at Porkbun. `public/CNAME`
  tells GitHub Pages which domain to answer to.
- **Google (analytics, Search Console, Business Profile):** the business's
  account is goodwinsjj@gmail.com. Visitor statistics are at
  https://analytics.google.com when signed in to it. The tracking code Google
  supplied (ID `GTM-N5P3829T`) sits at the top of `index.html`, which puts it
  on every page.
- **Public email shown on the site:** goodwinsjj@gmail.com for now. The plan is
  to switch to info@jjgoodwinsrestaurant.com once its forwarding (set up at
  Porkbun) is working: change `email` in `src/data/site.js` and the address
  printed in the private events PDF.
- **Facebook, Instagram, DoorDash:** the site only links to these (addresses in
  `src/data/site.js`). The Facebook posts on the home page come straight from
  the public Facebook page; they stop showing if that page is given an age or
  country restriction.
- **Netlify:** used only for preview links (see above).

## Still to do

- Proofread the menu, specials and event pricing against the printed versions.
- Google Search Console: verify the site under goodwinsjj@gmail.com (this
  replaces the older verification code in `src/pages/Home.jsx`) and submit
  `https://www.jjgoodwinsrestaurant.com/sitemap.xml`.
- Analytics is collecting visits (confirmed 3 December 2026). Still to add:
  tracking for taps on the phone number and email address.
- info@jjgoodwinsrestaurant.com forwarding does not work yet. The bar owner
  knows; nothing to do until it is fixed, then switch the site to it.
- Photos of the downstairs pub and of food.
