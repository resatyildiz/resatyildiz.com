import { useFormatter, useTranslations } from 'next-intl';

import { ExternalLink } from '@/components/site/ExternalLink';
import { Section } from '@/components/site/Section';
import type { Role, YearMonth } from '@/content/resume';
import { cn } from '@/lib/utils';

const toDate = (value: YearMonth) => {
  const [year = 0, month = 1] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, 1));
};

function Period({ start, end }: Pick<Role, 'start' | 'end'>) {
  const t = useTranslations('Experience');
  const format = useFormatter();
  const formatMonth = (value: YearMonth) =>
    format.dateTime(toDate(value), { month: 'short', year: 'numeric' });

  return (
    <p className="shrink-0 text-sm text-zinc-500 tabular-nums dark:text-zinc-400">
      <time dateTime={start}>{formatMonth(start)}</time>
      {' – '}
      {end ? <time dateTime={end}>{formatMonth(end)}</time> : t('present')}
    </p>
  );
}

export function Experience({ roles }: { roles: Role[] }) {
  const t = useTranslations('Sections');

  return (
    <Section id="experience" title={t('experience')}>
      <ol>
        {roles.map((role) => (
          <li
            key={`${role.company}-${role.start}`}
            className={cn(
              'relative border-l border-zinc-200 pl-6 last:pb-0 dark:border-zinc-800',
              role.highlights.length > 0 ? 'pb-10' : 'pb-7',
            )}
          >
            <span
              aria-hidden
              className={cn(
                'absolute top-2 -left-[5px] size-2.5 rounded-full ring-4 ring-white dark:ring-zinc-950',
                role.end ? 'bg-zinc-300 dark:bg-zinc-600' : 'bg-blue-600',
              )}
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <h3 className="font-semibold text-zinc-950 dark:text-white">
                {role.title}
                <span className="font-normal text-zinc-500 dark:text-zinc-400">
                  {' · '}
                  {role.companyUrl ? (
                    <ExternalLink
                      href={role.companyUrl}
                      className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-500 dark:decoration-zinc-700 dark:hover:text-white"
                    >
                      {role.company}
                    </ExternalLink>
                  ) : (
                    role.company
                  )}
                  {role.location && `, ${role.location}`}
                </span>
              </h3>
              <Period start={role.start} end={role.end} />
            </div>
            {role.highlights.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-4 text-[0.9375rem] leading-relaxed text-zinc-600 marker:text-zinc-300 dark:text-zinc-300 dark:marker:text-zinc-600">
                {role.highlights.map((highlight) => (
                  <li key={highlight} className="pl-1">
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
