const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL ??
  (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000');

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();
