import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import type { CaseStudy } from '~/types';

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="group relative h-full border-t border-line-strong pt-5 pb-8">
      <h3 className="flex items-start justify-between gap-4 text-xl">
        <Link
          to={`/case-studies/${study.slug}/`}
          className="card-link-target transition-colors group-hover:text-accent"
        >
          {study.title}
        </Link>
        <ArrowRight
          className="mt-1 size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
          aria-hidden
        />
      </h3>
      <p className="mt-2 text-muted">{study.summary}</p>
    </article>
  );
}
