import { describe, expect, it } from 'vitest';

import { routing } from '@/i18n/routing';

import { getResume } from './resume';

const [defaultLocale, ...otherLocales] = routing.locales;
const reference = getResume(defaultLocale);

const shape = (locale: (typeof routing.locales)[number]) => {
  const resume = getResume(locale);

  return {
    domains: resume.domains.map(({ kind }) => kind),
    roles: resume.roles.map(({ company, start, end, highlights }) => ({
      company,
      start,
      end,
      highlights: highlights.length,
    })),
    skills: resume.skills.map(({ items }) => items.length),
    education: resume.education.map(({ period }) => period),
    languages: resume.languages.length,
  };
};

describe('resume content', () => {
  it.each(otherLocales)(
    'keeps %s in sync with the default locale',
    (locale) => {
      expect(shape(locale)).toEqual(shape(defaultLocale));
    },
  );

  it('lists roles from the most recent to the oldest', () => {
    const starts = reference.roles.map(({ start }) => start);

    expect(starts).toEqual([...starts].sort().reverse());
  });

  it('marks only the current role as ongoing', () => {
    expect(reference.roles.filter(({ end }) => !end)).toHaveLength(1);
  });
});
