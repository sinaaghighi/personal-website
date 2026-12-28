// SPDX-License-Identifier: GPL-3.0-or-later
import type { SearchItem } from '@/pages/[...locale]/search.json';

/** Makes spelling variants equal: accents, Arabic letters, joiners and spaces. */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/ß/g, 'ss')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\s\u200c_-]+/g, ' ')
    .trim();
}

const compact = (text: string) => normalize(text).replace(/ /g, '');

function score(item: SearchItem, words: string[]) {
  const title = compact(item.title);
  const summary = compact(item.summary);
  const text = compact(item.text);
  let total = 0;
  for (const word of words) {
    if (title.startsWith(word)) total += 8;
    else if (title.includes(word)) total += 5;
    else if (summary.includes(word)) total += 2;
    else if (text.includes(word)) total += 1;
    else return 0;
  }
  return total;
}

/** Returns the items that contain every word of the query, best matches first. */
export function search(items: SearchItem[], query: string) {
  const words = normalize(query).split(' ').filter(Boolean);
  if (words.length === 0) return [];
  return items
    .map((item) => ({ item, score: score(item, words) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map(({ item }) => item);
}
