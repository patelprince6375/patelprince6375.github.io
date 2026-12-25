import { safeExternalUrl } from '~/utils/url';

export interface Repository {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  updatedAt: string;
}

export type RepositoryResult =
  | { status: 'ok'; repositories: Repository[]; fetchedAt: number; stale: boolean }
  | { status: 'rate-limited'; retryAt: number | null }
  | { status: 'error' };

const CACHE_KEY = 'github-repositories:v1';
export const CACHE_TTL_MS = 60 * 60 * 1000;
const TIMEOUT_MS = 8000;

interface CacheEntry {
  username: string;
  fetchedAt: number;
  repositories: Repository[];
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

/** Keeps public, original repositories and drops anything that is not shaped as expected. */
export function parseRepositories(payload: unknown): Repository[] {
  if (!Array.isArray(payload)) throw new TypeError('Expected a list of repositories');
  return payload.flatMap((item: unknown): Repository[] => {
    if (!isRecord(item) || item.fork === true || item.private === true) return [];
    const url = safeExternalUrl(item.html_url, 'github.com');
    if (!url || typeof item.name !== 'string') return [];
    return [
      {
        name: item.name,
        description: typeof item.description === 'string' ? item.description : null,
        language: typeof item.language === 'string' ? item.language : null,
        stars: typeof item.stargazers_count === 'number' ? item.stargazers_count : 0,
        url,
        updatedAt: typeof item.pushed_at === 'string' ? item.pushed_at : '',
      },
    ];
  });
}

/** Featured names first, in the given order. The rest keep the API's order. */
export function sortByFeatured(repositories: Repository[], featured: string[]): Repository[] {
  const rank = (repository: Repository) => {
    const index = featured.indexOf(repository.name);
    return index === -1 ? featured.length : index;
  };
  return repositories.toSorted((a, b) => rank(a) - rank(b));
}

function readCache(username: string): CacheEntry | null {
  try {
    const entry: unknown = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null');
    if (!isRecord(entry) || entry.username !== username) return null;
    if (typeof entry.fetchedAt !== 'number' || !Array.isArray(entry.repositories)) return null;
    const valid = entry.repositories.every(
      (item: unknown) =>
        isRecord(item) &&
        typeof item.name === 'string' &&
        safeExternalUrl(item.url, 'github.com') !== null,
    );
    return valid ? (entry as unknown as CacheEntry) : null;
  } catch {
    return null;
  }
}

function writeCache(entry: CacheEntry) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // Storage can be full or blocked. The page works without a cache.
  }
}

function rateLimitReset(response: Response): number | null {
  const reset = Number(response.headers.get('x-ratelimit-reset'));
  return Number.isFinite(reset) && reset > 0 ? reset * 1000 : null;
}

const isRateLimited = (response: Response) =>
  response.status === 429 ||
  (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0');

/**
 * Loads public repositories without a token. Uses a one-hour cache, and falls back to older
 * cached data when GitHub is unavailable or the rate limit is reached.
 */
export async function fetchRepositories(username: string): Promise<RepositoryResult> {
  const cached = readCache(username);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return { status: 'ok', ...pick(cached), stale: false };
  }

  let failure: RepositoryResult = { status: 'error' };
  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        credentials: 'omit',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    );
    if (response.ok) {
      const entry = {
        username,
        fetchedAt: Date.now(),
        repositories: parseRepositories(await response.json()),
      };
      writeCache(entry);
      return { status: 'ok', ...pick(entry), stale: false };
    }
    if (isRateLimited(response)) {
      failure = { status: 'rate-limited', retryAt: rateLimitReset(response) };
    }
  } catch {
    // Network failure, timeout or an unexpected body: handled as a failure below.
  }

  return cached ? { status: 'ok', ...pick(cached), stale: true } : failure;
}

const pick = ({ repositories, fetchedAt }: CacheEntry) => ({ repositories, fetchedAt });
