import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-5 py-24 sm:px-6 sm:py-32">
      <p className="text-sm font-semibold text-blue-700 tabular-nums dark:text-blue-400">
        404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        {t('title')}
      </h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-300">
        {t('description')}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-full bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {t('backHome')}
      </Link>
    </div>
  );
}
