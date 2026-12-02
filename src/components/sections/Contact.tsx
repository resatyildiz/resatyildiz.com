import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Section } from '@/components/site/Section';
import { SocialLinks } from '@/components/site/SocialLinks';
import { profile } from '@/content/resume';

export function Contact() {
  const t = useTranslations('Contact');
  const sections = useTranslations('Sections');
  const hero = useTranslations('Hero');

  return (
    <Section id="contact" title={sections('contact')}>
      <p className="max-w-xl text-2xl font-semibold tracking-tight text-balance text-zinc-950 sm:text-3xl dark:text-white">
        {t('title')}
      </p>
      <p className="mt-4 max-w-xl leading-relaxed text-pretty text-zinc-600 dark:text-zinc-300">
        {t('description')}
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="group mt-8 inline-flex items-center gap-2 text-lg font-medium break-all text-blue-700 underline decoration-blue-700/30 underline-offset-4 transition-colors hover:decoration-blue-700 sm:text-xl dark:text-blue-400 dark:decoration-blue-400/30 dark:hover:decoration-blue-400"
      >
        {profile.email}
        <ArrowUpRight
          className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </a>
      <SocialLinks label={hero('socials')} className="mt-6" />
    </Section>
  );
}
