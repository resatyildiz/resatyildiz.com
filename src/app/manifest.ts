import type { MetadataRoute } from 'next';

import { profile } from '@/content/resume';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} · ${profile.jobTitle}`,
    short_name: profile.name,
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#1d4ed8',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
