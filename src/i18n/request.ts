import { locale as rootLocale } from 'next/root-params';
import { hasLocale, type Messages } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';

import { routing } from './routing';

export default getRequestConfig(async () => {
  const requested = await rootLocale();
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const messages = (
    (await import(`../locales/${locale}.json`)) as {
      default: Messages;
    }
  ).default;

  return { locale, messages, timeZone: 'Europe/Istanbul' };
});
