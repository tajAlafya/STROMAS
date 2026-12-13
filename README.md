# STROMAS Website

React, TypeScript, Vite and Tailwind website for STROMAS, with English and Arabic language options and light/dark themes.

## Project structure

- `src/components/` — shared header, footer, page metadata and service cards
- `src/data/` — service content
- `src/context/` — shared language and theme preferences/translations
- `src/pages/` — route-level pages
- `public/` — logo, robots.txt, `_headers`, web manifest and static assets
- `scripts/` — build-time sitemap generation

## Local development

```bash
npm install
npm run dev
```

## Cloudflare Pages deployment

1. Connect your repository to **Cloudflare Pages**.
2. Set **Build command** to `npm run build` and **Build output directory** to `dist`.
3. Optionally set `VITE_SITE_URL` in Cloudflare Pages environment variables if you attach a custom domain (otherwise `CF_PAGES_URL` is detected automatically).
4. Optionally set `VITE_GOOGLE_SITE_VERIFICATION` for Google Search Console HTML-tag verification.

## Production SEO setup

1. Copy `.env.example` to `.env.local` for local production builds.
2. Set `VITE_SITE_URL` to your final public HTTPS origin, without a route path, for example `https://stromas.com`.
3. Set `VITE_BASE_PATH` to `/` for a domain-root deployment.
4. Build:

```bash
npm run build
```

The prebuild script generates `public/sitemap.xml` from the public routes and adds its absolute URL to `public/robots.txt`. If neither `VITE_SITE_URL` nor `CF_PAGES_URL` is set, sitemap generation is skipped and any stale generated sitemap is removed.

The language and theme switches are available in the main navigation. Preferences are saved in local storage; Arabic mode sets the document language to Arabic and switches text direction to RTL.
