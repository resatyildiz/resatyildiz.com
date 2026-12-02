'use client';

import { useLocale } from 'next-intl';

import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/DropdownMenu';

export default function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-lg border border-gray-100 px-4 py-1 text-sm transition-all hover:border-gray-200">
        {locale.toUpperCase()}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {routing.locales.map((item) => (
          <DropdownMenuItem
            key={item}
            onClick={() => {
              router.replace(pathname, { locale: item });
            }}
          >
            {item.toUpperCase()}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
