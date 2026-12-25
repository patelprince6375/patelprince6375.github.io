import { Mail } from 'lucide-react';
import { Link } from 'react-router';
import { ArchitectureDiagram } from '~/components/common/ArchitectureDiagram';
import { DownloadCvLink } from '~/components/common/DownloadCvLink';
import { ExternalLink } from '~/components/common/ExternalLink';
import { heroDiagram } from '~/data/hero-diagram';
import { profile } from '~/data/profile';

const titleBlock = [
  { term: 'Core stack', value: 'PHP, Laravel, MySQL, REST APIs' },
  { term: 'Also works with', value: 'React, Docker, Azure, CI/CD' },
  { term: 'Experience', value: profile.experience },
  { term: 'Location', value: profile.location },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="container-page py-14 sm:py-20 lg:py-24">
      <div className="grid items-center gap-12 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-16">
        <div>
          <h1 id="hero-heading" className="text-display">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl font-medium sm:text-2xl">{profile.title}</p>
          <p className="mt-1 text-muted">{profile.focus.join(', ')}</p>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.introduction}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/#projects" className="btn btn-primary">
              Explore Projects
            </Link>
            <ExternalLink href={profile.githubUrl} className="btn">
              View GitHub
            </ExternalLink>
            <a href={`mailto:${profile.email}`} className="btn">
              <Mail className="size-4" aria-hidden />
              Contact Me
            </a>
            <DownloadCvLink />
          </div>
        </div>

        <div className="card min-w-0 overflow-hidden shadow-card">
          <ArchitectureDiagram diagram={heroDiagram} bare />
          <dl className="grid border-t border-line-strong sm:grid-cols-2">
            {titleBlock.map(({ term, value }) => (
              <div
                key={term}
                className="border-line px-4 py-3 not-first:border-t sm:nth-2:border-t-0 sm:even:border-l"
              >
                <dt className="text-xs text-muted">{term}</dt>
                <dd className="text-[0.9375rem] font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
