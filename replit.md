# WirfonCloud Website

Multi-page marketing site for WirfonCloud — a cloud training and consulting company. Tagline: "Let's rule the clouds." Brand color: `#0199ef`.

## Architecture

This is a pnpm monorepo with two relevant artifacts:

1. **`artifacts/wirfoncloud`** (kind: `web`, preview path: `/`) — the public WirfonCloud website. React + Vite SPA with `wouter` for client-side routing. This is the artifact that gets published.
2. **`artifacts/api-server`** (kind: `api`, preview path: `/api`) — an Express server that exposes `POST /api/contact` and `POST /api/subscribe` for form handling. Optional; the website forms gracefully fall back to a "email us directly" message if the API isn't reachable.

A third artifact (`artifacts/mockup-sandbox`) is the workspace's design preview server and is not part of the product.

## Pages

- `/` — Home (hero auto-slider, two-col intro sections, testimonial video carousel, partner logos, CTA)
- `/about` — About Us with anchor sections: `#who-we-are`, `#our-mission`, `#our-vision`, `#contact`
- `/academy` — Academy with anchor sections: `#courses`, `#learning-paths`, `#more`
- `/consultancy` — Consultancy services and testimonials
- `/blog` — Newsletter signup + LinkedIn banner + latest posts
- `/faq` — FAQ accordion

Every page shares the sticky navbar (with hover dropdowns for Academy and About Us), dark navy footer, and a floating WhatsApp call-to-action button.

## Styling

Plain CSS in `artifacts/wirfoncloud/src/index.css`. Custom design system using CSS variables (no Tailwind tokens needed for this site). Inter web font + Font Awesome 6 icons loaded from CDN in `index.html`.

## Brand images

The site references four photos served from `artifacts/wirfoncloud/public/images/`:

- `IMG_20230625_133031_342.jpg` (Academy banner)
- `shutterstock_1405194650.jpg` (Home + Consultancy hero)
- `phoneshutterstock_133514576.jpg` (Home: phone with cloud)
- `002_blk_girl_shutterstock_2030694452.jpg` (About banner)

The user uploads these manually. If a file is missing, the two-column image components fall back to a branded gradient placeholder so the layout never breaks.

## Placeholders to replace

- WhatsApp number — `https://wa.me/` in `WhatsAppFloat.tsx`
- Discord invite — `Academy.tsx` "Join WirfonCloud Community on Discord" link
- Partner logos — `Home.tsx` "Our Partners" row
- YouTube testimonial videos — currently use a placeholder video; swap with real videos from `https://www.youtube.com/@wirfoncloud`
- Blog "Read More" links

## Forms

`/about#contact` and `/blog` POST to `/api/contact` and `/api/subscribe` respectively. The `api-server` artifact serves these endpoints. Both forms render a success or error banner on the page; on failure the user is invited to email `contact@wirfoncloud.com` directly.

## Deployment

Publish the `wirfoncloud` artifact through the publish flow. The static SPA is built by Vite to `artifacts/wirfoncloud/dist/public/`.

## Workflows

- `artifacts/api-server: WirfonCloud API` — runs the Express API on port 8080.
- `artifacts/wirfoncloud: web` — runs the Vite dev server. This is the workflow that powers the preview pane.
