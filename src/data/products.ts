import type { ClientProject, Product } from '~/types';

/**
 * Mark Technology products. Everything here comes from the owner or from the products' public
 * pages, read on 25 December 2026. Technologies come from dependency lists the owner allowed to
 * be read. Do not add versions, internal design or unconfirmed results.
 */
export const productRole =
  'I lead the product work at Mark Technology. I guide the developers on features and workflows, and manage delivery through CI/CD.';

export const products: Product[] = [
  {
    slug: 'mark-jobs',
    title: 'Mark Jobs',
    summary:
      'A job platform for India that connects job seekers and employers, on the web and Android.',
    technologies: [
      'Laravel',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Flutter',
      'MySQL',
      'OpenAI API',
      'Claude API',
    ],
    status: 'Live',
    links: [
      { label: 'Visit markjob.in', url: 'https://markjob.in/' },
      {
        label: 'Android app on Google Play',
        url: 'https://play.google.com/store/apps/details?id=in.markjob.app',
      },
    ],
    caseStudy: {
      problem:
        'Job seekers lose track of where they applied and what happened next. Employers often manage applicants in spreadsheets. Mark Jobs keeps both sides of the process in one place.',
      features: [
        {
          name: 'Job search',
          detail: 'Search by title, skill or company, and filter by city, category and type.',
        },
        {
          name: 'CV builder',
          detail: 'Three templates, with AI help for the headline and summary.',
        },
        {
          name: 'Applications',
          detail: 'Seekers choose which CV to send and follow each status change.',
        },
        {
          name: 'Job alerts',
          detail: 'Notifications when a new job fits a profile or a saved search.',
        },
        {
          name: 'Job posting',
          detail: 'AI-written descriptions that employers edit before publishing.',
        },
        {
          name: 'Applicant pipeline',
          detail: 'Employers manage applicants, with views and statistics for every job.',
        },
      ],
      considerations: [
        'Employers receive a CV only when the seeker applies to their job.',
        'Employers verify their company before they can post more than the first job.',
        'AI-generated text is a draft that a person edits.',
        'Users can delete their account from the app.',
      ],
      diagram: {
        title: 'From job post to hiring decision',
        description:
          'An employer creates a job post, which is published to job search. A job seeker finds it and applies with a chosen CV. The application enters the employer’s applicant pipeline, and the seeker sees each status change.',
        nodes: [
          {
            id: 'employer',
            label: 'Employer',
            detail: 'company account',
            col: 0,
            row: 0,
            kind: 'external',
          },
          { id: 'post', label: 'Job post', detail: 'AI draft, edited', col: 1, row: 0 },
          { id: 'search', label: 'Job search', detail: 'city, category, skill', col: 2, row: 0 },
          {
            id: 'seeker',
            label: 'Job seeker',
            detail: 'profile, CV builder',
            col: 0,
            row: 1,
            kind: 'external',
          },
          { id: 'application', label: 'Application', detail: 'chosen CV, note', col: 2, row: 1 },
          {
            id: 'pipeline',
            label: 'Applicant pipeline',
            detail: 'shortlist, interview',
            col: 3,
            row: 1,
          },
        ],
        edges: [
          { from: 'employer', to: 'post' },
          { from: 'post', to: 'search', label: 'published' },
          { from: 'search', to: 'application' },
          { from: 'seeker', to: 'application', label: 'applies' },
          { from: 'application', to: 'pipeline' },
        ],
      },
    },
  },
  {
    slug: 'mark-lead-crm',
    title: 'Mark Lead CRM',
    summary:
      'A CRM for sales teams that follows each lead from first enquiry to accepted quotation.',
    technologies: ['Laravel', 'Tailwind CSS', 'MySQL'],
    status: 'Live',
    links: [{ label: 'Visit marktechnology.co.in', url: 'https://marktechnology.co.in/' }],
    caseStudy: {
      problem:
        'Sales teams lose deals when a follow-up is forgotten or a contact stays on a visiting card. Mark Lead CRM shows what is moving, what is stuck and what needs attention next.',
      features: [
        {
          name: 'Pipeline dashboard',
          detail: 'Enquiries, follow-ups, tasks and certificates on one screen.',
        },
        {
          name: 'Team dashboard',
          detail: 'Activity, follow-ups and win rates for each team member.',
        },
        { name: 'Planner', detail: 'Plan upcoming work alongside leads and follow-ups.' },
        { name: 'To-do list', detail: 'Keep track of day-to-day tasks in the CRM.' },
        {
          name: 'Company knowledge',
          detail: 'Admins share documents with users, so company information is in one place.',
        },
        {
          name: 'Quotations',
          detail: 'Create, share and track quotations until the customer accepts.',
        },
        {
          name: 'Visiting card scan',
          detail: 'AI reads name, phone, company and email from both sides of a card.',
        },
        {
          name: 'Free trial',
          detail: 'A seven-day trial with a workspace on the company’s own subdomain.',
        },
      ],
      considerations: [
        'A person reviews scanned contact details before they are saved.',
        'Each company signs up with its own subdomain.',
        'Trial sign-up includes a one-time password.',
      ],
      diagram: {
        title: 'From enquiry to accepted quotation',
        description:
          'Contacts arrive as enquiries or as visiting cards read by AI and checked by a person. They enter the lead pipeline, where the team works through tasks and follow-ups, then shares a quotation that the customer can view and accept. The team dashboard shows activity and win rates.',
        nodes: [
          {
            id: 'card',
            label: 'Visiting card',
            detail: 'photo or upload',
            col: 0,
            row: 0,
            kind: 'external',
          },
          { id: 'scan', label: 'AI card scan', detail: 'checked by a person', col: 1, row: 0 },
          { id: 'enquiry', label: 'Enquiry', col: 0, row: 1, kind: 'external' },
          { id: 'pipeline', label: 'Lead pipeline', detail: 'tasks, follow-ups', col: 1, row: 1 },
          { id: 'quote', label: 'Quotation', detail: 'pricing, tracking', col: 2, row: 1 },
          {
            id: 'customer',
            label: 'Customer',
            detail: 'views, accepts',
            col: 3,
            row: 1,
            kind: 'external',
          },
          {
            id: 'dashboard',
            label: 'Team dashboard',
            detail: 'activity, win rates',
            col: 1,
            row: 2,
          },
        ],
        edges: [
          { from: 'card', to: 'scan' },
          { from: 'scan', to: 'pipeline', label: 'new contact' },
          { from: 'enquiry', to: 'pipeline' },
          { from: 'pipeline', to: 'quote' },
          { from: 'quote', to: 'customer', label: 'shared' },
          { from: 'pipeline', to: 'dashboard' },
        ],
      },
    },
  },
  {
    slug: 'mark-ims',
    title: 'Mark IMS',
    summary:
      'An institute management system with an Android app that gives students their own records.',
    technologies: ['Laravel', 'Flutter', 'Firebase', 'MySQL'],
    status: 'Live',
    links: [
      { label: 'Open the Mark IMS sign-in page', url: 'https://ims.mark-technology.com/' },
      {
        label: 'Student app on Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.mark.mark_computer&hl=en_IN',
      },
    ],
    caseStudy: {
      problem:
        'Students regularly ask an institute about attendance, fees and exams. Mark IMS keeps this information in one system, and the student app lets them look it up themselves.',
      features: [
        { name: 'Student dashboard', detail: 'Attendance, fees due and alerts at a glance.' },
        {
          name: 'Fees and receipts',
          detail: 'Payment details, with a receipt to download for every instalment.',
        },
        { name: 'Attendance and exams', detail: 'Each student can check their own records.' },
        { name: 'Learning material', detail: 'Course books and video lectures in the app.' },
        { name: 'Referrals', detail: 'Students share a code and earn rewards on fees.' },
      ],
      considerations: [
        'Sign-in uses a code as well as a user name and password.',
        'The student app is used by Mark Computer Education and had more than 500 downloads on Google Play in December 2026.',
      ],
      diagram: {
        title: 'One system for the institute and its students',
        description:
          'The institute signs in to Mark IMS, which holds student records such as attendance, exams and fees. The Android student app connects to the system and shows each student their records, course books and video lectures.',
        nodes: [
          {
            id: 'institute',
            label: 'Institute',
            detail: 'web sign-in',
            col: 0,
            row: 0,
            kind: 'external',
          },
          { id: 'ims', label: 'Mark IMS', detail: 'student system', col: 1, row: 0 },
          { id: 'app', label: 'Student app', detail: 'Android', col: 2, row: 0 },
          { id: 'student', label: 'Student', col: 3, row: 0, kind: 'external' },
          {
            id: 'records',
            label: 'Student records',
            detail: 'attendance, exams, fees',
            col: 1,
            row: 1,
            kind: 'store',
          },
          {
            id: 'learning',
            label: 'Learning material',
            detail: 'books, video lectures',
            col: 2,
            row: 1,
            kind: 'store',
          },
        ],
        edges: [
          { from: 'institute', to: 'ims' },
          { from: 'ims', to: 'app' },
          { from: 'app', to: 'student' },
          { from: 'ims', to: 'records' },
          { from: 'app', to: 'learning' },
        ],
      },
    },
  },
  {
    slug: 'mark-lead-ai-crm',
    title: 'Mark Lead AI CRM',
    summary: 'A CRM with AI features, currently in development.',
    technologies: [
      'Laravel',
      'React',
      'TypeScript',
      'Inertia.js',
      'Tailwind CSS',
      'MySQL',
      'OpenAI API',
      'Claude API',
    ],
    status: 'In Development',
    links: [],
  },
];

/** Client names are left out until each client has agreed to be named. */
export const clientProjects: ClientProject[] = [
  {
    technologies: ['PHP', 'MVC', 'JavaScript', 'jQuery', 'MySQL'],
    title: 'Online exam portal',
    summary: 'A web portal for running exams online.',
  },
  {
    technologies: ['Laravel', 'Tailwind CSS', 'MySQL'],
    title: 'Order processing system',
    summary: 'A system for managing orders through their process.',
  },
  {
    technologies: ['Laravel', 'Tailwind CSS', 'MySQL'],
    title: 'Task and document management application',
    summary: 'A web application for follow-ups, tasks, planning, documents and user management.',
  },
];
