// SPDX-License-Identifier: GPL-3.0-or-later
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { localeParam, LOCALE_CODES, type Locale } from '@/i18n/locales';

type Localized = 'blog' | 'projects' | 'experience' | 'volunteering';

export type Entry<C extends Localized> = {
  slug: string;
  text: CollectionEntry<C>;
  meta: CollectionEntry<`${C}Meta`>['data'];
};

export type Post = Entry<'blog'>;
export type Project = Entry<'projects'>;
export type Job = Entry<'experience'>;
export type VolunteerRole = Entry<'volunteering'>;

/** Reads a collection in one language and joins each entry with its shared data. */
async function getEntries<C extends Localized>(collection: C, locale: Locale): Promise<Entry<C>[]> {
  const texts = await getCollection(collection, ({ id }) => id.endsWith(`/${locale}`));
  const entries = await Promise.all(
    texts.map(async (text) => {
      const slug = text.id.split('/')[0]!;
      const meta = await getEntry(`${collection}Meta` as const, `${slug}/meta`);
      if (!meta) throw new Error(`Missing meta.yaml in ${collection}/${slug}`);
      return { slug, text, meta: meta.data } as unknown as Entry<C>;
    }),
  );
  // Drafts show up in development only.
  return entries.filter(({ meta }) => import.meta.env.DEV || !meta.draft);
}

export async function getPosts(locale: Locale) {
  const posts = await getEntries('blog', locale);
  return posts.sort((a, b) => b.meta.publishedAt.getTime() - a.meta.publishedAt.getTime());
}

type Period = { from: string; to?: string | undefined };

const newestFirst = (a: { meta: { period: Period } }, b: { meta: { period: Period } }) =>
  (b.meta.period.to ?? '9999').localeCompare(a.meta.period.to ?? '9999') ||
  b.meta.period.from.localeCompare(a.meta.period.from);

export async function getProjects(locale: Locale) {
  return (await getEntries('projects', locale)).sort(newestFirst);
}

export async function getJobs(locale: Locale) {
  return (await getEntries('experience', locale)).sort(newestFirst);
}

export async function getVolunteering(locale: Locale) {
  return (await getEntries('volunteering', locale)).sort(newestFirst);
}

export async function getSkills(locale: Locale) {
  const groups = await getCollection('skills', ({ id }) => id.endsWith(`/${locale}`));
  return groups.map(({ data }) => data).sort((a, b) => a.order - b.order);
}

export async function getDocs(locale: Locale) {
  const docs = await getCollection('docs', ({ id }) => id.endsWith(`/${locale}`));
  return docs
    .map((text) => ({ slug: text.id.split('/')[0]!, text }))
    .sort((a, b) => a.text.data.order - b.text.data.order);
}

/** The text of a single page, such as the About page. */
export async function getPage(slug: string, locale: Locale) {
  const page = await getEntry('pages', `${slug}/${locale}`);
  if (!page) throw new Error(`Missing ${locale}.md in pages/${slug}`);
  return page;
}

/** Static paths for a page per entry and per language. */
export async function entryPaths<T extends { slug: string }>(
  load: (locale: Locale) => Promise<T[]>,
) {
  const paths = await Promise.all(
    LOCALE_CODES.map(async (locale) =>
      (await load(locale)).map((entry) => ({
        params: { locale: localeParam(locale), slug: entry.slug },
        props: { locale, entry },
      })),
    ),
  );
  return paths.flat();
}
