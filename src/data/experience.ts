import type { ExperienceEntry } from '~/types';

/** Contains only facts supplied by the owner. Do not add dates, titles or results without them. */
export const experience: ExperienceEntry[] = [
  {
    organisation: 'Rock Management Services Ltd',
    summary:
      'PHP and Laravel development across document, finance, reporting and attendance features.',
    work: [
      'PHP and Laravel development',
      'REST API development',
      'Database query optimization',
      'Document functionality',
      'Finance and reporting modules',
      'Attendance Notes functionality',
      'Test cases',
      'Scrum collaboration',
      'Azure and Git workflows',
    ],
  },
  {
    organisation: 'TechSmith Solutions',
    summary: 'SaaS application development for healthcare, HR and operations.',
    work: [
      'SaaS application development',
      'Pharmacy, OPD and IPD modules',
      'HRMS',
      'Gate Pass',
      'Waste Management',
      'Biometric attendance integration',
      'API integrations',
    ],
  },
  {
    organisation: 'MindDo School Management',
    engagement: 'Freelance',
    summary: 'Freelance development experience.',
    work: [],
  },
];
