import type { Locale } from 'next-intl';

import { getResume, profile } from '@/content/resume';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

import { absoluteUrl } from './site';

export const localizedHome = (locale: Locale) =>
  getPathname({ locale, href: '/' });

export const homeAlternates = () =>
  Object.fromEntries([
    ...routing.locales.map((locale) => [locale, localizedHome(locale)]),
    ['x-default', localizedHome(routing.defaultLocale)],
  ]) as Record<Locale | 'x-default', string>;

export const openGraphLocale: Record<Locale, string> = {
  en: 'en_US',
  tr: 'tr_TR',
};

export function personJsonLd(locale: Locale) {
  const resume = getResume(locale);
  const [currentRole] = resume.roles;

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.jobTitle,
    description: resume.summary,
    url: absoluteUrl(localizedHome(locale)),
    image: absoluteUrl(profile.photo),
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kayseri',
      addressCountry: 'TR',
    },
    sameAs: Object.values(profile.socials),
    worksFor: currentRole && {
      '@type': 'Organization',
      name: currentRole.company,
      url: currentRole.companyUrl,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Cumhuriyet University',
    },
    knowsAbout: resume.skills.flatMap(({ items }) => items),
    knowsLanguage: ['tr', 'en'],
  };
}
