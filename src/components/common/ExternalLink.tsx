import type { ReactNode } from 'react';
import { safeExternalUrl } from '~/utils/url';

interface Props {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Opens a checked HTTPS link in a new tab. Renders plain text if the URL is not safe. */
export function ExternalLink({ href, className, children }: Props) {
  const url = safeExternalUrl(href);
  if (!url) return <span>{children}</span>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
