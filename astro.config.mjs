// SPDX-License-Identifier: GPL-3.0-or-later
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sinaaghighi.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // Writes /about as about.html, so no URL needs a trailing slash.
    format: 'file',
    inlineStylesheets: 'never',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404'),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', fa: 'fa', fr: 'fr', de: 'de' },
      },
    }),
  ],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: {
        // Allows explicit heading anchors: ## Title {#anchor}
        attributes: true,
        smartPunctuation: false,
      },
    }),
  },
  vite: {
    build: {
      // Keeps scripts and fonts in files, so the content security policy stays strict.
      assetsInlineLimit: 0,
    },
  },
});
