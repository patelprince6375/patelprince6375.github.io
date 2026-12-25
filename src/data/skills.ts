import type { SkillGroup } from '~/types';

export const skillGroups: SkillGroup[] = [
  {
    name: 'Backend',
    summary: 'Primary expertise. Application modules, API contracts, authentication and queues.',
    skills: ['PHP', 'Laravel', 'REST APIs'],
  },
  {
    name: 'Database',
    summary: 'Primary expertise. Schema design, migrations, indexing and query tuning.',
    skills: ['MySQL', 'Database Design', 'Query Optimization'],
  },
  {
    name: 'Frontend',
    summary: 'Interfaces that consume the APIs I build.',
    skills: ['JavaScript', 'React', 'TypeScript'],
  },
  {
    name: 'DevOps',
    summary: 'Version control, repeatable environments and automated checks.',
    skills: ['Git', 'GitHub Actions', 'Docker', 'Azure'],
  },
  {
    name: 'AI',
    summary: 'AI services called from backend workflows, and AI-assisted engineering.',
    skills: ['AI API Integration', 'Claude AI-assisted development'],
  },
];
