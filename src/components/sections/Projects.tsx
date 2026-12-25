import { useState } from 'react';
import { Section } from '~/components/common/Section';
import { ProjectCard } from '~/components/projects/ProjectCard';
import { ProjectFilter } from '~/components/projects/ProjectFilter';
import { projects } from '~/data/projects';
import { ALL, filterProjects, projectTechnologies } from '~/utils/projects';

const technologies = projectTechnologies(projects);

export function Projects() {
  const [technology, setTechnology] = useState(ALL);
  const visible = filterProjects(projects, technology);
  return (
    <Section
      id="projects"
      title="Demonstration projects"
      intro="Independent projects that show how I work, separate from my professional experience. They are not production products or client work, and each one shows its current status."
      tinted
    >
      <ProjectFilter options={technologies} selected={technology} onSelect={setTechnology} />
      <p role="status" className="mt-4 text-sm text-muted">
        Showing {visible.length} of {projects.length} projects
      </p>
      <ul className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
