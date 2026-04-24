# Workspace

## Overview

WirfonCloud — a multi-page corporate website for cloud training and consulting.

## Stack

- **Server**: Node.js + Express 5
- **Templating**: EJS (with partials for navbar, footer, head, and the floating WhatsApp button)
- **Static assets**: served from `artifacts/api-server/public/`
- **Build**: esbuild bundles the server into `dist/index.mjs`. EJS templates and public assets are loaded at runtime from disk.
- **Brand**: primary color `#0199ef`, dark navy footer `#0a1628`, tagline "Let's rule the clouds".

## Project Layout

- `artifacts/api-server/src/app.ts` — Express app with EJS view engine, static file serving, page routes mounted on `/`, and JSON API mounted on `/api`.
- `artifacts/api-server/src/routes/pages.ts` — All website page routes (`/`, `/about`, `/academy`, `/consultancy`, `/blog`, `/faq`) plus `POST /contact` and `POST /subscribe`.
- `artifacts/api-server/src/routes/index.ts` — JSON API router (currently exposes `/api/healthz`).
- `artifacts/api-server/views/` — EJS templates: `home.ejs`, `about.ejs`, `academy.ejs`, `consultancy.ejs`, `blog.ejs`, `faq.ejs`, plus `partials/{head,navbar,footer}.ejs`.
- `artifacts/api-server/public/style.css` — All site styles (responsive, mobile-first).
- `artifacts/api-server/public/main.js` — Hero auto-slider, video carousel, accordion, mobile nav toggle, anchor scroll handler with offset for the fixed header.
- `artifacts/api-server/public/images/` — Drop the JPG image files here (see `images/README.md` for the expected filenames).

## Image Assets (user-uploaded)

The website references these images at `/images/<filename>.jpg`. The user uploads the JPG files manually:

- `IMG_20230625_133031_342.jpg` — Academy page banner
- `shutterstock_1405194650.jpg` — Consultancy page + home consultancy section
- `phoneshutterstock_133514576.jpg` — Home Academy section
- `002_blk_girl_shutterstock_2030694452.jpg` — About Us banner

## Placeholders to Replace

Search for `REPLACE WITH` and `WIRE UP` in the templates. Items include:

- Real WhatsApp number (`partials/footer.ejs`)
- Real partner logos and links (`home.ejs`)
- Discord community link (`academy.ejs`)
- Real WirfonCloud testimonial YouTube URLs (`home.ejs`, `consultancy.ejs`)
- Newsletter email automation (e.g., Mailchimp) wiring (`POST /subscribe` in `routes/pages.ts`)
- Contact form email backend (`POST /contact` in `routes/pages.ts`)

## Key Commands

- `pnpm --filter @workspace/api-server run dev` — local dev (esbuild build + start)
- `pnpm --filter @workspace/api-server run build` — production build
- `pnpm run typecheck` — full repo typecheck
