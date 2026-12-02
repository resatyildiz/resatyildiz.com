'use client';

import { type Locale, useLocale } from 'next-intl';

import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

const languageNames: Record<Locale, string> = {
  en: 'English',
  tr: 'Türkçe',
};

export function LocaleSwitcher({ label }: { label: string }) {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <ul
      aria-label={label}
      className="flex items-center rounded-full border border-zinc-200 p-0.5 dark:border-zinc-800"
    >
      {routing.locales.map((item) => {
        const isCurrent = item === locale;

        return (
          <li key={item}>
            <Link
              href={pathname}
              locale={item}
              prefetch={false}
              hrefLang={item}
              lang={item}
              aria-current={isCurrent ? 'true' : undefined}
              className={cn(
                'inline-flex h-8 min-w-10 items-center justify-center rounded-full px-2.5 text-xs font-semibold transition-colors',
                isCurrent
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                  : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white',
              )}
            >
              <span aria-hidden>{item.toUpperCase()}</span>
              <span className="sr-only">{languageNames[item]}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
