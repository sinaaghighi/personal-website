// SPDX-License-Identifier: GPL-3.0-or-later
import { po } from 'gettext-parser';
import { DEFAULT_LOCALE, type Locale } from './locales';

const files = import.meta.glob<string>('/locales/*.po', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const catalogs = new Map<string, Record<string, { msgstr: string[] }>>();

for (const [path, source] of Object.entries(files)) {
  const locale = path.replace(/^.*\/|\.po$/g, '');
  catalogs.set(locale, po.parse(source).translations[''] ?? {});
}

/** Marks a string for extraction without translating it, like gettext's N_(). */
export function N_<T extends string>(message: T): T {
  return message;
}

/** Returns the translation function of a locale. The English text is the message ID. */
export function useTranslations(locale: Locale) {
  return (message: string, values: Record<string, string | number> = {}) => {
    const translation = catalogs.get(locale)?.[message]?.msgstr[0];
    if (!translation && locale !== DEFAULT_LOCALE) {
      throw new Error(`Missing ${locale} translation: "${message}"`);
    }
    return (translation || message).replace(/\{(\w+)\}/g, (match, key) =>
      key in values ? String(values[key]) : match,
    );
  };
}
