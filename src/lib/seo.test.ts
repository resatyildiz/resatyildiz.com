import { describe, expect, it } from 'vitest';

import { profile } from '@/content/resume';

import { homeAlternates, personJsonLd } from './seo';

describe('homeAlternates', () => {
  it('serves the default locale without a prefix', () => {
    expect(homeAlternates()).toEqual({
      en: '/',
      tr: '/tr',
      'x-default': '/',
    });
  });
});

describe('personJsonLd', () => {
  it('describes the profile with localized content', () => {
    const person = personJsonLd('tr');

    expect(person).toMatchObject({
      '@type': 'Person',
      name: profile.name,
      sameAs: Object.values(profile.socials),
      worksFor: { name: 'Gordion' },
    });
    expect(person.url).toMatch(/\/tr$/);
    expect(person.description).toContain('Senior Frontend Developer');
  });
});
