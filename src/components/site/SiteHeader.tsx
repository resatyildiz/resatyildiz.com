import { useTranslations } from 'next-intl';

import { profile } from '@/content/resume';
import { Link } from '@/i18n/navigation';

import { LocaleSwitcher } from './LocaleSwitcher';
import { SectionNav } from './SectionNav';
import { ThemeToggle } from './ThemeToggle';

export const sectionIds = [
  'domains',
  'experience',
  'skills',
  'education',
  'contact',
] as const;

export function SiteHeader() {
  const t = useTranslations('Header');
  const nav = useTranslations('Nav');

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur-md supports-backdrop-filter:bg-white/70 dark:border-zinc-800/70 dark:bg-zinc-950/80 dark:supports-backdrop-filter:bg-zinc-950/70">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-5 sm:px-6">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-white"
        >
          {profile.name}
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <SectionNav
            label={t('primaryNav')}
            items={sectionIds.map((id) => ({ id, label: nav(id) }))}
          />
          <LocaleSwitcher label={t('language')} />
          <ThemeToggle label={t('toggleTheme')} />
        </div>
      </div>
    </header>
  );
}
