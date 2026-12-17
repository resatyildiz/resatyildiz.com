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

const personId = absoluteUrl('/#person');
const websiteId = absoluteUrl('/#website');

export function profilePageJsonLd(locale: Locale) {
  const resume = getResume(locale);
  const [currentRole] = resume.roles;
  const url = absoluteUrl(localizedHome(locale));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: absoluteUrl('/'),
        name: profile.name,
        alternateName: profile.alternateNames,
        inLanguage: routing.locales,
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: `${profile.name} · ${profile.jobTitle}`,
        inLanguage: locale,
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: profile.name,
        alternateName: profile.alternateNames,
        givenName: profile.givenName,
        familyName: profile.familyName,
        jobTitle: profile.jobTitle,
        description: resume.summary,
        url: absoluteUrl('/'),
        image: {
          '@type': 'ImageObject',
          url: absoluteUrl(profile.photo),
          caption: profile.name,
        },
        email: `mailto:${profile.email}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kayseri',
          addressCountry: 'TR',
        },
        nationality: { '@type': 'Country', name: 'Türkiye' },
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
      },
    ],
  };
}
