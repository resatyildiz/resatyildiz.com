import type { ComponentProps } from 'react';

export function ExternalLink(props: Omit<ComponentProps<'a'>, 'target'>) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
