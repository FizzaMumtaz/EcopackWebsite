# Ecopack Website

Rebuild of the Ecopack WordPress site in **Next.js 16 (App Router) + React 19 + TypeScript (strict) + Tailwind CSS 4**.

## Run locally

```bash
npm install          # first time only
npm run dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (needs `NEXT_PUBLIC_SITE_URL`) |
| `npm start` | Serve the production build |
| `npm run typecheck` / `lint` / `test` | Quality checks; `npm run check` runs all three |

Copy `.env.example` to `.env.local` for local settings. Never commit real secrets.

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public origin, e.g. `https://example.com`. **Required for production builds** — the build fails without it. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set to `true` **only** on the real production deployment. Anything else sends `X-Robots-Tag: noindex` and `robots: noindex`. |
| `SMTP_*`, `LEAD_*` | Lead email (added with the forms). |

## Structure

```
src/app/            routes (App Router). (site)/ = pages with full header/footer
src/components/     layout/, ui/ (Button, Section, NavLink), seo/ (JsonLd)
src/content/        ALL copy and site data (site.ts: SITE_URL, NAVIGATION, BUILT_ROUTES)
src/lib/            metadata.ts (pageMetadata), schema/ (JSON-LD), discovery/ (sitemap registry), security/ (headers)
tests/unit|component
```

## Conventions

- **Server components by default.** Add `'use client'` only for interactive pieces.
- **Every page** exports metadata via `pageMetadata()` and renders exactly one `<h1>`.
- **Adding a page:** create the route, add its path to `BUILT_ROUTES` (src/content/site.ts) and, if public, to `PUBLIC_ROUTES` (src/lib/discovery/routes.ts). Tests fail if they disagree.
- Links to unbuilt routes automatically render as plain text (`isBuilt()`), so no 404 links ship.
- Use design tokens from `src/app/globals.css` (`bg-brand-500`, `text-ink`…), never raw hex values.
- Images via `next/image`, with `alt` text; optimise sources (WebP/AVIF) before committing; never replace an image under the same filename.
- Old WordPress URLs that change get a 301 in `next.config.ts` → `redirects()`.
- Security headers live in `src/lib/security/headers.ts`; third-party hosts are added there in one place.
