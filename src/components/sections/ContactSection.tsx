import { DownloadCvLink } from '~/components/common/DownloadCvLink';
import { ExternalLink } from '~/components/common/ExternalLink';
import { Section } from '~/components/common/Section';
import { profile } from '~/data/profile';

const withoutScheme = (url: string) => url.replace('https://', '');

export function ContactSection() {
  return (
    <Section
      id="contact"
      title="Contact"
      intro="For backend roles, freelance work or a technical conversation, email is the best way to reach me."
      split
    >
      <a
        href={`mailto:${profile.email}`}
        className="link text-xl font-semibold break-words sm:text-3xl"
      >
        {profile.email}
      </a>
      <dl className="mt-10 grid max-w-2xl sm:grid-cols-[7rem_1fr]">
        <dt className="text-muted sm:border-t sm:border-line sm:py-3">LinkedIn</dt>
        <dd className="border-line pb-4 break-words sm:border-t sm:py-3">
          <ExternalLink href={profile.linkedinUrl} className="link">
            {withoutScheme(profile.linkedinUrl)}
          </ExternalLink>
        </dd>
        <dt className="text-muted sm:border-t sm:border-line sm:py-3">GitHub</dt>
        <dd className="border-line pb-4 break-words sm:border-t sm:py-3">
          <ExternalLink href={profile.githubUrl} className="link">
            {withoutScheme(profile.githubUrl)}
          </ExternalLink>
        </dd>
        <dt className="text-muted sm:border-y sm:border-line sm:py-3">Location</dt>
        <dd className="border-line sm:border-y sm:py-3">{profile.location}</dd>
      </dl>
      <div className="mt-8">
        <DownloadCvLink />
      </div>
    </Section>
  );
}
