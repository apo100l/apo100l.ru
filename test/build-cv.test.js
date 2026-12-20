import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { buildCv, parseNote, section } from '../scripts/build-cv.js';

test('parseNote reads flat frontmatter and skips lists', () => {
  const { meta, body } = parseNote('---\norder: 2\ncv_title_ru: "A — B"\nstack:\n  - x\n---\n# T\n');
  assert.equal(meta.order, '2');
  assert.equal(meta.cv_title_ru, 'A — B');
  assert.equal(meta.stack, undefined);
  assert.equal(body, '# T\n');
});

test('section stops at the next heading and at callouts', () => {
  const body = '## A\none\n\ntwo\n\n> [!note] skip\n## B\nthree\n';
  assert.equal(section(body, 'A'), 'one\n\ntwo');
  assert.equal(section(body, 'B'), 'three');
  assert.equal(section(body, 'C'), null);
});

test('buildCv assembles a CV and fails on missing data', async () => {
  const vault = await mkdtemp(path.join(tmpdir(), 'vault-'));
  try {
    for (const dir of ['00 — Обзор', '01 — Опыт', '02 — Навыки', '04 — Проекты']) {
      await mkdir(path.join(vault, dir));
    }
    const write = (file, text) => writeFile(path.join(vault, file), text);
    const common = ['Шапка', 'Профиль', 'Образование', 'Языки']
      .map((n) => `## ${n} (EN)\n${n} text`).join('\n\n');
    await write('00 — Обзор/Шапка CV.md', `---\ntype: cv-header\n---\n\n${common}\n`);
    await write('01 — Опыт/Job.md', '---\norder: 1\ncv_title_en: Dev — Acme\ncv_period_en: 2020 – now\n---\n## Пункты (EN)\n- did things\n');
    await write('01 — Опыт/Own.md', '---\ncv_section: practice\n---\n## CV (EN)\nown practice\n');
    await write('02 — Навыки/S.md', '---\ncv_order: 1\n---\n## CV (EN)\n- **Skills:** `A`\n');
    await write('04 — Проекты/P.md', '---\ncv_order: 1\n---\n## CV (EN)\n- **Proj** — text\n');
    const cv = await buildCv(vault, 'en');
    assert.match(cv, /^Шапка text\n\n---\n\n## Profile\n\nПрофиль text/);
    assert.match(cv, /### Dev — Acme\n\*2020 – now\*\n\n- did things/);
    assert.match(cv, /## Key Skills\n\n- \*\*Skills:\*\* `A`/);
    await assert.rejects(buildCv(vault, 'ru'), /Нет данных/);
  } finally {
    await rm(vault, { recursive: true, force: true });
  }
});
