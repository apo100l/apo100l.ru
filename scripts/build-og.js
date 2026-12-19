// Renders the RU/EN Open Graph banners (1200×630) with headless Chrome.
// Usage: npm run og   (set CHROME=/path/to/chrome if it is not found)
// After changing the banners, bump the ?v= query of ogImage in src/content.js
// so social networks fetch the new image instead of their cached copy.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const assets = fileURLToPath(new URL('../public_html/assets/', import.meta.url));
const asset = (file) => pathToFileURL(path.join(assets, file)).href;

const banners = {
  ru: {
    name: 'Александр Апостол',
    role: 'Full-Stack Software Developer / Tech Lead',
    meta: '14+ лет коммерческого опыта · Fintech · English B2',
    tags: ['React', 'TypeScript', 'Next.js', 'React Query', 'Node.js', 'PHP / Laravel',
      'PostgreSQL', 'MySQL', 'MongoDB', 'REST API', 'WebSocket', 'Docker', 'CI/CD',
      'Prometheus / Grafana', 'Архитектура и API', 'Техническое лидерство'],
    location: 'Санкт-Петербург · Тбилиси · удалённо',
  },
  en: {
    name: 'Aleksandr Apostol',
    role: 'Full-Stack Software Developer / Tech Lead',
    meta: '14+ years of commercial experience · Fintech · English B2',
    tags: ['React', 'TypeScript', 'Next.js', 'React Query', 'Node.js', 'PHP / Laravel',
      'PostgreSQL', 'MySQL', 'MongoDB', 'REST APIs', 'WebSocket', 'Docker', 'CI/CD',
      'Prometheus / Grafana', 'Architecture & APIs', 'Technical Leadership'],
    location: 'Saint Petersburg · Tbilisi · Remote',
  },
};

const escape = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function render(banner) {
  // Each tag carries its trailing separator and never wraps inside itself.
  const tags = banner.tags
    .map((tag, i) => `<span>${escape(tag)}${i < banner.tags.length - 1 ? ' ·' : ''}</span>`)
    .join(' ');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:R;src:url("${asset('fonts/Roboto-cyrillic.woff2')}");unicode-range:U+0400-045F;font-weight:100 900}
@font-face{font-family:R;src:url("${asset('fonts/Roboto-latin.woff2')}");unicode-range:U+0000-00FF,U+2000-206F;font-weight:100 900}
@font-face{font-family:R;src:url("${asset('fonts/Roboto-latin-ext.woff2')}");unicode-range:U+0100-024F;font-weight:100 900}
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{font-family:R,sans-serif;background:linear-gradient(135deg,#f7f9fc 0%,#eef3fb 55%,#dde8f8 100%);border-left:14px solid #1565c0;box-sizing:border-box;display:flex;align-items:center;color:#14213d}
.av{flex:none;width:270px;height:270px;border-radius:50%;border:8px solid #fff;box-shadow:0 18px 40px rgba(21,101,192,.22);margin:0 62px;background:url("${asset('img/avatar.png')}") center/cover}
.c{width:740px}
h1{margin:0;font-size:62px;font-weight:700;letter-spacing:-.5px;line-height:1.1}
.r{margin:10px 0 0;font-size:29px;font-weight:500;color:#1565c0}
.m{margin:14px 0 0;font-size:21px;font-weight:500;color:#3b4a66}
.t{margin:20px 0 0;font-size:20.5px;font-weight:700;line-height:1.62}
.t span{white-space:nowrap}
.l{margin:22px 0 0;font-size:20px;color:#3b4a66}
.k{margin:12px 0 0;font-size:19px;color:#3b4a66}
.k b{color:#1565c0;margin-left:22px}
.s{position:absolute;right:56px;bottom:36px;font-size:21px;font-weight:700;color:#1565c0}
</style></head><body><div class="av"></div><div class="c">
<h1>${escape(banner.name)}</h1><p class="r">${escape(banner.role)}</p><p class="m">${escape(banner.meta)}</p>
<p class="t">${tags}</p><p class="l">📍 ${escape(banner.location)}</p>
<p class="k">✉ my@apo100l.ru <b>TG</b> @apo100l_a</p></div><div class="s">apo100l.ru</div></body></html>`;
}

function findChrome() {
  const candidates = [
    process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].filter(Boolean);
  const chrome = candidates.find((file) => existsSync(file));
  if (!chrome) throw new Error('Chrome not found; set CHROME=/path/to/chrome');
  return chrome;
}

const chrome = findChrome();
const workDir = await mkdtemp(path.join(tmpdir(), 'apo100l-og-'));
try {
  for (const [lang, banner] of Object.entries(banners)) {
    const html = path.join(workDir, `og-${lang}.html`);
    const png = path.join(assets, 'img', `og-${lang}.png`);
    await writeFile(html, render(banner));
    execFileSync(chrome, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars',
      '--force-device-scale-factor=1', '--window-size=1200,630',
      `--screenshot=${png}`, pathToFileURL(html).href,
    ], { stdio: 'ignore' });
    console.log(`Wrote ${path.relative(process.cwd(), png)}`);
  }
} finally {
  await rm(workDir, { recursive: true, force: true });
}
