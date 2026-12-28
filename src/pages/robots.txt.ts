// SPDX-License-Identifier: GPL-3.0-or-later
import type { APIContext } from 'astro';

export function GET({ site }: APIContext) {
  const lines = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${new URL('/sitemap-index.xml', site)}`,
  ];
  return new Response(`${lines.join('\n')}\n`);
}
