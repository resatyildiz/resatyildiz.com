import {
  Building2,
  CarFront,
  type LucideIcon,
  Plane,
  ShoppingBag,
} from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Section } from '@/components/site/Section';
import type { Domain, DomainKind } from '@/content/resume';

const icons: Record<DomainKind, LucideIcon> = {
  travel: Plane,
  automotive: CarFront,
  commerce: ShoppingBag,
  corporate: Building2,
};

export function Domains({ domains }: { domains: Domain[] }) {
  const t = useTranslations('Sections');

  return (
    <Section id="domains" title={t('domains')}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {domains.map(({ kind, title, description }) => {
          const Icon = icons[kind];

          return (
            <li
              key={kind}
              className="flex gap-4 rounded-2xl border border-zinc-200 p-5 transition-colors hover:border-zinc-300 sm:flex-col sm:gap-0 dark:border-zinc-800 dark:hover:border-zinc-700"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                <Icon className="size-5" aria-hidden />
              </span>
              <div className="sm:mt-4">
                <h3 className="font-semibold text-zinc-950 dark:text-white">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
