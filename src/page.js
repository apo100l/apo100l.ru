import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { languages } from './content.js';

const GTM_ID = 'GTM-TV9262BF';
// Loading gtm.js directly skips the standard snippet's gtm.js event, which
// "All Pages" triggers rely on, so push it here alongside gtag('js').
const GTM_INIT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`;

const YM_ID = 114902407;
const YM_INIT = `(function(m,e,t,r,i,k,a){
m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
m[i].l=1*new Date();
for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
})(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}', 'ym');
ym(${YM_ID}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});`;

function Meta({ page }) {
  const { seo, pageTitle, canonical, baseUrl, ogImage, person } = page;
  const names = {
    description: seo.description, keywords: seo.keywords, author: seo.name,
    robots: 'index, follow', 'theme-color': '#f5f5f7',
    'twitter:card': 'summary_large_image', 'twitter:title': pageTitle,
    'twitter:description': seo.description, 'twitter:image': ogImage,
    'twitter:image:alt': pageTitle,
  };
  const properties = {
    'og:type': 'profile', 'og:site_name': 'apo100l.ru', 'og:locale': seo.ogLocale,
    'og:title': pageTitle, 'og:description': seo.description, 'og:url': canonical,
    'og:image': ogImage, 'og:image:type': 'image/png', 'og:image:width': '1200',
    'og:image:height': '630', 'og:image:alt': pageTitle,
    'profile:first_name': seo.name.split(' ')[0], 'profile:last_name': seo.name.split(' ')[1],
  };
  return h('head', null,
    h('meta', { charSet: 'utf-8' }),
    h('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }),
    h('script', { async: true, src: `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}` }),
    h('script', { dangerouslySetInnerHTML: { __html: GTM_INIT } }),
    h('script', { dangerouslySetInnerHTML: { __html: YM_INIT } }),
    h('title', null, pageTitle),
    ...Object.entries(names).map(([name, content]) => h('meta', { key: name, name, content })),
    ...Object.entries(properties).map(([property, content]) => h('meta', { key: property, property, content })),
    h('link', { rel: 'canonical', href: canonical }),
    ...Object.entries(languages).map(([lang, info]) =>
      h('link', { key: lang, rel: 'alternate', hrefLang: lang, href: baseUrl + info.path })),
    h('link', { rel: 'alternate', hrefLang: 'x-default', href: baseUrl + '/' }),
    h('link', { rel: 'stylesheet', href: `${page.basePath}/assets/style.css?v=hr-2` }),
    h('script', {
      type: 'application/ld+json',
      // Prevent a Markdown value from closing the JSON-LD script element.
      dangerouslySetInnerHTML: { __html: JSON.stringify(person).replace(/</g, '\\u003c') },
    }),
    h('script', { src: `${page.basePath}/assets/print.js`, defer: true }),
  );
}

function Header({ page }) {
  const { seo, lang, resume } = page;
  const links = [
    ['experience', seo.experienceLink], ['skills', seo.technologiesLink],
  ].filter(([id]) => resume.sections.some(section => section.id === id));
  return h('header', { className: 'topbar no-print' },
    h('div', { className: 'topbar__inner' },
      h('a', { className: 'brand', href: '#intro', 'aria-label': page.title }, 'AA', h('span', null, ' / ', seo.resume)),
      h('nav', { className: 'section-nav', 'aria-label': seo.navigation },
        ...links.map(([id, label]) => h('a', { key: id, href: `#${id}` }, label)),
        h('a', { href: '#contact' }, seo.contact),
      ),
      h('div', { className: 'controls' },
        h('span', { className: 'lang', role: 'group', 'aria-label': seo.switch },
          ...Object.entries(languages).map(([code, info]) => h('a', {
            key: code, className: `lang__item${code === lang ? ' is-active' : ''}`,
            href: page.languageLinks[code], 'aria-current': code === lang ? 'page' : undefined,
            lang: code, hrefLang: code,
          }, info.label)),
        ),
      ),
    ),
  );
}

function Html({ html, className = 'prose', id }) {
  return h('div', { id, className, dangerouslySetInnerHTML: { __html: html } });
}

