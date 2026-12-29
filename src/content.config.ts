// SPDX-License-Identifier: GPL-3.0-or-later
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Every entry is a folder. It holds one Markdown file per language and, when the
 * languages share data such as dates, one meta.yaml file.
 */
const LANGUAGE_FILES = '*/{en,fa,fr,de}.md';

const texts = (collection: string) =>
  glob({ base: `./src/content/${collection}`, pattern: LANGUAGE_FILES });
const meta = (collection: string) =>
  glob({ base: `./src/content/${collection}`, pattern: '*/meta.yaml' });

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use the form YYYY-MM');
const period = z.object({ from: month, to: month.optional() });

export const collections = {
  blog: defineCollection({
    loader: texts('blog'),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      coverAlt: z.string().optional(),
    }),
  }),
  blogMeta: defineCollection({
    loader: meta('blog'),
    schema: ({ image }) =>
      z.object({
        category: z.enum(['tech', 'politics', 'notes']),
        tags: z.array(z.string()).default([]),
        publishedAt: z.coerce.date(),
        updatedAt: z.coerce.date().optional(),
        cover: image().optional(),
        draft: z.boolean().default(false),
      }),
  }),
  projects: defineCollection({
    loader: texts('projects'),
    schema: z.object({
      title: z.string(),
      summary: z.string(),
      role: z.string(),
      coverAlt: z.string().optional(),
      galleryAlt: z.array(z.string()).default([]),
    }),
  }),
  projectsMeta: defineCollection({
    loader: meta('projects'),
    schema: ({ image }) =>
      z.object({
        company: z.string().optional(),
        period,
        stack: z.array(z.string()).default([]),
        status: z.enum(['live', 'in-progress', 'archived']),
        links: z.object({ website: z.url().optional(), source: z.url().optional() }).default({}),
        cover: image().optional(),
        gallery: z.array(image()).default([]),
        featured: z.boolean().default(false),
        draft: z.boolean().default(false),
      }),
  }),
  experience: defineCollection({
    loader: texts('experience'),
    schema: z.object({ company: z.string(), role: z.string(), summary: z.string() }),
  }),
  experienceMeta: defineCollection({
    loader: meta('experience'),
    schema: z.object({
      period,
      website: z.url().optional(),
      draft: z.boolean().default(false),
    }),
  }),
  volunteering: defineCollection({
    loader: texts('volunteering'),
    schema: z.object({
      organization: z.string(),
      role: z.string(),
      summary: z.string(),
      photos: z.array(z.object({ alt: z.string(), caption: z.string() })).default([]),
    }),
  }),
  volunteeringMeta: defineCollection({
    loader: meta('volunteering'),
    schema: ({ image }) =>
      z.object({
        period,
        website: z.url().optional(),
        photos: z.array(image()).default([]),
        draft: z.boolean().default(false),
      }),
  }),
  skills: defineCollection({
    loader: texts('skills'),
    schema: z.object({ title: z.string(), order: z.number(), items: z.array(z.string()) }),
  }),
  pages: defineCollection({
    loader: texts('pages'),
    schema: z.object({ title: z.string() }),
  }),
  docs: defineCollection({
    loader: texts('docs'),
    schema: z.object({ title: z.string(), description: z.string(), order: z.number().default(0) }),
  }),
};
