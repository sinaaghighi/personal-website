// SPDX-License-Identifier: GPL-3.0-or-later
import type { APIContext } from 'astro';
import { FOOTER_LINKS, NAVIGATION, SITE_NAME } from '@/config/site';
import { DEFAULT_LOCALE, LOCALE_CODES, LOCALES, localizePath } from '@/i18n/locales';
import { getPosts, getProjects } from '@/lib/content';

/** A Markdown summary of the site for language models, see https://llmstxt.org */
export async function GET({ site }: APIContext) {
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${new URL(path, site).href})${note ? `: ${note}` : ''}`;

  const projects = await getProjects(DEFAULT_LOCALE);
  const posts = await getPosts(DEFAULT_LOCALE);
  const sections = [
    ['Pages', NAVIGATION.map(({ label, path }) => link(label, path))],
    [
      'Projects',
      projects.map(({ slug, text }) =>
        link(text.data.title, `/projects/${slug}`, text.data.summary),
      ),
    ],
    [
      'Blog',
      posts.map(({ slug, text }) => link(text.data.title, `/blog/${slug}`, text.data.description)),
    ],
    ['Languages', LOCALE_CODES.map((code) => link(LOCALES[code].name, localizePath('/', code)))],
    ['Optional', FOOTER_LINKS.map(({ label, path }) => link(label, path))],
  ] as const;

  const body = sections
    .filter(([, links]) => links.length > 0)
    .map(([title, links]) => `## ${title}\n\n${links.join('\n')}\n`);
  return new Response([`# ${SITE_NAME}\n`, ...body].join('\n'));
}
