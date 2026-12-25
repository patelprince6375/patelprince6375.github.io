import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ArchitectureDiagram } from '~/components/common/ArchitectureDiagram';
import { DownloadCvLink } from '~/components/common/DownloadCvLink';
import { ExternalLink } from '~/components/common/ExternalLink';
import { ThemeToggle } from '~/components/common/ThemeToggle';
import { Footer } from '~/components/layout/Footer';
import { ContactSection } from '~/components/sections/ContactSection';
import { GitHubSection } from '~/components/sections/GitHubSection';
import { Projects } from '~/components/sections/Projects';
import { heroDiagram } from '~/data/hero-diagram';

const show = (ui: ReactNode) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe('Projects', () => {
  it('filters by technology and announces the count', async () => {
    show(<Projects />);
    expect(screen.getAllByRole('article')).toHaveLength(5);

    const react = screen.getByRole('button', { name: 'React' });
    await userEvent.click(react);

    expect(react).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1 of 5 projects');
    expect(screen.getByRole('article')).toHaveTextContent('Job Portal Platform');
  });

  it('shows the status of every project and links to its page', () => {
    show(<Projects />);
    expect(screen.getAllByText('Completed')).toHaveLength(1);
    expect(screen.getAllByText('Planned')).toHaveLength(4);
    for (const card of screen.getAllByRole('article')) {
      expect(within(card).getByRole('link')).toHaveAttribute(
        'href',
        expect.stringMatching(/^\/projects\/.+\/$/),
      );
    }
  });
});

describe('GitHubSection', () => {
  const fetchMock = vi.fn<typeof fetch>();
  const respond = (body: unknown, init?: ResponseInit) =>
    fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(body), init));
  const sample = {
    name: 'demo-repo',
    description: null,
    language: 'PHP',
    stargazers_count: 1,
    html_url: 'https://github.com/patelprince6375/demo-repo',
    pushed_at: '2026-01-02T00:00:00Z',
  };

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  it('shows a loading state, then the repositories', async () => {
    respond([sample]);
    show(<GitHubSection />);
    expect(screen.getByText(/Loading public repositories/)).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: /demo-repo/ })).toHaveAttribute(
      'href',
      sample.html_url,
    );
    expect(screen.getByText('No description provided.')).toBeInTheDocument();
    expect(screen.getByText('Updated 2 Jan 2026')).toBeInTheDocument();
  });

  it('shows fallback projects for an empty profile', async () => {
    respond([]);
    show(<GitHubSection />);
    expect(await screen.findByText(/no public repositories/)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('explains a rate limit', async () => {
    respond({}, { status: 429 });
    show(<GitHubSection />);
    expect(await screen.findByText(/limit has been reached/)).toBeInTheDocument();
  });

  it('recovers when the visitor tries again', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('offline'));
    show(<GitHubSection />);
    const retry = await screen.findByRole('button', { name: 'Try again' });
    respond([sample]);
    await userEvent.click(retry);
    expect(await screen.findByRole('link', { name: /demo-repo/ })).toBeInTheDocument();
  });
});

describe('links', () => {
  it('leaves the CV button out until a file exists', () => {
    const { container, rerender } = render(<DownloadCvLink file={null} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<DownloadCvLink file="documents/cv.pdf" />);
    const link = screen.getByRole('link', { name: 'Download CV' });
    expect(link).toHaveAttribute('href', '/documents/cv.pdf');
    expect(link).toHaveAttribute('download');
  });

  it('secures external links and refuses unsafe ones', () => {
    render(
      <>
        <ExternalLink href="https://github.com/x">Safe</ExternalLink>
        <ExternalLink href="javascript:alert(1)">Unsafe</ExternalLink>
      </>,
    );
    expect(screen.getByRole('link', { name: /Safe/ })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
    expect(screen.getByText('Unsafe').closest('a')).toBeNull();
  });

  it('offers direct contact links and no form', () => {
    const { container } = show(<ContactSection />);
    expect(screen.getByRole('link', { name: 'princework724@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:princework724@gmail.com',
    );
    expect(screen.getByRole('link', { name: /linkedin\.com/ })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/erpatelprince6375',
    );
    expect(container.querySelector('form')).toBeNull();
  });
});

describe('shared components', () => {
  it('announces the new theme', async () => {
    document.documentElement.dataset.theme = 'light';
    render(<ThemeToggle />);
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('status')).toHaveTextContent('Dark theme on');
  });

  it('describes diagrams in text', () => {
    render(<ArchitectureDiagram diagram={heroDiagram} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(
      `${heroDiagram.title} ${heroDiagram.description}`,
    );
  });

  it('shows the current year', () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument();
  });
});
