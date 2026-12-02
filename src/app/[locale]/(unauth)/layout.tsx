import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import LocaleSwitcher from '@/components/widget/LocaleSwitcher';
import { Link } from '@/i18n/navigation';
import { BaseTemplate } from '@/templates/BaseTemplate';

export default function Layout({ children }: { children: ReactNode }) {
  const t = useTranslations('RootLayout');

  return (
    <BaseTemplate
      leftNav={
        <li>
          <Link href="/" className="text-gray-700 hover:text-gray-900">
            {t('home_link')}
          </Link>
        </li>
      }
      rightNav={
        <li>
          <LocaleSwitcher />
        </li>
      }
    >
      <div className="py-5 text-xl [&_p]:my-6">{children}</div>
    </BaseTemplate>
  );
}
