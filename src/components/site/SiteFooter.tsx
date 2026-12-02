import { profile } from '@/content/resume';

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <p className="mx-auto max-w-3xl px-5 py-8 text-sm text-zinc-500 sm:px-6 dark:text-zinc-400">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
