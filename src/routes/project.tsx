import { Link, useLocation, type Location } from 'react-router';
import { ArchitectureDiagram } from '~/components/common/ArchitectureDiagram';
import { ArticleLayout, ArticleSection } from '~/components/common/ArticleLayout';
import { ExternalLink } from '~/components/common/ExternalLink';
import { NotFound } from '~/components/common/NotFound';
import { StatusLabel } from '~/components/projects/StatusLabel';
import { SkillBadge } from '~/components/skills/SkillBadge';
import { caseStudies } from '~/data/case-studies';
import { profile } from '~/data/profile';
import { projects } from '~/data/projects';
import { pageMeta } from '~/utils/meta';
import { lastSegment } from '~/utils/url';

const findProject = ({ pathname }: Location) =>
  projects.find((project) => project.slug === lastSegment(pathname));

export function meta({ location }: { location: Location }) {
  const project = findProject(location);
  if (!project) return [{ title: `Page not found | ${profile.shortName}` }];
  return pageMeta({
    title: `${project.title}, demonstration project | ${profile.shortName}`,
    description: project.summary,
    path: `projects/${project.slug}/`,
  });
}

export default function ProjectPage() {
  const project = findProject(useLocation());
  if (!project) return <NotFound />;
  const related = caseStudies.filter((study) => project.relatedCaseStudies.includes(study.slug));

  return (
    <ArticleLayout
      back={{ to: '/#projects', label: 'All projects' }}
      title={project.title}
      summary={project.summary}
      aside={
        <div className="space-y-4">
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map((technology) => (
              <SkillBadge key={technology} name={technology} />
            ))}
          </ul>
          <p>
            <StatusLabel status={project.status} />
          </p>
          <p className="border-l-2 border-accent pl-4 text-muted">
            This is an independent demonstration project, not a production product.{' '}
            {project.repositoryUrl
              ? 'The source code is public.'
              : 'Its repository has not been published yet, so this page describes the planned design.'}
          </p>
          {project.repositoryUrl && (
            <ExternalLink href={project.repositoryUrl} className="btn">
              View source on GitHub
            </ExternalLink>
          )}
        </div>
      }
    >
      <ArticleSection title="Purpose">
        <p className="max-w-3xl">{project.purpose}</p>
      </ArticleSection>
      <ArticleSection title="Architecture">
        <ArchitectureDiagram diagram={project.diagram} />
      </ArticleSection>
      <ArticleSection title={project.status === 'Completed' ? 'Features' : 'Planned features'}>
        <dl className="grid gap-x-12 md:grid-cols-2">
          {project.features.map((feature) => (
            <div key={feature.name} className="border-t border-line py-4">
              <dt className="font-semibold">{feature.name}</dt>
              <dd className="text-muted">{feature.detail}</dd>
            </div>
          ))}
        </dl>
      </ArticleSection>
      <ArticleSection title="Related case studies">
        <ul className="space-y-2">
          {related.map((study) => (
            <li key={study.slug}>
              <Link to={`/case-studies/${study.slug}/`} className="link">
                {study.title}
              </Link>
            </li>
          ))}
        </ul>
      </ArticleSection>
    </ArticleLayout>
  );
}
