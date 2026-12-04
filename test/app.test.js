import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createApp } from '../src/app.js';
import { buildPage, docsDir, languages, renderMarkdown, section } from '../src/content.js';
import { renderPage } from '../src/page.js';

let server;
let base;
before(async () => {
  server = createApp().listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise(resolve => server.close(resolve)));
const request = (url, options = {}) => fetch(base + url, { redirect: 'manual', ...options });

for (const [lang, info] of Object.entries(languages)) {
  test(`${lang}: full CV and SEO are in the HTTP response before JavaScript`, async () => {
    const response = await request(info.path);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /text\/html; charset=utf-8/);
    assert.match(response.headers.get('cache-control'), /no-store/);
    const html = await response.text();
    const source = await readFile(path.join(docsDir, info.file), 'utf8');
    const expected = buildPage(source, lang, base);
    assert.ok(html.startsWith('<!DOCTYPE html>'));
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.ok(html.includes(`>${expected.title}</h1>`));
    assert.match(html, /CIAN/);
    assert.ok(html.includes(`rel="canonical" href="${base}${info.path}"`));
    assert.match(html, /hrefLang="x-default"/i);
    assert.match(html, /property="og:description"/);
    assert.match(html, /name="twitter:card" content="summary_large_image"/);
    const person = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(person.name, expected.seo.name);
    assert.equal(person.description, expected.seo.description);
    assert.ok(person.knowsAbout.includes(lang === 'en' ? 'React.js' : 'React'));
    assert.ok(!html.includes('\ufffd'));
    assert.match(html, /data-print="true"/);
    assert.match(response.headers.get('set-cookie'), new RegExp(`lang=${lang};`));
  });

  test(`${lang}: downloads match the source bytes`, async () => {
    const response = await request(info.path + '?download=1');
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /text\/markdown/);
    assert.ok(response.headers.get('content-disposition').includes(info.file));
    assert.equal(await response.text(), await readFile(path.join(docsDir, info.file), 'utf8'));
  });
}

test('explicit switching overrides stale cookies', async () => {
  for (const [lang, info] of Object.entries(languages)) {
    const response = await request('/en/?lang=' + lang, { headers: { cookie: `lang=${lang === 'ru' ? 'en' : 'ru'}` } });
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('location'), info.path);
    assert.match(response.headers.get('set-cookie'), /HttpOnly; SameSite=Lax/);
  }
});

test('language preference and canonical redirects', async () => {
  for (const [url, headers, status, location] of [
    ['/', { 'accept-language': 'en-US,en;q=0.9' }, 302, '/en/'],
    ['/', { cookie: 'lang=ru', 'accept-language': 'en' }, 200, null],
    ['/', { 'accept-language': 'en,ru;q=0.5' }, 200, null],
    ['/en/', { cookie: 'lang=ru' }, 200, null],
    ['/?download=1', { cookie: 'lang=en' }, 302, '/en/?download=1'],
    ['/en?download=1', {}, 301, '/en/?download=1'],
    ['/?lang[]=en', {}, 200, null],
    ['/?lang=__proto__', {}, 200, null],
    ['/', { cookie: 'lang=%broken' }, 200, null],
  ]) {
    const response = await request(url, { headers });
    assert.equal(response.status, status, url);
    assert.equal(response.headers.get('location'), location, url);
    await response.arrayBuffer();
  }
});

test('static resources retain MIME types, security headers and caching', async () => {
  for (const [url, type] of [
    ['/assets/style.css', 'text/css'], ['/assets/print.js', 'javascript'],
    ['/assets/fonts/Roboto-cyrillic.woff2', 'font/woff2'],
    ['/assets/img/avatar.png', 'image/png'], ['/robots.txt', 'text/plain'],
    ['/sitemap.xml', 'xml'],
  ]) {
    const response = await request(url);
    assert.equal(response.status, 200, url);
    assert.ok(response.headers.get('content-type').includes(type), url);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(response.headers.get('x-frame-options'), 'SAMEORIGIN');
    if (url.startsWith('/assets/')) assert.match(response.headers.get('cache-control'), /public, max-age=\d+/);
    await response.arrayBuffer();
  }
});

test('private files and unknown paths are not served', async () => {
  for (const url of ['/docs/Aleksandr_Apostol_CV_RU.md', '/src/app.js', '/package.json',
    '/.env', '/index.php', '/missing', '/en/missing', '/assets/%2e%2e%2fsrc/app.js']) {
    const response = await request(url);
    assert.equal(response.status, 404, url);
    await response.arrayBuffer();
  }
});

test('HEAD works without a body', async () => {
  const response = await request('/en/', { method: 'HEAD' });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), '');
});

