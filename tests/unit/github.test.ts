import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CACHE_TTL_MS,
  fetchRepositories,
  parseRepositories,
  sortByFeatured,
} from '~/services/github';

const repo = (name: string, extra: object = {}) => ({
  name,
  description: 'Text',
  language: 'PHP',
  stargazers_count: 2,
  html_url: `https://github.com/someone/${name}`,
  pushed_at: '2026-01-02T00:00:00Z',
  fork: false,
  private: false,
  ...extra,
});

const fetchMock = vi.fn<typeof fetch>();
const respond = (body: unknown, init?: ResponseInit) =>
  fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(body), init));

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
  vi.useRealTimers();
});

describe('parseRepositories', () => {
  it('drops forks, private entries, unsafe links and malformed items', () => {
    const result = parseRepositories([
      repo('good'),
      repo('fork', { fork: true }),
      repo('private', { private: true }),
      repo('evil', { html_url: 'https://evil.test/x' }),
      repo('script', { html_url: 'javascript:alert(1)' }),
      null,
      'text',
    ]);
    expect(result.map((item) => item.name)).toEqual(['good']);
  });

  it('accepts missing optional fields', () => {
    const [item] = parseRepositories([repo('a', { description: null, language: null })]);
    expect(item).toMatchObject({ description: null, language: null });
  });

  it('rejects a body that is not a list', () => {
    expect(() => parseRepositories({ message: 'Not Found' })).toThrow(TypeError);
  });
});

describe('sortByFeatured', () => {
  it('puts featured names first and keeps the other order', () => {
    const list = parseRepositories([repo('a'), repo('b'), repo('c')]);
    expect(sortByFeatured(list, ['c', 'missing']).map((item) => item.name)).toEqual([
      'c',
      'a',
      'b',
    ]);
  });
});

describe('fetchRepositories', () => {
  it('sends no credentials and no token', async () => {
    respond([repo('a')]);
    await fetchRepositories('someone');
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toContain('https://api.github.com/users/someone/repos');
    expect(init?.credentials).toBe('omit');
    expect(Object.keys(init?.headers ?? {})).toEqual(['Accept']);
  });

  it('serves a second call from the cache', async () => {
    respond([repo('a')]);
    await fetchRepositories('someone');
    const second = await fetchRepositories('someone');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(second).toMatchObject({ status: 'ok', stale: false });
  });

  it('refreshes an expired cache', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    respond([repo('old')]);
    await fetchRepositories('someone');
    vi.setSystemTime(Date.now() + CACHE_TTL_MS + 1);
    respond([repo('new')]);
    expect(await fetchRepositories('someone')).toMatchObject({ repositories: [{ name: 'new' }] });
  });

  it('falls back to expired data when GitHub fails', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    respond([repo('old')]);
    await fetchRepositories('someone');
    vi.setSystemTime(Date.now() + CACHE_TTL_MS + 1);
    fetchMock.mockRejectedValueOnce(new TypeError('offline'));
    expect(await fetchRepositories('someone')).toMatchObject({
      status: 'ok',
      stale: true,
      repositories: [{ name: 'old' }],
    });
  });

  it('reports the rate limit and its reset time', async () => {
    respond(
      {},
      { status: 403, headers: { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': '1800000000' } },
    );
    expect(await fetchRepositories('someone')).toEqual({
      status: 'rate-limited',
      retryAt: 1800000000000,
    });
  });

  it.each([
    ['a server error', () => respond({}, { status: 500 })],
    ['a 403 that is not a rate limit', () => respond({}, { status: 403 })],
    ['an unexpected body', () => respond({ message: 'hello' })],
    ['a network failure', () => fetchMock.mockRejectedValueOnce(new TypeError('offline'))],
  ])('reports %s as an error', async (_name, arrange) => {
    arrange();
    expect(await fetchRepositories('someone')).toEqual({ status: 'error' });
  });

  it('returns an empty list as a success', async () => {
    respond([]);
    expect(await fetchRepositories('someone')).toMatchObject({ status: 'ok', repositories: [] });
  });

  it('ignores a corrupted cache', async () => {
    localStorage.setItem('github-repositories:v1', '{broken');
    respond([repo('a')]);
    expect(await fetchRepositories('someone')).toMatchObject({ status: 'ok' });
  });
});
