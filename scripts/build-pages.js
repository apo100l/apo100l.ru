import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { buildPage, languages, readSource } from '../src/content.js';
import { renderPage } from '../src/page.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const xmlEscape = value => value.replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]);

export async function buildSite({ siteUrl = 'https://apo100l.github.io/apo100l.ru', outputDir = path.join(root, 'dist') } = {}) {
  const url = new URL(siteUrl);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error('SITE_URL must be an HTTP(S) URL without credentials, query or fragment');
  }
  const baseUrl = url.href.replace(/\/+$/, '');
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(path.join(outputDir, 'downloads'), { recursive: true });
  await cp(path.join(root, 'public_html/assets'), path.join(outputDir, 'assets'), { recursive: true });
  for (const [lang, info] of Object.entries(languages)) {
    const source = await readSource(lang);
    const directory = path.join(outputDir, info.path);
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, 'index.html'), renderPage(buildPage(source, lang, baseUrl, { staticSite: true })));
    await writeFile(path.join(outputDir, 'downloads', info.file), source);
  }
  await writeFile(path.join(outputDir, '.nojekyll'), '');
  await writeFile(path.join(outputDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
  const locations = Object.values(languages).map(info =>
    `  <url><loc>${xmlEscape(baseUrl + info.path)}</loc></url>`).join('\n');
  await writeFile(path.join(outputDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await buildSite({ siteUrl: process.env.SITE_URL });
  console.log('GitHub Pages site built in dist/');
}
