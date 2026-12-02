import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';
import { hasLocale } from 'next-intl';

import { getResume, profile } from '@/content/resume';
import { routing } from '@/i18n/routing';

export const alt = `${profile.name} · ${profile.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const stack = ['React', 'Next.js', 'TypeScript'];

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resume = getResume(
    hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
  );
  const photo = await readFile(
    join(process.cwd(), 'public/images/resat-yildiz.jpg'),
  );

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 96px',
        background: '#09090b',
        color: '#fafafa',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 680 }}>
        <div style={{ fontSize: 26, color: '#a1a1aa' }}>
          {new URL(profile.url).host}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 84,
            letterSpacing: -3,
            lineHeight: 1,
          }}
        >
          {profile.name}
        </div>
        <div style={{ marginTop: 24, fontSize: 38, color: '#60a5fa' }}>
          {profile.jobTitle}
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 44 }}>
          {stack.map((item) => (
            <div
              key={item}
              style={{
                padding: '10px 22px',
                fontSize: 24,
                color: '#d4d4d8',
                border: '2px solid #27272a',
                borderRadius: 999,
              }}
            >
              {item}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, fontSize: 24, color: '#71717a' }}>
          {resume.location}
        </div>
      </div>
      <img
        src={`data:image/jpeg;base64,${photo.toString('base64')}`}
        alt=""
        width={300}
        height={300}
        style={{ borderRadius: 999, border: '8px solid #18181b' }}
      />
    </div>,
    size,
  );
}
