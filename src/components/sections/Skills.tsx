import { useTranslations } from 'next-intl';

import { Section } from '@/components/site/Section';
import type { SkillGroup } from '@/content/resume';

export function Skills({ groups }: { groups: SkillGroup[] }) {
  const t = useTranslations('Sections');

  return (
    <Section id="skills" title={t('skills')}>
      <div className="grid gap-8 sm:grid-cols-2">
        {groups.map(({ title, items }) => (
          <div key={title}>
            <h3 className="font-semibold text-zinc-950 dark:text-white">
              {title}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
