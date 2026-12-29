// SPDX-License-Identifier: GPL-3.0-or-later
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { BLOG_CATEGORIES, SITE_NAME } from '@/config/site';
import { localePaths, localizePath, type Locale } from '@/i18n/locales';
import { useTranslations } from '@/i18n/translate';
import { getPosts } from '@/lib/content';

export const getStaticPaths = localePaths;

export async function GET({ props, site }: APIContext<{ locale: Locale }>) {
  const { locale } = props;
  const t = useTranslations(locale);
  const posts = await getPosts(locale);
  return rss({
    title: `${t(SITE_NAME)}, ${t('Blog')}`,
    description: t('Latest posts'),
    site: site!,
    trailingSlash: false,
    customData: `<language>${locale}</language>`,
    items: posts.map(({ slug, text, meta }) => ({
      title: text.data.title,
      description: text.data.description,
      link: localizePath(`/blog/${slug}`, locale),
      pubDate: meta.publishedAt,
      categories: [t(BLOG_CATEGORIES[meta.category].label), ...meta.tags],
    })),
  });
}
