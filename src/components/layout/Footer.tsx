import { useSyncExternalStore } from 'react';
import { ExternalLink } from '~/components/common/ExternalLink';
import { profile } from '~/data/profile';

const subscribe = () => () => undefined;

export function Footer() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => __BUILD_YEAR__,
  );
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="text-muted">{profile.title}</p>
          <p className="mt-3 text-sm text-muted">
            © {year} {profile.shortName}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <ExternalLink href={profile.githubUrl} className="link">
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={profile.linkedinUrl} className="link">
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className="link">
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
