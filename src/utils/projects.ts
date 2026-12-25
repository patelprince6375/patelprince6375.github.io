import type { Project } from '~/types';

export const ALL = 'All';

/** Technologies in the order they first appear, for the filter buttons. */
export function projectTechnologies(projects: Project[]): string[] {
  return [ALL, ...new Set(projects.flatMap((project) => project.technologies))];
}

export function filterProjects(projects: Project[], technology: string): Project[] {
  if (technology === ALL) return projects;
  return projects.filter((project) => project.technologies.includes(technology));
}
