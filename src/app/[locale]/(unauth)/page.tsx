import type { Metadata } from 'next';
import { type Locale, useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import {
  GitHubIcon,
  LinkedInIcon,
  MediumIcon,
  XIcon,
} from '@/components/icons/BrandIcons';
import LinkBox from '@/components/ui/LinkBox';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: 'Index',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default function Page() {
  const t = useTranslations('About');
  const rootT = useTranslations('RootLayout');

  return (
    <>
      <h3 className="mt-5 text-2xl font-bold">{t('meta_title')}</h3>
      <p className="text-base">{t('about_paragraph')}</p>
      <hr className="my-5" />
      <h5 className="mb-4 text-sm font-semibold">{rootT('some_links')}</h5>
      <div className="grid grid-cols-12 gap-4">
        <LinkBox
          title="Github"
          href="https://github.com/resatyildiz"
          icon={<GitHubIcon />}
          className="col-span-8"
        />
        <LinkBox className="col-span-4" bgImage />
        <LinkBox className="col-span-5" bgImage />
        <LinkBox
          title="LinkedIn"
          href="https://www.linkedin.com/in/resatyildiz/"
          icon={<LinkedInIcon />}
          className="col-span-7"
        />
        <LinkBox
          title="Medium"
          href="https://medium.com/@resatyildiz"
          icon={<MediumIcon />}
          className="col-span-6"
        />
        <LinkBox className="col-span-6" bgImage />
        <LinkBox className="col-span-3" bgImage />
        <LinkBox
          title="X"
          href="https://x.com/resat_dev"
          icon={<XIcon />}
          className="col-span-9"
        />
      </div>
    </>
  );
}
