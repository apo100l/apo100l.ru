# AGENTS.md

Guidance for Codex when working in this repository.

## Application

`apo100l.ru` is a small React + Node.js SSR CV website. The PHP implementation was
replaced at the user's request. Use Node.js 24 in Docker (Node.js >=22 locally).
There is no client React bundle, JSX compiler, or database. SSR needs no build;
`npm run build` exports a static GitHub Pages site to `dist/`.
Dependencies are pinned in package.json and package-lock.json; use `npm ci`.

## Layout

- `src/server.js`: listener and graceful shutdown.
- `src/app.js`: Express routes, language cookies, downloads, static files, errors.
- `src/content.js`: language configuration, Markdown rendering, SEO and Person JSON-LD.
  It also extracts CV sections and jobs using Markdown token line maps.
- `src/page.js`: React components using createElement and renderToStaticMarkup.
- `scripts/build-pages.js`: static RU/EN export, public Markdown downloads, assets,
  robots and sitemap. Only `dist/` is uploaded; never publish the repository root.
- `scripts/build-og.js` (`npm run og`): renders `og-ru.png` / `og-en.png` with headless
  Chrome. Keep banner text in sync with the CV headline and bump `?v=` in `ogImage`.
- `docs/`: CV Markdown; only `CV_RU` and `CV_EN` exist and are wired into the site. They are
  **generated** from the Obsidian vault folder `Резюме` (single source of truth) by
  `scripts/build-cv.js` (`npm run cv`, `-- --check` to verify, `CV_VAULT` overrides the path).
  Do not edit `docs/*.md` by hand: change the vault notes, run `npm run cv`, commit `docs/`.
- `public_html/assets/`: existing CSS, fonts, images, tiny print script.
- `public_html/robots.txt`, `public_html/sitemap.xml`: production-domain URLs.
- `test/`: Node built-in test runner integration and content tests.

## Behavior to preserve

- Server renders complete HTML, CV content and SEO on every request.
- `/` uses cookie then Accept-Language, falling back to RU; `/en/` forces EN.
- `?lang=ru|en` sets an HttpOnly SameSite=Lax cookie and redirects (302), even if
  a stale cookie says otherwise. `/en` canonicalizes to `/en/` (301).
- `?download=1` serves original Markdown as an attachment.
- Profile/skills sections provide description and keywords; preserve Unicode.
- Canonical, hreflang (+ x-default), OG, Twitter and Person JSON-LD remain present.
- `SITE_URL` fixes the public origin in production. `TRUST_PROXY=1` trusts one
  controlled reverse proxy; otherwise forwarded headers are ignored.
- CV source stays outside the HTTP static mount. Do not expose the repository root.
- Markdown HTML is disabled and unsafe link schemes rejected. Only renderer output
  may be inserted as raw HTML; escape `<` in JSON-LD to prevent script breakout.
- Keep styles, responsive behavior and print/PDF layout.
- The HR layout shows a source-derived summary, then experience, with supporting
  information alongside. Keep all jobs and sections visible; do not invent claims
  or move CV facts into duplicated UI constants. Print contacts on the first page.

## Development and deployment

`docker compose up --build` serves http://localhost:3000 with mounted source and
Node watch mode. `npm run dev` is the local alternative. Run `npm test` after
behavior changes and verify the production Docker image after Docker changes.

Production uses the self-contained Docker image or `npm ci && npm start` behind
HTTPS reverse proxy. PHP shared hosting is no longer supported. Do not deploy to
SSH hosting unless requested. See README.md for production settings.

GitHub Actions deploys pushes to `main` after tests using a restricted SSH key.
`scripts/deploy.sh` accepts the tested SHA, serializes deployments with `flock`,
builds a SHA-tagged image and restores the previous image/config if startup fails.
Production checkout: `/home/apo100l/app/apo100l.ru`; Compose: `docker-compose.prod.yml`.

GitHub Pages is a second deployment, not a replacement for the VPS. Its separate
`.github/workflows/pages.yml` tests/builds PRs and publishes `main` (or manual main
runs). Configure Pages source as GitHub Actions. The build uses configure-pages'
base_url, including a project subpath or custom domain. Static `/` is always RU;
`/en/` is EN, language links are direct and downloads are public `.md` files.
Cookie/language negotiation and query routes remain SSR-only. Keep resource URLs
and SEO correct at both a domain root and `/apo100l.ru/`. Run `npm test` and
`npm run build` after export changes. Keep the VPS workflow enabled until requested.
