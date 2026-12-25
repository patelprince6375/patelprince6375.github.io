import { Link } from 'react-router';
import type { Project } from '~/types';
import { StatusLabel } from './StatusLabel';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card card-link flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl">
          <Link to={`/projects/${project.slug}/`} className="card-link-target hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <span className="pt-1">
          <StatusLabel status={project.status} />
        </span>
      </div>
      <p className="mt-3 text-muted">{project.summary}</p>
      <p className="mt-auto pt-6 font-mono text-sm">
        <span className="sr-only">Technologies: </span>
        {project.technologies.join(', ')}
      </p>
    </article>
  );
}
