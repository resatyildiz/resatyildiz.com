import type { MetadataRoute } from 'next';

import { homeAlternates } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const { 'x-default': defaultPath, ...languages } = homeAlternates();

  return [
    {
      url: absoluteUrl(defaultPath),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languages).map(([locale, path]) => [
            locale,
            absoluteUrl(path),
          ]),
        ),
      },
    },
  ];
}
