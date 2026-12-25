import { site } from '~/data/site';

/** Accepts only absolute HTTPS URLs, optionally limited to one host. */
export function safeExternalUrl(value: unknown, host?: string): string | null {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (host && url.hostname !== host) return null;
    return url.href;
  } catch {
    return null;
  }
}

/** Path of a file in `public/`, including the deployment base path. */
export const assetPath = (path: string) => `${site.basePath}${path.replace(/^\//, '')}`;

/** Full public URL of a route or file. */
export const absoluteUrl = (path: string) => `${site.origin}${assetPath(path)}`;

export const lastSegment = (pathname: string) => pathname.split('/').filter(Boolean).at(-1);
