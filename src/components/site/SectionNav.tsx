'use client';

import { useEffect, useState } from 'react';

import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

type SectionNavProps = {
  label: string;
  items: { id: string; label: string }[];
};

export function SectionNav({ label, items }: SectionNavProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    if (!isHome) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    items.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, [isHome, items]);

  return (
    <nav aria-label={label} className="hidden md:block">
      <ul className="flex items-center gap-1 text-sm">
        {items.map(({ id, label: itemLabel }) => {
          const isActive = isHome && activeId === id;
          const className = cn(
            'rounded-full px-3 py-2 transition-colors',
            isActive
              ? 'text-zinc-950 dark:text-white'
              : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white',
          );

          return (
            <li key={id}>
              {isHome ? (
                <a
                  href={`#${id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={className}
                >
                  {itemLabel}
                </a>
              ) : (
                <Link href={`/#${id}`} className={className}>
                  {itemLabel}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
