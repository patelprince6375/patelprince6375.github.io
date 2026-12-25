import type { ExperienceEntry } from '~/types';

/**
 * Contains only facts supplied by the owner. Keep it in step with cv/cv.html: a test compares the
 * roles, organisations and dates.
 */
export const experience: ExperienceEntry[] = [
  {
    role: 'Software Developer',
    organisation: 'Rock Management Services Ltd',
    location: 'Oxfordshire, UK',
    start: '2024-07',
    end: null,
    work: [
      'Develop and maintain a legal technology platform covering case management, document workflows and reporting, using PHP, Laravel, Node.js and MySQL.',
      'Design REST APIs and build modules for document management, reports, attendance notes and finance.',
      'Build user interface components in React.',
      'Optimize MySQL queries and write test cases to reduce regressions.',
      'Work in an Agile/Scrum team with Git, Azure DevOps and Microsoft Azure.',
    ],
  },
  {
    role: 'Founder and Director',
    organisation: 'Mark Technology',
    location: 'Ahmedabad, India',
    start: '2025-04',
    end: null,
    work: [
      'Founded and lead a SaaS and business automation company; define roadmaps and manage clients.',
      'Products: Mark Jobs, Mark Lead CRM, Mark IMS (Institute Management System) and Mark Lead AI CRM (in development).',
      'Client projects: an online exam portal, an order processing system, and a web application for tasks, follow-ups, planning, documents and user management.',
      'Technologies: Laravel, React, TypeScript, Tailwind CSS, Flutter, MySQL, OpenAI API and Claude API.',
      'Guide the developers on features and workflows, and manage delivery through CI/CD.',
    ],
  },
  {
    role: 'Software Developer (Freelance, Part-time)',
    organisation: 'MindDo School Management',
    location: 'India',
    start: '2022-12',
    end: '2024-12',
    work: [
      'Built a full stack school management web application with PHP, CodeIgniter, MySQL, jQuery and Bootstrap.',
      'Developed the REST APIs used by the school’s Flutter student app.',
    ],
  },
  {
    role: 'Software Engineer',
    organisation: 'TechSmith Solutions Pvt. Ltd.',
    location: 'Ahmedabad, India',
    start: '2022-03',
    end: '2024-05',
    work: [
      'Developed a multi-module healthcare SaaS platform for hospitals, clinics, laboratories and pharmacies with PHP, Laravel and MySQL.',
      'Delivered Pharmacy, OPD, IPD, HRMS, Gate Pass and Waste Management modules, from requirements to production support.',
      'Integrated biometric attendance systems with the platform.',
      'Used Python and the Apollo API to retrieve and store live product-list records.',
    ],
  },
  {
    role: 'Managing Director and Programming Instructor',
    organisation: 'Mark Computer Education',
    location: 'Ahmedabad, India',
    start: '2017-09',
    end: null,
    work: [
      'Lead the operations and staff of a computer training institute.',
      'Teach web development, databases and programming languages, and mentor students through software projects.',
    ],
  },
];
