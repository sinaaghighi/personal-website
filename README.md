# personal-website

The source code of [sinaaghighi.com](https://sinaaghighi.com), a static website in four languages.

[فارسی](README.fa.md)

## Features

- Every page has its own address and its own HTML file
- English, Persian (right to left), French and German
- Blog with categories, tags, a table of contents and an RSS feed per language
- Search in every language, without a server
- Light and dark themes that follow the device, with a menu to choose one
- Imperial and Solar Hijri dates in Persian
- No requests to other servers, enforced by a content security policy

## Requirements

- [Node.js](https://nodejs.org) 22.23.4 or later
- npm, which comes with Node.js

## Getting started

```sh
git clone https://github.com/sinaaghighi/personal-website.git
cd personal-website
npm install
npm run dev
```

The site is now available at <http://localhost:4321>.

## Commands

| Command                | What it does                                                 |
| ---------------------- | ------------------------------------------------------------ |
| `npm run dev`          | Starts the development server                                |
| `npm run build`        | Builds the site into `dist/`                                 |
| `npm run preview`      | Serves the built site                                        |
| `npm run check`        | Checks formatting, types, translations and content           |
| `npm run format`       | Formats all files                                            |
| `npm run i18n:extract` | Updates the translation files with new strings from the code |

## Structure

```text
.
├── docs/               Project documentation
├── LICENSES/           License texts for content
├── locales/            Interface translations (gettext)
├── public/             Files served as they are
├── scripts/            Checks and translation tools
└── src/
    ├── assets/         Fonts, icons, flags, logo and images
    ├── components/     Reusable parts of a page
    ├── config/         Site name, menus and links
    ├── content/        Posts, projects, experience and documents
    ├── i18n/           Languages, translations and dates
    ├── layouts/        The frame around every page
    ├── lib/            Helper modules
    ├── pages/          One file per address
    └── styles/         Fonts, design tokens and base styles
```

## Addresses

A file in `src/pages/[...locale]/` creates one page per language. English has no prefix, and the
rest of the address stays the same in every language:

| File          | English  | Persian     | French      | German      |
| ------------- | -------- | ----------- | ----------- | ----------- |
| `index.astro` | `/`      | `/fa`       | `/fr`       | `/de`       |
| `about.astro` | `/about` | `/fa/about` | `/fr/about` | `/de/about` |

## Content

Every post, project and job is a folder in `src/content/`. The name of the folder becomes its
address. Shared data lives in `meta.yaml`, and each language has a Markdown file:

```text
src/content/blog/my-post/
├── meta.yaml           Dates, category, tags and cover
├── en.md
├── fa.md
├── fr.md
└── de.md
```

- The title in the front matter is the only `h1`. Start headings in the text with `##`.
- Give every heading the same anchor in all languages: `## Installation {#installation}`
- Set `draft: true` in `meta.yaml` to keep an entry out of the build.

`src/content.config.ts` lists all fields. `npm run check:content` reports missing languages and
broken rules.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

| Part                                   | License                                           |
| -------------------------------------- | ------------------------------------------------- |
| Source code                            | [GPL-3.0-or-later](LICENSE)                       |
| Texts in `src/content/` and `locales/` | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt)         |
| Vazirmatn                              | [OFL 1.1](src/assets/fonts/OFL-Vazirmatn.txt)     |
| JetBrains Mono                         | [OFL 1.1](src/assets/fonts/OFL-JetBrainsMono.txt) |
| Icons from Tabler Icons                | [MIT](src/assets/icons/LICENSE-Tabler-Icons.txt)  |

All rights are reserved for anything this table does not list.
