import type { ReactNode } from 'react';
import { ExternalLink } from '~/components/common/ExternalLink';
import { Section } from '~/components/common/Section';
import { GitHubRepositoryCard } from '~/components/projects/GitHubRepositoryCard';
import { ProjectCard } from '~/components/projects/ProjectCard';
import { featuredRepositories } from '~/data/featured-repos';
import { profile } from '~/data/profile';
import { projects } from '~/data/projects';
import { useRepositories } from '~/hooks/useRepositories';
import { sortByFeatured } from '~/services/github';

const timeFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
const cardGrid = 'grid gap-5 md:grid-cols-2 xl:grid-cols-3';

function Fallback({ children, onRetry }: { children: ReactNode; onRetry?: () => void }) {
  return (
    <>
      <div role="status" className="card p-6">
        <p>{children}</p>
        <p className="mt-2 text-muted">The demonstration projects below do not depend on GitHub.</p>
        {onRetry && (
          <button type="button" onClick={onRetry} className="btn mt-4">
            Try again
          </button>
        )}
      </div>
      <ul className={`${cardGrid} mt-5`}>
        {projects.slice(0, 3).map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Repositories() {
  const { state, retry } = useRepositories(profile.githubUsername);

  switch (state.status) {
    case 'loading':
      return (
        <div role="status">
          <p className="text-muted">Loading public repositories from GitHub</p>
          <div className={`${cardGrid} mt-4`} aria-hidden>
            {[0, 1, 2].map((item) => (
              <div key={item} className="card h-40" />
            ))}
          </div>
        </div>
      );
    case 'rate-limited':
      return (
        <Fallback onRetry={retry}>
          GitHub limits anonymous requests, and that limit has been reached for your network.
          {state.retryAt && ` It resets at ${timeFormat.format(state.retryAt)}.`}
        </Fallback>
      );
    case 'error':
      return <Fallback onRetry={retry}>GitHub could not be reached.</Fallback>;
    case 'ok': {
      if (state.repositories.length === 0) {
        return <Fallback>There are no public repositories to show yet.</Fallback>;
      }
      return (
        <>
          {state.stale && (
            <p role="status" className="mb-4 text-muted">
              GitHub is unavailable, so this is a saved copy from{' '}
              {new Date(state.fetchedAt).toLocaleString('en-GB')}.
            </p>
          )}
          <ul className={cardGrid}>
            {sortByFeatured(state.repositories, featuredRepositories).map((repository) => (
              <li key={repository.name}>
                <GitHubRepositoryCard
                  repository={repository}
                  featured={featuredRepositories.includes(repository.name)}
                />
              </li>
            ))}
          </ul>
        </>
      );
    }
  }
}

export function GitHubSection() {
  return (
    <Section
      id="github"
      title="Public repositories"
      intro="Loaded live from the public GitHub API. Forks are left out."
      tinted
    >
      <Repositories />
      <p className="mt-8">
        <ExternalLink href={profile.githubUrl} className="link">
          View the full GitHub profile
        </ExternalLink>
      </p>
    </Section>
  );
}
