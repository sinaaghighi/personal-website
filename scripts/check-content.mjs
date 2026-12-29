// SPDX-License-Identifier: GPL-3.0-or-later

/*
 * Checks the rules for src/content that a schema cannot express:
 * - every entry exists in every language
 * - post addresses do not clash with blog categories
 * - headings start at level 2, skip no level and share their anchors across languages
 * - Persian texts use Persian letters and zero-width non-joiners
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'src/content';
const LANGUAGES = ['en', 'fa', 'fr', 'de'];
const WITH_META = ['blog', 'projects', 'experience', 'volunteering'];
const RESERVED_POSTS = ['tech', 'politics', 'notes'];
const problems = [];

const folders = (path) =>
  existsSync(path)
    ? readdirSync(path, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
    : [];

/** Lists the headings of a Markdown text, leaving out front matter and code blocks. */
function readHeadings(source) {
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^(```|~~~)[\s\S]*?^\1/gm, '');
  return [...body.matchAll(/^(#{1,6})\s+(.+)$/gm)].map(([, marks, text]) => ({
    level: marks.length,
    text,
    anchor: text.match(/\{#([\w-]+)\}\s*$/)?.[1],
  }));
}

function checkHeadings(file, headings) {
  let previous = 1;
  for (const { level, text, anchor } of headings) {
    if (level === 1) problems.push(`${file}: "${text}" is a second h1. Start at level 2 (##).`);
    if (level > previous + 1) problems.push(`${file}: "${text}" skips a heading level.`);
    if (!anchor) problems.push(`${file}: "${text}" has no anchor. Add one, such as {#my-anchor}.`);
    previous = level;
  }
}

function checkPersian(file, source) {
  const rules = [
    [/[يك]/, 'Arabic letters ي or ك, use ی and ک'],
    [
      /(?<![\u0600-\u06FF\u200c])(ن?می) (?=[\u0600-\u06FF])/,
      'a space after «می», use a zero-width non-joiner',
    ],
    [
      /[\u0600-\u06FF] (ها|های|هایی)(?![\u0600-\u06FF])/,
      'a space before «ها», use a zero-width non-joiner',
    ],
  ];
  source.split('\n').forEach((line, index) => {
    for (const [pattern, message] of rules) {
      if (pattern.test(line)) problems.push(`${file}:${index + 1}: ${message}.`);
    }
  });
}

for (const collection of folders(ROOT)) {
  for (const slug of folders(join(ROOT, collection))) {
    const folder = join(ROOT, collection, slug);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      problems.push(`${folder}: use lowercase letters, digits and hyphens only.`);
    }
    if (collection === 'blog' && RESERVED_POSTS.includes(slug)) {
      problems.push(`${folder}: "${slug}" is the address of a blog category.`);
    }
    if (WITH_META.includes(collection) && !existsSync(join(folder, 'meta.yaml'))) {
      problems.push(`${folder}: meta.yaml is missing.`);
    }

    const anchors = new Map();
    for (const language of LANGUAGES) {
      const file = join(folder, `${language}.md`);
      if (!existsSync(file)) {
        problems.push(`${file} is missing.`);
        continue;
      }
      const source = readFileSync(file, 'utf8');
      const headings = readHeadings(source);
      checkHeadings(file, headings);
      if (language === 'fa') checkPersian(file, source);
      anchors.set(language, headings.map(({ level, anchor }) => `${level}#${anchor}`).join(' '));
    }
    if (new Set(anchors.values()).size > 1) {
      problems.push(`${folder}: headings or their anchors differ between languages.`);
    }
  }
}

checkPersian('locales/fa.po', readFileSync('locales/fa.po', 'utf8'));

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Content is complete and consistent.');
}
