# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

`apo100l.ru` — a deliberately lightweight PHP site that renders a CV. There is
**no framework, no build step, and no Composer dependencies** — it deploys to any
shared PHP hosting by copying files. Keep it that way unless there's a strong
reason not to.

- **Runtime: PHP 7.3** (TimeWeb shared hosting) + Apache. Do **not** use PHP 7.4+
  syntax: no arrow functions (`fn`), no typed properties, no `??=` (7.4), no
  `str_contains`/`str_starts_with` (8.0), no named args, no `match`, no enums.
- **Local dev = Docker** (`php:7.3-apache`) so the stack matches production.

## Layout

```
apo100l.ru/
├── docs/                       # CV source, one Markdown file per language
│   ├── Aleksandr_Apostol_CV_RU.md
│   └── Aleksandr_Apostol_CV_EN.md
├── src/
│   └── Markdown.php            # zero-dependency Markdown → HTML converter
├── public_html/               # web root (point the vhost / hosting here)
│   ├── index.php              # front controller: detects language, renders CV
│   ├── .htaccess              # charset, security headers, static cache
│   └── assets/
│       └── style.css          # all styling, incl. print / PDF rules
├── docker/apache/vhost.conf   # Apache vhost, DocumentRoot → public_html
├── Dockerfile                 # php:7.3-apache local image
├── docker-compose.yml         # local run on :8080
├── CLAUDE.md
└── README.md
```

Key point: **`docs/` lives above the web root**, so the raw source files are not
directly reachable over HTTP. `index.php` reads them from disk via `../docs/`.

## How it works

1. Clean URLs: `/` = RU (default), `/en/` = EN. `public_html/.htaccess` rewrites
   every non-file request to `index.php`, which reads the language from the path
   (`preg_match('#^/en(/|$)#', REQUEST_URI)`). **Requires mod_rewrite.**
2. Language routing in `index.php`:
   - `?lang=ru|en` = explicit switch: sets the `lang` cookie and 302-redirects to
     the language's canonical path (`lang_path()`), so switching works even with a
     stale cookie.
   - `/en/` → EN directly.
   - `/` → `preferred_language()` (cookie → `Accept-Language`); if EN is preferred,
     302 → `/en/`, otherwise serve RU. The resolved language is stored in the cookie.
3. It loads the matching `docs/*.md`, converts it with `Apo100l\Markdown::toHtml()`,
   and renders it inside the page template.
4. `?download=1` streams the raw Markdown of the current language as an attachment.
5. Content is edited by editing the Markdown in `docs/` — no code changes needed.

## SEO

All SEO lives in `public_html/index.php`:

- Per-language name / jobTitle / locale / section headings in `$seoData`.
- `description` is parsed live from the CV's **Profile** section and `keywords`
  from the **Key Skills** section (`md_section()` + `md_to_plain()` / `md_skills()`);
  `$seoData[...]['description'|'keywords']` are only fallbacks. `og:description`
  and `twitter:description` equal the full `description`.
- ⚠️ Split Markdown by `/\r\n|\r|\n/`, **never `\R`** without `/u`: `\R` also
  matches byte `0x85`, which occurs inside Cyrillic (e.g. «х» = `D1 85`) and
  corrupts UTF-8.
- An extra `docs/Aleksandr_Apostol_CV_EN_React.md` (React-focused EN CV) is kept
  for reference only and is **not** wired into the site.
- Shared contacts (email, phones, Telegram, LinkedIn) in `$contacts`; skills in
  `$knowsAbout`.
- The `<head>` emits meta description/keywords, canonical, `hreflang` alternates
  (+ `x-default`), Open Graph (`og:type=profile`), Twitter Card, and a
  **Schema.org `Person`** JSON-LD block (`$personLd`).
- `$baseUrl` is derived from the request (honours `X-Forwarded-Proto` for the
  TimeWeb proxy), so og/canonical URLs are correct in prod without config.
- Static `public_html/robots.txt` and `public_html/sitemap.xml` reference the
  production domain `apo100l.ru` — update them if the domain changes.

When editing the profile text, keep `$seoData[...]['description']` in sync with
the intro paragraph of the corresponding `docs/*.md`.

## Adding a language

1. Drop a new `docs/Aleksandr_Apostol_CV_XX.md`.
2. Add an entry to `LANGUAGES` (file / label / locale) and, if desired, `STRINGS`
   in `public_html/index.php`.

## Conventions

- PHP is `declare(strict_types=1)`, PSR-12-ish, namespace `Apo100l\`.
- The Markdown converter supports only the subset used by the CVs (headings,
  lists, `---`, bold/italic, links, email/URL auto-links, paragraphs). If a CV
  starts using new syntax, extend `src/Markdown.php` and keep it dependency-free.
- All user-facing output is HTML-escaped in `Markdown::inline()` before markup is
  applied — preserve that ordering when editing.

## Local preview

Preferred — Docker (matches TimeWeb: Apache + PHP 7.3):

```bash
docker compose up --build   # → http://localhost:8080
```

Fallback — built-in server (only if a 7.3 CLI is around; misses .htaccess/Apache):

```bash
php -S localhost:8000 -t public_html
```

Query params: `?lang=en`, `?lang=ru`, `?download=1`.

## Deploy (TimeWeb)

Web root = `public_html/`; `docs/` and `src/` sit one level **above** it (they are
read via `../`). PHP 7.3+, no Composer/build step. Editing a `docs/*.md` is a
content change and needs no redeploy of code.
