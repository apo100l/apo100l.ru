import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import MarkdownIt from 'markdown-it';

export const docsDir = fileURLToPath(new URL('../docs/', import.meta.url));
export const languages = {
  ru: { file: 'Aleksandr_Apostol_CV_RU.md', label: 'RU', path: '/' },
  en: { file: 'Aleksandr_Apostol_CV_EN.md', label: 'EN', path: '/en/' },
};

const translations = {
  ru: {
    name: 'Александр Апостол',
    jobTitle: 'Full-Stack Software Developer / Tech Lead',
    locality: 'Санкт-Петербург',
    ogLocale: 'ru_RU',
    alma: 'Санкт-Петербургский политехнический университет Петра Великого',
    profile: 'Профиль', skills: 'Ключевые навыки',
    description: 'Full-stack разработчик и Tech Lead с 14+ годами коммерческого опыта. React, TypeScript, Node.js, PHP / Laravel, архитектура и API.',
    keywords: 'Александр Апостол, Full-Stack Software Developer, Tech Lead, React, TypeScript, Node.js, PHP, Laravel, резюме, CV',
    download: 'Скачать .md', print: 'Печать / PDF', switch: 'Язык',
    resume: 'Резюме', contact: 'Связаться', emailAction: 'Написать на почту',
    navigation: 'Разделы резюме', skip: 'Перейти к резюме',
    experience: 'Опыт работы', technologies: 'Технологический стек',
    education: 'Образование', spokenLanguages: 'Языки',
    profileLink: 'Обо мне', experienceLink: 'Опыт', technologiesLink: 'Стек',
  },
  en: {
    name: 'Aleksandr Apostol',
    jobTitle: 'Full-Stack Software Developer / Tech Lead',
    locality: 'Saint Petersburg',
    ogLocale: 'en_US',
    alma: 'Peter the Great St. Petersburg Polytechnic University',
    profile: 'Profile', skills: 'Key Skills',
    description: 'Full-stack developer and Tech Lead with 14+ years of commercial experience. React, TypeScript, Node.js, PHP / Laravel, architecture and APIs.',
    keywords: 'Aleksandr Apostol, Full-Stack Software Developer, Tech Lead, React, TypeScript, Node.js, PHP, Laravel, resume, CV',
    download: 'Download .md', print: 'Print / PDF', switch: 'Language',
    resume: 'Curriculum vitae', contact: 'Get in touch', emailAction: 'Send an email',
    navigation: 'Resume sections', skip: 'Skip to resume',
    experience: 'Professional Experience', technologies: 'Tech Stack',
    education: 'Education', spokenLanguages: 'Languages',
    profileLink: 'About', experienceLink: 'Experience', technologiesLink: 'Tech stack',
  },
};

// Raw HTML is escaped; markdown-it also rejects unsafe link protocols.
const markdown = new MarkdownIt({ html: false, breaks: true, linkify: true });
const defaultLink = markdown.renderer.rules.link_open;
markdown.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
  if (/^https?:\/\//i.test(tokens[index].attrGet('href') ?? '')) {
    tokens[index].attrSet('target', '_blank');
    tokens[index].attrSet('rel', 'noopener noreferrer');
  }
  return defaultLink
    ? defaultLink(tokens, index, options, env, renderer)
    : renderer.renderToken(tokens, index, options);
};

export function renderMarkdown(source) {
  return markdown.render(source);
}