test('Markdown escapes raw HTML, rejects script links, preserves Unicode and inline code', () => {
  const html = renderMarkdown('<script>alert(1)</script>\n\n[x](javascript:alert%281%29)\n\n`**code**`\n\nхороший **текст**\n\nmy@example.com');
  assert.ok(!html.includes('<script>'));
  assert.ok(!html.includes('href="javascript:'));
  assert.ok(html.includes('<code>**code**</code>'));
  assert.ok(html.includes('хороший <strong>текст</strong>'));
  assert.ok(html.includes('href="mailto:my@example.com"'));
  assert.match(renderMarkdown('[site](https://example.com)'), /rel="noopener noreferrer"/);
});

test('profile extraction handles CRLF and Cyrillic; JSON-LD cannot break out of script', () => {
  const source = '# Тест\r\n\r\n## Профиль\r\nхороший </script><script>alert(1)</script>\r\n\r\n## Ключевые навыки\r\n`React`';
  assert.match(section(source, 'Профиль'), /^хороший/);
  const html = renderPage(buildPage(source, 'ru', base));
  assert.ok(!html.includes('</script><script>alert(1)</script>'));
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
  assert.ok(JSON.parse(json).description.includes('</script>'));
});

test('CV edits are visible on the next request without rebuilding', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'apo100l-test-'));
  const filename = path.join(directory, languages.ru.file);
  const app = createApp({ directory, siteUrl: 'https://apo100l.ru', trustProxy: true }).listen(0, '127.0.0.1');
  await once(app, 'listening');
  const url = `http://127.0.0.1:${app.address().port}/`;
  try {
    for (const name of ['Первая версия', 'Обновлённая версия']) {
      await writeFile(filename, `# ${name}\n\n## Профиль\nНовый профиль`);
      const response = await fetch(url, { headers: { 'x-forwarded-proto': 'https' } });
      const html = await response.text();
      assert.ok(html.includes(`>${name}</h1>`));
      assert.ok(html.includes('rel="canonical" href="https://apo100l.ru/"'));
      assert.match(response.headers.get('set-cookie'), /Secure/);
    }
  } finally {
    await new Promise(resolve => app.close(resolve));
    await rm(directory, { recursive: true });
  }
});

for (const lang of ['ru', 'en']) {
  test(`${lang}: HR layout retains all jobs, section content and actionable contacts`, async () => {
    const source = await readFile(path.join(docsDir, languages[lang].file), 'utf8');
    const page = buildPage(source, lang, base);
    const html = renderPage(page);
    assert.equal(page.resume.jobs.length, 6);
    for (const company of ['CIAN', 'SmartDeal.pro', 'Dinav Oy', 'Lanit-Tercom', 'Electronic Components Ltd.']) {
      assert.ok(page.resume.jobs.some(job => job.company === company), company);
    }
    assert.equal(page.resume.sections.length, (source.match(/^## /gm) || []).length);
    for (const section of page.resume.sections) {
      assert.ok(html.includes(`id="${section.id}"`));
      if (section.id !== 'experience') assert.ok(html.includes(section.html));
    }
    assert.ok(html.indexOf('id="experience"') < html.indexOf('id="skills"'));
    assert.ok(html.includes('href="mailto:my@apo100l.ru"'));
    assert.ok(html.includes('href="tel:+79110249404"'));
    assert.ok(html.includes('href="tel:+995595004964"'));
    assert.match(page.resume.summary, /14\+/);
    assert.ok(!page.resume.summary.includes('<hr'));
    const profile = page.resume.sections.find(section => section.id === 'profile');
    assert.equal(html.split(profile.html).length - 1, 1, 'profile appears only once');
    assert.ok(html.includes('href="#skills"'));
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.ok(!html.includes('Roboto-latin.woff2'));
  });
}

test('structured CV preserves unrecognized sections and does not split fenced headings', () => {
  const source = '# Name\n\n## Custom section\nText\n\n```md\n## Not a section\n```';
  const page = buildPage(source, 'en', base);
  assert.equal(page.resume.sections.length, 1);
  assert.equal(page.resume.sections[0].title, 'Custom section');
  assert.match(renderPage(page), /Not a section/);
});

for (const [lang, heading] of [['ru', 'Профиль'], ['en', 'Profile']]) {
  test(`${lang}: profile introduction appears once and retains later paragraphs`, () => {
    const source = `# Name\n\n## ${heading}\nProfile opening sentence. Another sentence.\n\nEarlier backend experience supports frontend work.`;
    const html = renderPage(buildPage(source, lang, base));
    assert.equal((html.match(/<p>Profile opening sentence\./g) || []).length, 1);
    assert.equal((html.match(/<p>Earlier backend experience supports frontend work\.<\/p>/g) || []).length, 1);
  });
}
