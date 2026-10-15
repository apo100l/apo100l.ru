import express from 'express';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { buildPage, languages, readSource, docsDir } from './content.js';
import { renderPage } from './page.js';

const publicDir = fileURLToPath(new URL('../public_html/', import.meta.url));
const isLanguage = value => typeof value === 'string' && Object.hasOwn(languages, value);

function preferredLanguage(req) {
  const cookie = req.headers.cookie?.match(/(?:^|;\s*)lang=([^;]*)/)?.[1];
  if (isLanguage(cookie)) return cookie;
  const accept = req.headers['accept-language'] || '';
  // Preserve the existing preference: RU if both RU and EN are advertised.
  return /(^|,)\s*en\b/i.test(accept) && !/(^|,)\s*ru\b/i.test(accept) ? 'en' : 'ru';
}

export function createApp({ directory = docsDir, siteUrl = process.env.SITE_URL, trustProxy = process.env.TRUST_PROXY === '1' } = {}) {
  const app = express();
  // Set only behind a single controlled reverse proxy.
  app.set('trust proxy', trustProxy ? 1 : false);
  app.enable('strict routing');
  app.disable('x-powered-by');
  const origin = siteUrl ? new URL(siteUrl).origin : null;
  if (origin && !/^https?:\/\//.test(origin)) throw new Error('SITE_URL must use HTTP or HTTPS');

  app.use((req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    next();
  });

  app.use('/assets', express.static(path.join(publicDir, 'assets'), {
    dotfiles: 'deny', index: false, redirect: false,
    setHeaders(res, filename) {
      const days = filename.endsWith('.woff2') ? 365 : filename.endsWith('.png') ? 30 : 7;
      res.setHeader('Cache-Control', `public, max-age=${days * 86400}`);
    },
  }));
  for (const file of ['robots.txt', 'sitemap.xml']) {
    app.get('/' + file, (req, res) => res.sendFile(path.join(publicDir, file)));
  }

  app.get(['/', '/en', '/en/'], async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    res.vary('Cookie');
    res.vary('Accept-Language');
    const remember = lang => res.cookie('lang', lang, {
      maxAge: 31536000000, path: '/', httpOnly: true, sameSite: 'lax', secure: req.secure,
    });
    if (isLanguage(req.query.lang)) {
      remember(req.query.lang);
      return res.redirect(302, languages[req.query.lang].path);
    }
    if (req.path === '/en') {
      return res.redirect(301, '/en/' + (req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : ''));
    }
    const lang = req.path === '/en/' ? 'en' : preferredLanguage(req);
    if (req.path === '/' && lang === 'en') {
      return res.redirect(302, '/en/' + (Object.hasOwn(req.query, 'download') ? '?download=1' : ''));
    }
    const source = await readSource(lang, directory);
    remember(lang);
    if (Object.hasOwn(req.query, 'download')) {
      res.set('Content-Disposition', `attachment; filename="${languages[lang].file}"`);
      return res.type('text/markdown; charset=utf-8').send(source);
    }
    const baseUrl = origin || new URL(`${req.protocol}://${req.get('host')}`).origin;
    return res.type('html').send(renderPage(buildPage(source, lang, baseUrl)));
  });

  app.use((req, res) => res.status(404).type('text').send('Not found'));
  app.use((error, req, res, next) => {
    console.error(error);
    if (res.headersSent) return next(error);
    res.status(500).type('text').send('Unable to render CV');
  });
  return app;
}
