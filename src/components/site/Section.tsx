import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, children, className }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        'border-t border-zinc-200 py-14 sm:py-20 dark:border-zinc-800',
        className,
      )}
    >
      <h2
        id={headingId}
        className="text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase dark:text-blue-400"
      >
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}
