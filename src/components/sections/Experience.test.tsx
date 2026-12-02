import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';

import type { Role } from '@/content/resume';
import en from '@/locales/en.json';
import tr from '@/locales/tr.json';

import { Experience } from './Experience';

const roles: Role[] = [
  {
    title: 'Senior Frontend Developer',
    company: 'Gordion',
    companyUrl: 'https://www.gordionteknoloji.com',
    location: 'Istanbul',
    start: '2023-07',
    highlights: ['Rebuilt the booking funnel.'],
  },
  {
    title: 'Frontend Developer',
    company: 'Detaysoft',
    start: '2018-01',
    end: '2018-07',
    highlights: [],
  },
];

const renderExperience = (locale: 'en' | 'tr') =>
  render(
    <NextIntlClientProvider
      locale={locale}
      messages={locale === 'en' ? en : tr}
      timeZone="Europe/Istanbul"
    >
      <Experience roles={roles} />
    </NextIntlClientProvider>,
  );

describe('Experience', () => {
  it('renders every role with a localized period', () => {
    renderExperience('en');

    const items = screen
      .getAllByRole('listitem')
      .filter((item) => item.querySelector('h3'));

    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Jul 2023 – Present');
    expect(items[1]).toHaveTextContent('Jan 2018 – Jul 2018');
  });

  it('links to the company when a url is provided', () => {
    renderExperience('en');

    const link = screen.getByRole('link', { name: 'Gordion' });

    expect(link).toHaveAttribute('href', 'https://www.gordionteknoloji.com');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('only renders highlights when there are any', () => {
    renderExperience('en');

    const [current, earlier] = screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.closest('li'));

    expect(current?.querySelectorAll('ul li')).toHaveLength(1);
    expect(earlier?.querySelector('ul')).toBeNull();
  });

  it('formats dates in Turkish', () => {
    renderExperience('tr');

    expect(screen.getByText('Günümüz', { exact: false })).toBeInTheDocument();
    expect(screen.getAllByText(/Tem 2023/)).not.toHaveLength(0);
  });
});
