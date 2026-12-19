import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildSite } from '../scripts/build-pages.js';
import { languages, readSource } from '../src/content.js';

for (const siteUrl of ['https://apo100l.github.io/apo100l.ru/', 'https://apo100l.ru/']) {
  test(`Pages export works at ${siteUrl} without server routes`, async () => {
    const outputDir = await mkdtemp(path.join(tmpdir(), 'apo100l-pages-'));
    const base = siteUrl.replace(/\/$/, '');
    const prefix = new URL(base).pathname.replace(/\/$/, '');
    try {
      await writeFile(path.join(outputDir, 'stale.txt'), 'old build');
      await buildSite({ siteUrl, outputDir });
      assert.deepEqual((await readdir(outputDir)).sort(),
        ['.nojekyll', 'assets', 'downloads', 'en', 'index.html', 'robots.txt', 'sitemap.xml']);
      assert.deepEqual((await readdir(path.join(outputDir, 'downloads'))).sort(),
        Object.values(languages).map(info => info.file).sort());
      for (const [lang, info] of Object.entries(languages)) {
        const html = await readFile(path.join(outputDir, info.path, 'index.html'), 'utf8');
        assert.ok(html.startsWith('<!DOCTYPE html>'));
        assert.ok(html.includes(`<html lang="${lang}">`));
        assert.match(html, /CIAN/);
        assert.ok(html.includes(`rel="canonical" href="${base}${info.path}"`));
        assert.ok(html.includes(`href="${prefix}/"`));
        assert.ok(html.includes(`href="${prefix}/en/"`));
        assert.ok(html.includes(`href="${prefix}/downloads/${info.file}" download="${info.file}"`));
        assert.ok(!html.includes('?lang=') && !html.includes('?download='));
        // Every local resource, navigation and download must resolve in the artifact.
        for (const [, href] of html.matchAll(/(?:href|src)="(\/[^\"]*)"/g)) {
          const url = new URL(href.replace(/&amp;/g, '&'), base);
          assert.ok(url.pathname.startsWith(prefix + '/'), href);
          const filename = path.join(outputDir, url.pathname.slice(prefix.length));
          const item = await stat(filename);
          if (item.isDirectory()) assert.ok((await stat(path.join(filename, 'index.html'))).isFile());
        }
        assert.equal(await readFile(path.join(outputDir, 'downloads', info.file), 'utf8'), await readSource(lang));
        const person = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
        assert.equal(person.url, base + '/');
        assert.equal(person.image, base + '/assets/img/avatar.png');
        assert.ok(html.includes(`content="${base}/assets/img/og-${lang}.png?v=4"`));
        assert.ok(html.includes(`hrefLang="${lang}" href="${base}${info.path}"`));
      }
      assert.ok((await readFile(path.join(outputDir, 'robots.txt'), 'utf8')).includes(`${base}/sitemap.xml`));
      const sitemap = await readFile(path.join(outputDir, 'sitemap.xml'), 'utf8');
      for (const info of Object.values(languages)) assert.ok(sitemap.includes(`<loc>${base}${info.path}</loc>`));
      assert.equal(await readFile(path.join(outputDir, 'assets/print.js'), 'utf8'),
        await readFile(new URL('../public_html/assets/print.js', import.meta.url), 'utf8'));
    } finally {
      await rm(outputDir, { recursive: true, force: true });
    }
  });
}

test('Pages rejects invalid public URLs before replacing output', async () => {
  const outputDir = await mkdtemp(path.join(tmpdir(), 'apo100l-pages-invalid-'));
  try {
    await writeFile(path.join(outputDir, 'keep.txt'), 'keep');
    for (const siteUrl of ['file:///tmp/site', 'https://user:password@example.com', 'https://example.com/?x=1', 'https://example.com/#cv']) {
      await assert.rejects(buildSite({ siteUrl, outputDir }), /SITE_URL/);
    }
    assert.equal(await readFile(path.join(outputDir, 'keep.txt'), 'utf8'), 'keep');
  } finally {
    await rm(outputDir, { recursive: true, force: true });
  }
});
