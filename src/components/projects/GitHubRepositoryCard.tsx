import { Star } from 'lucide-react';
import { ExternalLink } from '~/components/common/ExternalLink';
import type { Repository } from '~/services/github';
import { formatDate } from '~/utils/format';

interface Props {
  repository: Repository;
  featured: boolean;
}

export function GitHubRepositoryCard({ repository, featured }: Props) {
  return (
    <article className="card card-link flex h-full flex-col p-5">
      <h3 className="font-mono text-base break-words">
        <ExternalLink href={repository.url} className="card-link-target hover:text-accent">
          {repository.name}
        </ExternalLink>
      </h3>
      {featured && <p className="mt-1 text-sm text-accent">Featured</p>}
      <p className="mt-2 text-muted">{repository.description ?? 'No description provided.'}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5 text-sm text-muted">
        {repository.language && <span>{repository.language}</span>}
        <span className="inline-flex items-center gap-1.5">
          <Star className="size-3.5" aria-hidden />
          {repository.stars}
          <span className="sr-only">{repository.stars === 1 ? 'star' : 'stars'}</span>
        </span>
        <span>Updated {formatDate(repository.updatedAt)}</span>
      </div>
    </article>
  );
}
