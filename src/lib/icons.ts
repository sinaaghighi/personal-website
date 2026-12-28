// SPDX-License-Identifier: GPL-3.0-or-later
const files = import.meta.glob<string>('../assets/icons/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export type IconName =
  | 'arrow-left'
  | 'article'
  | 'briefcase'
  | 'chevron-down'
  | 'close'
  | 'code'
  | 'external-link'
  | 'folder'
  | 'github'
  | 'gitlab'
  | 'instagram'
  | 'linkedin'
  | 'mail'
  | 'menu'
  | 'message'
  | 'monitor'
  | 'moon'
  | 'rss'
  | 'server'
  | 'sun'
  | 'teach'
  | 'telegram'
  | 'user'
  | 'x';

/** Returns the inner markup of an icon, without its outer <svg> element. */
export function iconMarkup(name: IconName) {
  const source = files[`../assets/icons/${name}.svg`];
  if (!source) throw new Error(`Unknown icon: ${name}`);
  return source.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '');
}
