import { describe, expect, it } from 'vitest';

import { profile } from '@/content/resume';
import { routing } from '@/i18n/routing';

import { homeAlternates, profilePageJsonLd } from './seo';

describe('homeAlternates', () => {
  it('serves the default locale without a prefix', () => {
    expect(homeAlternates()).toEqual({
      en: '/',
      tr: '/tr',
      'x-default': '/',
    });
  });
});

describe('profilePageJsonLd', () => {
  const graph = profilePageJsonLd('tr')['@graph'];
  const byType = (type: string) => graph.find((node) => node['@type'] === type);

  it('links the localized profile page to a single person entity', () => {
    const person = byType('Person');
    const page = byType('ProfilePage');

    expect(person).toMatchObject({
      name: profile.name,
      alternateName: profile.alternateNames,
      sameAs: Object.values(profile.socials),
      worksFor: { name: 'Gordion' },
    });
    expect(page).toMatchObject({ mainEntity: { '@id': person?.['@id'] } });
    expect(page?.url).toMatch(/\/tr$/);
  });

  it('keeps the person id stable across locales', () => {
    const ids = routing.locales.map(
      (locale) =>
        profilePageJsonLd(locale)['@graph'].find(
          (node) => node['@type'] === 'Person',
        )?.['@id'],
    );

    expect(new Set(ids).size).toBe(1);
  });
});
