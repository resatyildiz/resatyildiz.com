import { Mail } from 'lucide-react';

import {
  GitHubIcon,
  LinkedInIcon,
  MediumIcon,
} from '@/components/icons/BrandIcons';
import { profile } from '@/content/resume';
import { cn } from '@/lib/utils';

import { ExternalLink } from './ExternalLink';

const links = [
  { label: 'GitHub', href: profile.socials.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: profile.socials.linkedin, Icon: LinkedInIcon },
  { label: 'Medium', href: profile.socials.medium, Icon: MediumIcon },
];

type SocialLinksProps = {
  label: string;
  withEmail?: boolean;
  className?: string;
};

const itemClassName =
  'inline-flex size-11 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50';

export function SocialLinks({ label, withEmail, className }: SocialLinksProps) {
  return (
    <ul aria-label={label} className={cn('-ml-3 flex items-center', className)}>
      {links.map(({ label: name, href, Icon }) => (
        <li key={name}>
          <ExternalLink
            href={href}
            rel="me noopener noreferrer"
            aria-label={name}
            className={itemClassName}
          >
            <Icon className="size-5" />
          </ExternalLink>
        </li>
      ))}
      {withEmail && (
        <li>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className={itemClassName}
          >
            <Mail className="size-5" aria-hidden />
          </a>
        </li>
      )}
    </ul>
  );
}
