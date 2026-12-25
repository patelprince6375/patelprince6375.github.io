import type { MetaDescriptor } from 'react-router';
import { profile } from '~/data/profile';
import { site } from '~/data/site';
import { absoluteUrl } from './url';

interface PageMeta {
  title: string;
  description: string;
  /** Route path without a leading slash. Pages end in '/'. */
  path: string;
  type?: 'website' | 'article' | 'profile';
  structuredData?: Record<string, unknown>;
}

export function pageMeta({
  title,
  description,
  path,
  type = 'website',
  structuredData,
}: PageMeta): MetaDescriptor[] {
  const url = absoluteUrl(path);
  const image = absoluteUrl('images/og.png');
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: profile.shortName },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: `${profile.name}, ${profile.title}` },
    { name: 'twitter:card', content: 'summary_large_image' },
    ...(site.canonicalConfirmed ? [{ tagName: 'link', rel: 'canonical', href: url } as const] : []),
    ...(structuredData ? [{ 'script:ld+json': structuredData } as MetaDescriptor] : []),
  ];
}

export function personSchema() {
  return {
    '@type': 'Person',
    name: profile.shortName,
    jobTitle: profile.title,
    description: site.description,
    url: absoluteUrl(''),
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressCountry: profile.countryCode },
    alumniOf: profile.education.map(({ institution }) => ({
      '@type': 'EducationalOrganization',
      name: institution,
    })),
    knowsAbout: [
      'PHP',
      'Laravel',
      'Node.js',
      'React',
      'MySQL',
      'REST APIs',
      'SaaS',
      'Database Design',
    ],
    sameAs: [profile.githubUrl, profile.linkedinUrl],
  };
}
