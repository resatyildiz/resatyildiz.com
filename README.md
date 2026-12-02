# resatyildiz.com

Personal site and online CV of Reşat Yıldız, Senior Frontend Developer.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and next-intl, available in English and Turkish.

## Getting started

Requires Node.js 20.9+ and pnpm 10.

```bash
pnpm install
pnpm dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command            | Description                                 |
| ------------------ | ------------------------------------------- |
| `pnpm dev`         | Start the development server                |
| `pnpm build`       | Create a production build                   |
| `pnpm start`       | Serve the production build                  |
| `pnpm typegen`     | Generate route and root param types         |
| `pnpm lint`        | Lint with ESLint                            |
| `pnpm format`      | Format with Prettier                        |
| `pnpm check-types` | Generate route types and run the type check |
| `pnpm test`        | Run unit tests with Vitest                  |
| `pnpm test:e2e`    | Run end-to-end tests with Playwright        |

## Editing content

- **Resume data** lives in [`src/content/resume.ts`](src/content/resume.ts), typed and kept per locale. A unit test makes sure every translation stays in sync with the English version.
- **Interface copy** lives in [`src/locales`](src/locales).
- **CV download** is served from [`public/resat-yildiz-cv.pdf`](public/resat-yildiz-cv.pdf).

## Project structure

```
src/
├── app/            Routes, metadata, sitemap, Open Graph image and icons
├── components/     Page sections and site chrome
├── content/        Typed resume content
├── i18n/           Routing, navigation and request config for next-intl
├── lib/            SEO and URL helpers
├── locales/        Interface translations
└── proxy.ts        Locale detection and redirects
```

## Deployment

Set `NEXT_PUBLIC_APP_URL` to the production origin so canonical URLs, the sitemap and social cards resolve correctly. On Vercel the production domain is picked up automatically when the variable is missing.

## License

[MIT](LICENSE). Originally bootstrapped from [ixartz/Next-js-Boilerplate](https://github.com/ixartz/Next-js-Boilerplate).