export function section(source, heading) {
  const result = [];
  let inside = false;
  for (const line of source.split(/\r\n|\r|\n/)) {
    const match = line.match(/^##\s+(.+?)\s*$/);
    if (match) {
      if (inside) break;
      inside = match[1].trim().toLowerCase() === heading.toLowerCase();
    } else if (inside) {
      result.push(line);
    }
  }
  return result.join('\n').trim();
}

function plainText(source) {
  return source.replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*(.+?)\*\*/gs, '$1')
    .replace(/\*(.+?)\*/gs, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ').trim();
}

export async function readSource(lang, directory = docsDir) {
  return readFile(path.join(directory, languages[lang].file), 'utf8');
}

// Token line maps keep headings inside fenced code from becoming CV sections.
function splitSections(source, level) {
  const lines = source.split(/\r\n|\r|\n/);
  const tokens = markdown.parse(source, {});
  const headings = tokens.flatMap((token, index) =>
    token.type === 'heading_open' && token.tag === `h${level}`
      ? [{ title: tokens[index + 1].content, start: token.map[0], end: token.map[1] }] : []);
  return {
    intro: lines.slice(0, headings[0]?.start ?? lines.length).join('\n').trim(),
    sections: headings.map((heading, index) => ({
      title: heading.title,
      source: lines.slice(heading.end, headings[index + 1]?.start ?? lines.length).join('\n')
        .replace(/(?:\s*\n---\s*)+$/, '').trim(),
    })),
  };
}

function buildResume(source, seo) {
  const document = splitSections(source, 2);
  const intro = document.intro.split(/\r\n|\r|\n/).filter(line => line.trim());
  const roleLine = intro.find(line => /^\*\*.+\*\*$/.test(line));
  const roleIndex = intro.indexOf(roleLine);
  const contactLine = intro.find(line => line.startsWith('📧')) || '';
  const phoneLine = intro.find(line => line.startsWith('📞')) || '';
  const profile = section(source, seo.profile).replace(/(?:\s*\n---\s*)+$/, '').trim();
  const sentences = profile.match(/[^]+?(?:\.(?=\s|$)|$)/g)?.filter(Boolean) || [];
  const summary = sentences.slice(0, 2).join('').trim();
  const sectionIds = {
    [seo.profile]: 'profile', [seo.experience]: 'experience', [seo.skills]: 'skills',
    [seo.technologies]: 'technologies', [seo.education]: 'education', [seo.spokenLanguages]: 'languages',
  };
  const sections = document.sections.map((item, index) => ({
    ...item, id: sectionIds[item.title] || `section-${index + 1}`, html: renderMarkdown(item.source),
  }));
  const experience = sections.find(item => item.id === 'experience');
  const jobs = splitSections(experience?.source || '', 3);
  return {
    role: roleLine ? plainText(roleLine) : seo.jobTitle,
    specialty: roleIndex >= 0 && intro[roleIndex + 1] && !intro[roleIndex + 1].startsWith('📍')
      ? plainText(intro[roleIndex + 1]) : '',
    location: (intro.find(line => line.startsWith('📍')) || '').replace(/^📍\s*/, ''),
    email: contactLine.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)?.[0],
    links: [...contactLine.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)]
      .map(match => ({ label: match[1], href: match[2] })),
    phones: phoneLine.replace(/^📞\s*/, '').split('·').map(phone => phone.trim()).filter(Boolean),
    summary: renderMarkdown(summary),
    sections,
    experienceIntro: renderMarkdown(jobs.intro),
    jobs: jobs.sections.map(job => {
      const [role, ...company] = job.title.split(' — ');
      const dateLine = job.source.match(/^\*([^\n]+)\*\s*(?:\n|$)/);
      return { role, company: company.join(' — '),
        dates: dateLine?.[1] || '',
        html: renderMarkdown(dateLine ? job.source.slice(dateLine[0].length) : job.source),
      };
    }),
  };
}

export function buildPage(source, lang, baseUrl, { staticSite = false } = {}) {
  baseUrl = baseUrl.replace(/\/+$/, '');
  const basePath = staticSite ? new URL(baseUrl).pathname.replace(/\/+$/, '') : '';
  const seo = { ...translations[lang] };
  seo.description = plainText(section(source, seo.profile)) || seo.description;
  const skills = [...section(source, seo.skills).matchAll(/`([^`]+)`/g)]
    .map(match => match[1].trim()).filter(Boolean);
  if (skills.length) seo.keywords = [seo.name, ...skills].join(', ');
  const canonical = baseUrl + languages[lang].path;
  const person = {
    '@context': 'https://schema.org', '@type': 'Person',
    name: seo.name, jobTitle: seo.jobTitle, description: seo.description,
    url: baseUrl + '/', image: baseUrl + '/assets/img/avatar.png',
    email: 'mailto:my@apo100l.ru',
    telephone: ['+7 911 024 94 04', '+995 595 004 964'],
    address: { '@type': 'PostalAddress', addressLocality: seo.locality },
    sameAs: ['https://t.me/apo100l_a', 'https://www.linkedin.com/in/aleksandr-apostol-011837131/'],
    knowsAbout: skills.length ? skills : ['React', 'TypeScript', 'Node.js', 'PHP', 'Docker'],
    alumniOf: { '@type': 'CollegeOrUniversity', name: seo.alma },
  };
  return {
    lang, seo, baseUrl, canonical, person, basePath,
    languageLinks: Object.fromEntries(Object.entries(languages).map(([code, info]) =>
      [code, staticSite ? basePath + info.path : `?lang=${code}`])),
    downloadUrl: staticSite ? `${basePath}/downloads/${languages[lang].file}` : `${languages[lang].path}?download=1`,
    downloadFile: staticSite ? languages[lang].file : undefined,
    pageTitle: `${seo.name} — ${seo.jobTitle}`,
    title: source.match(/^#\s+(.+)$/m)?.[1].trim() || 'CV',
    body: renderMarkdown(source),
    resume: buildResume(source, seo),
    ogImage: `${baseUrl}/assets/img/og-${lang}.png?v=2`,
  };
}
