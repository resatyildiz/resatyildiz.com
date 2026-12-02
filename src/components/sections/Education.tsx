import { useTranslations } from 'next-intl';

import { Section } from '@/components/site/Section';
import type { Resume } from '@/content/resume';

type EducationProps = Pick<Resume, 'education' | 'languages'>;

export function Education({ education, languages }: EducationProps) {
  const t = useTranslations('Sections');

  return (
    <Section id="education" title={t('education')}>
      <div className="grid gap-10 sm:grid-cols-[3fr_2fr]">
        <ul className="space-y-6">
          {education.map(({ degree, school, period }) => (
            <li key={degree}>
              <h3 className="font-semibold text-zinc-950 dark:text-white">
                {degree}
              </h3>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {school} · {period}
              </p>
            </li>
          ))}
        </ul>
        <div>
          <h3 className="text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase dark:text-zinc-400">
            {t('languages')}
          </h3>
          <dl className="mt-4 space-y-3">
            {languages.map(({ name, level }) => (
              <div key={name}>
                <dt className="font-semibold text-zinc-950 dark:text-white">
                  {name}
                </dt>
                <dd className="text-sm text-zinc-500 dark:text-zinc-400">
                  {level}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
