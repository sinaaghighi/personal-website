// SPDX-License-Identifier: GPL-3.0-or-later
import type { APIContext } from 'astro';
import { BLOG_CATEGORIES, FOCUS_AREAS, NAVIGATION, SERVICES } from '@/config/site';
import { localePaths, localizePath, type Locale } from '@/i18n/locales';
import { useTranslations } from '@/i18n/translate';
import {
  getDocs,
  getJobs,
  getPage,
  getPosts,
  getProjects,
  getSkills,
  getVolunteering,
} from '@/lib/content';

export interface SearchItem {
  title: string;
  /** What the item is, such as "Blog" or "Projects". */
  kind: string;
  url: string;
  summary: string;
  text: string;
}

export const getStaticPaths = localePaths;

/** Reduces Markdown to the words that a visitor sees. */
const plainText = (markdown = '') =>
  markdown
    .replace(/\{#[\w-]+\}/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_>#|~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** The search index of one language. The browser loads it when the search opens. */
export async function GET({ props }: APIContext<{ locale: Locale }>) {
  const { locale } = props;
  const t = useTranslations(locale);
  const url = (path: string) => localizePath(path, locale);

  const about = await getPage('about', locale);
  const skills = (await getSkills(locale)).flatMap(({ title, items }) => [title, ...items]);
  const pageTexts: Record<string, string> = {
    '/about': plainText(about.body),
    '/experience': skills.join(' '),
  };

  const items: SearchItem[] = [
    ...NAVIGATION.map(({ path, label }) => ({
      title: t(label),
      kind: t('Page'),
      url: url(path),
      summary: '',
      text: pageTexts[path] ?? '',
    })),
    ...Object.entries(BLOG_CATEGORIES).map(([slug, { label }]) => ({
      title: t(label),
      kind: t('Category'),
      url: url(`/blog/${slug}`),
      summary: '',
      text: '',
    })),
    ...SERVICES.map(({ id, label }) => ({
      title: t(label),
      kind: t('Services'),
      url: url(`/services#${id}`),
      summary: '',
      text: FOCUS_AREAS.filter((area) => area.label === label)
        .map((area) => t(area.text))
        .join(' '),
    })),
    ...(await getProjects(locale)).map(({ slug, text, meta }) => ({
      title: text.data.title,
      kind: t('Projects'),
      url: url(`/projects/${slug}`),
      summary: `${text.data.summary} ${meta.stack.join(' ')}`,
      text: plainText(text.body),
    })),
    ...(await getJobs(locale)).map(({ slug, text }) => ({
      title: text.data.company,
      kind: t('Experience'),
      url: url(`/experience/${slug}`),
      summary: `${text.data.role} ${text.data.summary}`,
      text: plainText(text.body),
    })),
    ...(await getVolunteering(locale)).map(({ slug, text }) => ({
      title: text.data.organization,
      kind: t('Volunteering'),
      url: url(`/experience#${slug}`),
      summary: `${text.data.role} ${text.data.summary}`,
      text: text.data.photos.map(({ caption }) => caption).join(' '),
    })),
    ...(await getPosts(locale)).map(({ slug, text, meta }) => ({
      title: text.data.title,
      kind: t('Blog'),
      url: url(`/blog/${slug}`),
      summary: `${text.data.description} ${meta.tags.join(' ')}`,
      text: plainText(text.body),
    })),
    ...(await getDocs(locale)).map(({ slug, text }) => ({
      title: text.data.title,
      kind: t('Docs'),
      url: url(`/docs/${slug}`),
      summary: text.data.description,
      text: plainText(text.body),
    })),
  ];
  return Response.json(items);
}
