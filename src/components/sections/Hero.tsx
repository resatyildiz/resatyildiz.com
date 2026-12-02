import { ArrowDownToLine, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { SocialLinks } from '@/components/site/SocialLinks';
import { profile, type Resume } from '@/content/resume';

type HeroProps = Pick<Resume, 'headline' | 'location' | 'summary'>;

export function Hero({ headline, location, summary }: HeroProps) {
  const t = useTranslations('Hero');

  return (
    <section aria-labelledby="hero-heading" className="pt-10 pb-14 sm:pt-20">
      <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <div>
          <p className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            <MapPin className="size-4" aria-hidden />
            {location}
          </p>
          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-semibold tracking-tight text-balance text-zinc-950 sm:text-5xl dark:text-white"
          >
            {profile.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-pretty text-blue-700 dark:text-blue-400">
            {headline}
          </p>
        </div>
        <Image
          src={profile.photo}
          alt={profile.name}
          width={160}
          height={160}
          preload
          className="size-24 shrink-0 rounded-full object-cover shadow-lg ring-4 shadow-zinc-950/10 ring-white sm:size-36 dark:ring-zinc-900"
        />
      </div>

      <p className="mt-8 max-w-2xl text-base leading-relaxed text-pretty text-zinc-600 sm:text-lg dark:text-zinc-300">
        {summary}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:flex">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-4 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-zinc-700 sm:px-6 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {t('contact')}
        </a>
        <a
          href={profile.cv}
          download
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-zinc-300 px-4 text-sm font-medium whitespace-nowrap text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 sm:px-6 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-900"
        >
          <ArrowDownToLine className="size-4" aria-hidden />
          {t('downloadCv')}
        </a>
      </div>

      <SocialLinks label={t('socials')} className="mt-6" />
    </section>
  );
}
