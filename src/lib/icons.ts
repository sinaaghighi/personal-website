// SPDX-License-Identifier: GPL-3.0-or-later
const files = import.meta.glob<string>('../assets/icons/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export type IconName =
  | 'browser'
  | 'check'
  | 'chevron-down'
  | 'chevron-right'
  | 'close'
  | 'code'
  | 'cpu'
  | 'github'
  | 'gitlab'
  | 'instagram'
  | 'language'
  | 'linkedin'
  | 'mail'
  | 'map-pin'
  | 'menu'
  | 'message'
  | 'moon'
  | 'notes'
  | 'rss'
  | 'school'
  | 'search'
  | 'speakerphone'
  | 'sun'
  | 'system'
  | 'telegram'
  | 'terminal'
  | 'x';

/** Returns the inner markup of an icon, without its outer <svg> element. */
export function iconMarkup(name: IconName) {
  const source = files[`../assets/icons/${name}.svg`];
  if (!source) throw new Error(`Unknown icon: ${name}`);
  return source.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '');
}
