// SPDX-License-Identifier: GPL-3.0-or-later

/*
 * Collects every t('…') and N_('…') string from src/ into locales/messages.pot and
 * brings the .po files up to date. Existing translations stay as they are.
 *
 * With --check it changes nothing and fails when a file is out of date or a
 * translation is missing.
 */
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { po } from 'gettext-parser';

const TEMPLATE = 'locales/messages.pot';
const checkOnly = process.argv.includes('--check');
const problems = [];

const references = new Map();
for (const file of globSync('src/**/*.{astro,ts}').sort()) {
  const source = readFileSync(file, 'utf8');
  for (const [, , message] of source.matchAll(/\b(?:t|N_)\(\s*(['"])((?:(?!\1).)+)\1/g)) {
    references.set(message, (references.get(message) ?? new Set()).add(file));
  }
}
const messages = [...references.keys()].sort((a, b) => a.localeCompare(b, 'en'));

function compile(headers, translations = {}) {
  const entries = { '': { msgid: '', msgstr: [''] } };
  for (const message of messages) {
    const { msgstr = [''], comments } = translations[message] ?? {};
    entries[message] = {
      msgid: message,
      msgstr,
      comments: {
        ...(comments?.translator && { translator: comments.translator }),
        reference: [...references.get(message)].join('\n'),
      },
    };
  }
  const output = po.compile({ charset: 'utf-8', headers, translations: { '': entries } });
  return `${output.toString().trimEnd()}\n`;
}

function update(file, content) {
  let current = '';
  try {
    current = readFileSync(file, 'utf8');
  } catch {
    // The file does not exist yet.
  }
  if (current === content) return;
  if (checkOnly) problems.push(`${file} is out of date. Run "npm run i18n:extract".`);
  else writeFileSync(file, content);
}

const headers = {
  'Project-Id-Version': 'personal-website',
  'MIME-Version': '1.0',
  'Content-Type': 'text/plain; charset=utf-8',
  'Content-Transfer-Encoding': '8bit',
};
update(TEMPLATE, compile(headers));

for (const file of globSync('locales/*.po').sort()) {
  const catalog = po.parse(readFileSync(file));
  const translations = catalog.translations[''] ?? {};
  update(file, compile({ ...headers, Language: basename(file, '.po') }, translations));
  for (const message of messages) {
    if (!translations[message]?.msgstr[0])
      problems.push(`${file}: no translation for "${message}"`);
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${messages.length} messages, all translated.`);
}