function Intro({ page }) {
  const { seo, resume } = page;
  const profile = resume.sections.find(section => section.id === 'profile');
  return h('section', { className: 'intro', id: 'intro', 'aria-labelledby': 'name' },
    h('div', { className: 'intro__identity' },
      h('div', null,
        h('p', { className: 'eyebrow' }, seo.resume),
        h('h1', { id: 'name' }, page.title),
        h('p', { className: 'intro__role' }, resume.role),
      ),
      h('img', { className: 'cv__avatar', src: `${page.basePath}/assets/img/avatar.png`, width: 397, height: 397, alt: page.title }),
    ),
    resume.specialty && h('p', { className: 'intro__specialty' }, resume.specialty),
    h(Html, { html: profile?.html || resume.summary, id: profile?.id, className: 'intro__summary prose' }),
    resume.location && h('p', { className: 'intro__location' },
      h('span', { 'aria-hidden': true }, '↗'), ' ', resume.location),
    h('div', { className: 'intro__actions no-print' },
      resume.email && h('a', { className: 'btn btn--primary', href: `mailto:${resume.email}` }, seo.emailAction,
        h('span', { 'aria-hidden': true }, '↗')),
      h('button', { className: 'btn', type: 'button', 'data-print': true }, seo.print,
        h('span', { 'aria-hidden': true }, '↓')),
    ),
    h('p', { className: 'print-contact print-only' },
      [resume.email, ...resume.phones, ...resume.links.map(link => link.href)].filter(Boolean).join(' · ')),
  );
}

function ResumeSection({ section }) {
  return h('section', { className: 'resume-section', id: section.id, 'aria-labelledby': `${section.id}-title` },
    h('h2', { id: `${section.id}-title` }, section.title),
    h(Html, { html: section.html }),
  );
}

function Experience({ page, section }) {
  return h('section', { className: 'resume-section experience', id: 'experience', 'aria-labelledby': 'experience-title' },
    h('div', { className: 'section-heading' },
      h('h2', { id: 'experience-title' }, section.title),
    ),
    h(Html, { html: page.resume.experienceIntro }),
    ...page.resume.jobs.map((job, index) => h('section', { className: 'job', key: index },
      h('div', { className: 'job__heading' },
        h('h3', null, h('span', { className: 'job__company' }, job.company || job.role),
          job.company && h('span', { className: 'job__role' }, job.role)),
        job.dates && h('p', { className: 'job__dates' }, job.dates),
      ),
      h(Html, { html: job.html }),
    )),
  );
}

function Contact({ page }) {
  const { resume, seo } = page;
  return h('section', { className: 'resume-section contact no-print', id: 'contact', 'aria-labelledby': 'contact-title' },
    h('h2', { id: 'contact-title' }, seo.contact),
    h('address', null,
      resume.email && h('a', { className: 'contact__email', href: `mailto:${resume.email}` }, resume.email),
      ...resume.phones.map(phone => h('a', { key: phone, href: `tel:${phone.replace(/[^+0-9]/g, '')}` }, phone)),
      h('div', { className: 'contact__socials' }, ...resume.links.map(link => h('a', {
        key: link.href, href: link.href, target: '_blank', rel: 'noopener noreferrer',
      }, link.label, h('span', { 'aria-hidden': true }, ' ↗')))),
    ),
  );
}

export function Page({ page }) {
  const sections = page.resume.sections;
  const experience = sections.find(section => section.id === 'experience');
  const sidebarIds = ['skills', 'languages', 'education'];
  const mainSections = sections.filter(section => section.id !== 'experience' && section.id !== 'profile' && !sidebarIds.includes(section.id));
  return h('html', { lang: page.lang },
    h(Meta, { page }),
    h('body', null,
      h('noscript', null, h('div', null, h('img', {
        src: `https://mc.yandex.ru/watch/${YM_ID}`,
        style: { position: 'absolute', left: '-9999px' }, alt: '',
      }))),
      h('a', { className: 'skip-link', href: '#main' }, page.seo.skip),
      h(Header, { page }),
      h('main', { className: 'page', id: 'main', tabIndex: -1 },
        h('article', { className: 'cv' },
          h(Intro, { page }),
          h('div', { className: 'resume-grid' },
            h('div', { className: 'resume-main' },
              experience && h(Experience, { page, section: experience }),
              ...mainSections.map(section => h(ResumeSection, { key: section.id, section })),
            ),
            h('aside', { className: 'resume-aside' },
              h(Contact, { page }),
              ...sidebarIds.flatMap(id => sections.filter(section => section.id === id))
                .map(section => h(ResumeSection, { key: section.id, section })),
            ),
          ),
        ),
      ),
      h('footer', { className: 'footer no-print' },
        h('p', null, `© ${new Date().getFullYear()} ${page.title}`),
        h('a', { href: page.downloadUrl, download: page.downloadFile }, page.seo.download),
      ),
    ),
  );
}

export function renderPage(page) {
  return '<!DOCTYPE html>\n' + renderToStaticMarkup(h(Page, { page }));
}
