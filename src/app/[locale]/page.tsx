import type { Metadata } from 'next';
import { type Locale, useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import { Contact } from '@/components/sections/Contact';
import { Domains } from '@/components/sections/Domains';
import { Education } from '@/components/sections/Education';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Skills } from '@/components/sections/Skills';
import { getResume } from '@/content/resume';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: 'Metadata',
  });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default function HomePage() {
  const resume = getResume(useLocale());

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-6">
      <Hero
        headline={resume.headline}
        location={resume.location}
        summary={resume.summary}
      />
      <Domains domains={resume.domains} />
      <Experience roles={resume.roles} />
      <Skills groups={resume.skills} />
      <Education education={resume.education} languages={resume.languages} />
      <Contact />
    </div>
  );
}
