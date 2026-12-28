// SPDX-License-Identifier: GPL-3.0-or-later
import en from '@/assets/flags/en.svg?url';
import fa from '@/assets/flags/fa.svg?url';
import fr from '@/assets/flags/fr.svg?url';
import de from '@/assets/flags/de.svg?url';

export const DEFAULT_LOCALE = 'en';

export const LOCALES = {
  en: { name: 'English', dir: 'ltr', flag: en, openGraph: 'en_US' },
  fa: { name: 'فارسی', dir: 'rtl', flag: fa, openGraph: 'fa_IR' },
  fr: { name: 'Français', dir: 'ltr', flag: fr, openGraph: 'fr_FR' },
  de: { name: 'Deutsch', dir: 'ltr', flag: de, openGraph: 'de_DE' },
} as const;

export type Locale = keyof typeof LOCALES;

export const LOCALE_CODES = Object.keys(LOCALES) as Locale[];

/** Static paths that repeat a page in every locale. English has no URL prefix. */
export function localePaths() {
  return LOCALE_CODES.map((locale) => ({
    params: { locale: localeParam(locale) },
    props: { locale },
  }));
}

export function localeParam(locale: Locale) {
  return locale === DEFAULT_LOCALE ? undefined : locale;
}

/** Turns a site path such as "/about" into its address in the given locale. */
export function localizePath(path: string, locale: Locale) {
  if (locale === DEFAULT_LOCALE) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}
