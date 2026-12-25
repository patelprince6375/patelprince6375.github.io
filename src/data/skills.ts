import type { SkillGroup } from '~/types';

export const skillGroups: SkillGroup[] = [
  {
    name: 'Backend',
    summary: 'Primary expertise. Application modules, API contracts, authentication and queues.',
    skills: ['PHP', 'Laravel', 'Node.js', 'CodeIgniter', 'REST APIs'],
  },
  {
    name: 'Frontend',
    summary: 'User interfaces and the components behind them.',
    skills: ['React', 'JavaScript', 'TypeScript', 'jQuery', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    name: 'Database',
    summary: 'Primary expertise. Schema design, migrations, indexing and query tuning.',
    skills: ['MySQL', 'Redis', 'Database Design', 'Query Optimization'],
  },
  {
    name: 'DevOps',
    summary: 'Version control, repeatable environments and automated checks.',
    skills: ['Git', 'GitHub Actions', 'Docker', 'Azure', 'Azure DevOps', 'Linux', 'Nginx'],
  },
  {
    name: 'AI and integrations',
    summary: 'Outside services called from application workflows, and AI-assisted engineering.',
    skills: [
      'AI API Integration',
      'OpenAI',
      'Zapier',
      'WhatsApp API',
      'Payment gateways',
      'Claude AI-assisted development',
    ],
  },
];
