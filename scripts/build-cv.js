// Builds docs/Aleksandr_Apostol_CV_RU.md and _EN.md from the Obsidian vault.
// The vault folder "Резюме" is the single source of truth; docs/ is generated output.
// Usage: npm run cv [-- --check]   (CV_VAULT=/path/to/Резюме overrides the default path)
//   --check  generates in memory and fails if docs/ differs (no files written)
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_VAULT = '/Volumes/app/obsidian/@po100l/Резюме';
const docsDir = fileURLToPath(new URL('../docs/', import.meta.url));

const LANGS = {
  ru: {
    file: 'Aleksandr_Apostol_CV_RU.md',
    headings: {
      profile: 'Профиль', experience: 'Опыт работы', skills: 'Ключевые навыки',
      projects: 'Собственные проекты', practice: 'Собственная практика',
      education: 'Образование', languages: 'Языки',
    },
  },
  en: {
    file: 'Aleksandr_Apostol_CV_EN.md',
    headings: {
      profile: 'Profile', experience: 'Professional Experience', skills: 'Key Skills',
      projects: 'Personal Projects', practice: 'Independent Practice',
      education: 'Education', languages: 'Languages',
    },
  },
};

// Flat `key: value` frontmatter (lists and nested values are ignored).
export function parseNote(text) {
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
  const meta = {};
  if (match) {
    for (const line of match[1].split('\n')) {
      const kv = /^([A-Za-z_][\w-]*):[ \t]+(.+)$/.exec(line);
      if (kv) meta[kv[1]] = kv[2].trim().replace(/^(["'])(.*)\1$/, '$2');
    }
  }
  return { meta, body: match ? match[2] : text };
}

// Text under `## <heading>` up to the next `## `, a `> ` callout or the end.
export function section(body, heading) {
  const lines = body.split('\n');
  const start = lines.findIndex((l) => l.trim() === `## ${heading}`);
  if (start < 0) return null;
  const out = [];
  for (const line of lines.slice(start + 1)) {
    if (line.startsWith('## ') || line.startsWith('>')) break;
    out.push(line);
  }
  return out.join('\n').trim();
}

async function readNotes(vault, folder) {
  const dir = path.join(vault, folder);
  const names = (await readdir(dir)).filter((n) => n.endsWith('.md')).sort();
  return Promise.all(names.map(async (name) => ({
    name, ...parseNote(await readFile(path.join(dir, name), 'utf8')),
  })));
}

const byNumber = (key) => (a, b) => Number(a.meta[key]) - Number(b.meta[key]);

export async function buildCv(vault, lang) {
  const { headings } = LANGS[lang];
  const L = lang.toUpperCase();
  const need = (value, what) => {
    if (!value) throw new Error(`Нет данных: ${what}`);
    return value;
  };

  const head = parseNote(await readFile(path.join(vault, '00 — Обзор', 'Шапка CV.md'), 'utf8')).body;
  const common = (name) => need(section(head, `${name} (${L})`), `Шапка CV → ${name} (${L})`);

  const jobs = (await readNotes(vault, '01 — Опыт'))
    .filter((n) => n.meta[`cv_title_${lang}`])
    .sort(byNumber('order'))
    .map((n) => `### ${n.meta[`cv_title_${lang}`]}\n*${need(n.meta[`cv_period_${lang}`], `${n.name}: cv_period_${lang}`)}*\n\n`
      + need(section(n.body, `Пункты (${L})`), `${n.name}: Пункты (${L})`));

  const practice = (await readNotes(vault, '01 — Опыт')).find((n) => n.meta.cv_section === 'practice');
  const skills = (await readNotes(vault, '02 — Навыки')).filter((n) => n.meta.cv_order).sort(byNumber('cv_order'))
    .map((n) => need(section(n.body, `CV (${L})`), `${n.name}: CV (${L})`));
  const projects = (await readNotes(vault, '04 — Проекты')).filter((n) => n.meta.cv_order).sort(byNumber('cv_order'))
    .map((n) => need(section(n.body, `CV (${L})`), `${n.name}: CV (${L})`));

  const block = (key, content) => `## ${headings[key]}\n\n${content}`;
  const out = [
    common('Шапка'),
    block('profile', common('Профиль')),
    block('experience', jobs.join('\n\n')),
    block('skills', skills.join('\n')),
    block('projects', projects.join('\n')),
    block('practice', need(practice && section(practice.body, `CV (${L})`), `ИП: CV (${L})`)),
    block('education', common('Образование')),
    block('languages', common('Языки')),
  ].join('\n\n---\n\n') + '\n\n';

  if (/\{\{|\}\}/.test(out)) throw new Error(`${lang}: в CV остались {{маркеры}}`);
  return out;
}

async function main() {
  const vault = process.env.CV_VAULT || DEFAULT_VAULT;
  const check = process.argv.includes('--check');
  let stale = false;
  for (const [lang, { file }] of Object.entries(LANGS)) {
    const text = await buildCv(vault, lang);
    const target = path.join(docsDir, file);
    const current = await readFile(target, 'utf8').catch(() => null);
    if (check) {
      if (current !== text) { console.error(`✗ docs/${file} отличается от хранилища`); stale = true; }
      else console.log(`✓ docs/${file}`);
    } else if (current === text) {
      console.log(`= docs/${file} без изменений`);
    } else {
      await writeFile(target, text);
      console.log(`✎ docs/${file} обновлён`);
    }
  }
  if (stale) process.exit(1);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => { console.error(error.message); process.exit(1); });
}
