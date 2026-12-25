import { Link, useLocation, type Location } from 'react-router';
import { ArchitectureDiagram } from '~/components/common/ArchitectureDiagram';
import { ArticleLayout, ArticleSection, BulletList } from '~/components/common/ArticleLayout';
import { NotFound } from '~/components/common/NotFound';
import { caseStudies } from '~/data/case-studies';
import { profile } from '~/data/profile';
import { pageMeta, personSchema } from '~/utils/meta';
import { lastSegment } from '~/utils/url';

const findStudy = ({ pathname }: Location) =>
  caseStudies.find((study) => study.slug === lastSegment(pathname));

export function meta({ location }: { location: Location }) {
  const study = findStudy(location);
  if (!study) return [{ title: `Page not found | ${profile.shortName}` }];
  return pageMeta({
    title: `${study.title} | ${profile.shortName}`,
    description: study.summary,
    path: `case-studies/${study.slug}/`,
    type: 'article',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: study.title,
      description: study.summary,
      keywords: study.topics,
      author: personSchema(),
    },
  });
}

function Paragraphs({ items }: { items: string[] }) {
  return items.map((item) => (
    <p key={item} className="max-w-3xl">
      {item}
    </p>
  ));
}

export default function CaseStudyPage() {
  const study = findStudy(useLocation());
  if (!study) return <NotFound />;
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <ArticleLayout
      back={{ to: '/#case-studies', label: 'All case studies' }}
      title={study.title}
      summary={study.summary}
      aside={<p className="text-muted">Topics: {study.topics.join(', ')}</p>}
    >
      <ArticleSection title="Problem">
        <Paragraphs items={study.problem} />
      </ArticleSection>
      <ArticleSection title="Engineering requirements">
        <BulletList items={study.requirements} />
      </ArticleSection>
      <ArticleSection title="Proposed architecture">
        <Paragraphs items={study.architecture} />
        <div className="pt-4">
          <ArchitectureDiagram diagram={study.diagram} />
        </div>
      </ArticleSection>
      <ArticleSection title="Technical decisions">
        <dl className="grid gap-x-12 md:grid-cols-2">
          {study.decisions.map(({ choice, reason }) => (
            <div key={choice} className="border-t border-line py-4">
              <dt className="font-semibold">{choice}</dt>
              <dd className="text-muted">{reason}</dd>
            </div>
          ))}
        </dl>
        <figure className="card overflow-hidden">
          <pre
            tabIndex={0}
            role="region"
            aria-label={`Code example, ${study.example.language}`}
            className="overflow-x-auto p-5 font-mono text-sm leading-relaxed"
          >
            <code>{study.example.code}</code>
          </pre>
          <figcaption className="border-t border-line px-5 py-3 text-base text-muted">
            {study.example.caption}
          </figcaption>
        </figure>
      </ArticleSection>
      <ArticleSection title="Security considerations">
        <BulletList items={study.security} />
      </ArticleSection>
      <ArticleSection title="Testing strategy">
        <BulletList items={study.testing} />
      </ArticleSection>
      <ArticleSection title="Trade-offs">
        <BulletList items={study.tradeoffs} />
      </ArticleSection>
      {next && (
        <p className="border-t border-line pt-8 text-lg">
          Next case study:{' '}
          <Link to={`/case-studies/${next.slug}/`} className="link">
            {next.title}
          </Link>
        </p>
      )}
    </ArticleLayout>
  );
}
