import { describe, expect, it } from 'vitest';
import { projects } from '~/data/projects';
import { formatDate, formatMonth } from '~/utils/format';
import { ALL, filterProjects, projectTechnologies } from '~/utils/projects';
import { toggleTheme } from '~/utils/theme';
import { absoluteUrl, assetPath, lastSegment, safeExternalUrl } from '~/utils/url';

describe('safeExternalUrl', () => {
  it('accepts HTTPS URLs', () => {
    expect(safeExternalUrl('https://github.com/a')).toBe('https://github.com/a');
  });

  it.each([
    'javascript:alert(1)',
    'http://github.com',
    '//github.com',
    'https://user:pw@github.com',
    'not a url',
    null,
    42,
  ])('rejects %s', (value) => {
    expect(safeExternalUrl(value)).toBeNull();
  });

  it('can require an exact host', () => {
    expect(safeExternalUrl('https://github.com.evil.test/a', 'github.com')).toBeNull();
    expect(safeExternalUrl('https://github.com/a', 'github.com')).not.toBeNull();
  });
});

describe('paths', () => {
  it('adds the base path once', () => {
    expect(assetPath('/images/og.png')).toBe('/prince-developer-portfolio/images/og.png');
    expect(absoluteUrl('')).toBe('https://patelprince6375.github.io/prince-developer-portfolio/');
  });

  it('reads the slug with or without a trailing slash', () => {
    expect(lastSegment('/projects/a/')).toBe('a');
    expect(lastSegment('/projects/a')).toBe('a');
  });
});

describe('formatDate', () => {
  it('formats ISO dates and tolerates bad ones', () => {
    expect(formatDate('2026-03-05T23:30:00Z')).toBe('5 Mar 2026');
    expect(formatDate('')).toBe('Unknown date');
    expect(formatMonth('2024-07')).toBe('Jul 2024');
  });
});

describe('project filtering', () => {
  it('lists each technology once, after All', () => {
    const options = projectTechnologies(projects);
    expect(options[0]).toBe(ALL);
    expect(new Set(options).size).toBe(options.length);
  });

  it('returns only matching projects, and everything for All', () => {
    expect(filterProjects(projects, 'React').map((project) => project.slug)).toEqual([
      'job-portal-platform',
    ]);
    expect(filterProjects(projects, ALL)).toHaveLength(projects.length);
  });
});

describe('toggleTheme', () => {
  it('switches and remembers the theme', () => {
    document.documentElement.dataset.theme = 'light';
    expect(toggleTheme()).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(toggleTheme()).toBe('light');
  });
});
