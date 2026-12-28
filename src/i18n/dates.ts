// SPDX-License-Identifier: GPL-3.0-or-later
import type { Locale } from './locales';

/** Years between the Solar Hijri calendar and the Iranian Imperial calendar. */
const IMPERIAL_OFFSET = 1180;

const latinToPersianDigits = (value: number) =>
  new Intl.NumberFormat('fa-IR', { useGrouping: false }).format(value);

/** Reads the parts of a date in the Solar Hijri calendar. */
function solarHijri(date: Date) {
  const read = (options: Intl.DateTimeFormatOptions, locale = 'fa-IR-u-ca-persian') =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' })
      .formatToParts(date)
      .find((part) => part.type === Object.keys(options)[0])!.value;

  const year = Number(read({ year: 'numeric' }, 'en-US-u-ca-persian-nu-latn'));
  return {
    weekday: read({ weekday: 'long' }),
    day: read({ day: 'numeric' }),
    month: read({ month: 'long' }),
    year: `${latinToPersianDigits(year + IMPERIAL_OFFSET)} (${latinToPersianDigits(year)})`,
  };
}

/** Formats a full date, such as "Monday, December 28, 2026". */
export function formatDate(date: Date, locale: Locale) {
  if (locale === 'fa') {
    const { weekday, day, month, year } = solarHijri(date);
    return `${weekday}، ${day} ${month} ${year}`;
  }
  return new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' }).format(date);
}

/** Formats a month given as YYYY-MM, such as "December 2026". */
export function formatMonth(value: string, locale: Locale) {
  // The middle of the month falls in the Solar Hijri month that covers most of it.
  const date = new Date(`${value}-15T00:00:00Z`);
  if (locale === 'fa') {
    const { month, year } = solarHijri(date);
    return `${month} ${year}`;
  }
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(date);
}

/** Formats a date for the datetime attribute and for structured data. */
export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}
