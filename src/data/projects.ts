import type { Project } from '~/types';

/**
 * Independent demonstration projects, not production products.
 * Change `status` by hand as work progresses, and set `repositoryUrl` only once the
 * repository is public.
 */
export const projects: Project[] = [
  {
    slug: 'laravel-api-engineering',
    title: 'Laravel API Engineering',
    summary:
      'An equipment lending REST API with roles, queued emails and reservations that can never be double-booked.',
    status: 'Completed',
    repositoryUrl: 'https://github.com/patelprince6375/laravel-api-engineering',
    technologies: ['PHP', 'Laravel', 'MySQL', 'Docker'],
    purpose:
      'Show a small, finished API that others can run and read. Its main challenge is concurrency: two people must never reserve the same item for overlapping dates, even when their requests arrive at the same moment.',
    features: [
      {
        name: 'No double booking',
        detail:
          'A row lock makes requests for one item take turns. A test proves it with eight processes.',
      },
      { name: 'Authentication', detail: 'Bearer tokens that expire, with login rate limits.' },
      { name: 'Roles', detail: 'Policies decide what members, staff and admins may do.' },
      {
        name: 'Queued emails',
        detail: 'A worker sends approvals and overdue reminders, with retries.',
      },
      { name: 'Error handling', detail: 'One format for every failure, based on RFC 9457.' },
      { name: 'Lists', detail: 'Filters and cursor pagination with a capped page size.' },
      {
        name: 'Automated testing',
        detail: 'Tests on MySQL cover each endpoint and refused access.',
      },
      { name: 'API documentation', detail: 'An OpenAPI description checked against the tests.' },
      {
        name: 'Docker and CI',
        detail: 'GitHub Actions runs every check and starts the Docker setup.',
      },
    ],
    diagram: {
      title: 'Request path',
      description:
        'A client request passes through authentication and rate limiting, is validated by a form request and handled by an action, which locks and saves the data in MySQL. The response returns through an API resource. Emails wait in a queue in MySQL until a worker sends them.',
      nodes: [
        { id: 'client', label: 'API client', col: 0, row: 0, kind: 'external' },
        { id: 'guard', label: 'Middleware', detail: 'auth, rate limit', col: 1, row: 0 },
        { id: 'request', label: 'Form request', detail: 'validate, authorize', col: 2, row: 0 },
        { id: 'action', label: 'Action', detail: 'lock, check, save', col: 2, row: 1 },
        { id: 'resource', label: 'API resource', detail: 'response shape', col: 1, row: 1 },
        { id: 'db', label: 'MySQL', detail: 'data and queue', col: 3, row: 1, kind: 'store' },
        { id: 'worker', label: 'Queue worker', detail: 'sends emails', col: 3, row: 2 },
      ],
      edges: [
        { from: 'client', to: 'guard', label: 'HTTPS' },
        { from: 'guard', to: 'request' },
        { from: 'request', to: 'action' },
        { from: 'action', to: 'db', label: 'query' },
        { from: 'action', to: 'resource' },
        { from: 'resource', to: 'client', label: 'JSON' },
        { from: 'db', to: 'worker', label: 'jobs' },
      ],
    },
    relatedCaseStudies: ['rest-api-architecture', 'secure-api-authentication'],
  },
  {
    slug: 'multi-tenant-saas-crm',
    title: 'Multi-Tenant SaaS CRM',
    summary:
      'A lead management system that demonstrates tenant isolation, role-based access and background reporting.',
    status: 'Planned',
    repositoryUrl: null,
    technologies: ['Laravel', 'MySQL', 'Redis'],
    purpose:
      'Demonstrate tenant isolation that holds up under test: a query, a job or a report must never reach another tenant’s data.',
    features: [
      {
        name: 'Tenant isolation',
        detail: 'A tenant scope on every owned model, backed by tests that try to cross it.',
      },
      { name: 'Role-based access', detail: 'Owner, manager and agent roles checked by policies.' },
      { name: 'Lead management', detail: 'Leads with stages, assignment and activity notes.' },
      { name: 'Background jobs', detail: 'Imports and reports run on Redis queues.' },
      { name: 'Audit logs', detail: 'Append-only record of who changed what.' },
      { name: 'Reporting', detail: 'Pipeline summaries built from pre-aggregated tables.' },
    ],
    diagram: {
      title: 'Tenant-aware components',
      description:
        'The web application resolves the tenant, then reads and writes MySQL with a tenant identifier. Jobs carry the tenant identifier through Redis to workers, which restore it before touching the database.',
      nodes: [
        { id: 'user', label: 'Tenant user', col: 0, row: 0, kind: 'external' },
        { id: 'tenant', label: 'Tenant resolver', detail: 'middleware', col: 1, row: 0 },
        { id: 'app', label: 'CRM application', detail: 'policies, scopes', col: 2, row: 0 },
        { id: 'db', label: 'MySQL', detail: 'tenant_id on rows', col: 3, row: 0, kind: 'store' },
        {
          id: 'redis',
          label: 'Redis queue',
          detail: 'job + tenant_id',
          col: 2,
          row: 1,
          kind: 'store',
        },
        { id: 'worker', label: 'Worker', detail: 'imports, reports', col: 3, row: 1 },
      ],
      edges: [
        { from: 'user', to: 'tenant' },
        { from: 'tenant', to: 'app' },
        { from: 'app', to: 'db', label: 'scoped' },
        { from: 'app', to: 'redis', async: true },
        { from: 'redis', to: 'worker', async: true },
        { from: 'worker', to: 'db', label: 'scoped' },
      ],
    },
    relatedCaseStudies: ['multi-tenant-saas-architecture', 'background-job-processing'],
  },
  {
    slug: 'job-portal-platform',
    title: 'Job Portal Platform',
    summary:
      'A job board with separate employer and job seeker workflows, a Laravel API and a React interface.',
    status: 'Planned',
    repositoryUrl: null,
    technologies: ['Laravel', 'React', 'MySQL'],
    purpose:
      'Work through a two-sided domain where employers and job seekers share data but have very different permissions, and where search has to stay fast.',
    features: [
      { name: 'Employer management', detail: 'Company accounts that own their listings.' },
      { name: 'Job seeker profiles', detail: 'Profiles visible only where the seeker applied.' },
      {
        name: 'Job listings',
        detail: 'Draft, published and closed states with clear transitions.',
      },
      {
        name: 'Job applications',
        detail: 'One application per listing, enforced by the database.',
      },
      { name: 'Search and filters', detail: 'Indexed filters and full-text search in MySQL.' },
      { name: 'REST APIs', detail: 'One API used by the React interface.' },
    ],
    diagram: {
      title: 'Application boundaries',
      description:
        'Employers and job seekers use one React application. It calls a Laravel API, which separates the listing and application modules, both stored in MySQL.',
      nodes: [
        { id: 'employer', label: 'Employer', col: 0, row: 0, kind: 'external' },
        { id: 'seeker', label: 'Job seeker', col: 0, row: 2, kind: 'external' },
        { id: 'ui', label: 'React app', col: 1, row: 1 },
        { id: 'listings', label: 'Listings', detail: 'search, filters', col: 2, row: 0 },
        { id: 'applications', label: 'Applications', detail: 'apply, review', col: 2, row: 2 },
        { id: 'db', label: 'MySQL', col: 3, row: 1, kind: 'store' },
      ],
      edges: [
        { from: 'employer', to: 'ui' },
        { from: 'seeker', to: 'ui' },
        { from: 'ui', to: 'listings', label: 'REST' },
        { from: 'ui', to: 'applications' },
        { from: 'listings', to: 'db' },
        { from: 'applications', to: 'db' },
      ],
    },
    relatedCaseStudies: ['mysql-query-optimization', 'rest-api-architecture'],
  },
  {
    slug: 'ai-lead-automation',
    title: 'AI Lead Automation',
    summary:
      'A webhook-driven workflow that classifies incoming leads and drafts replies for a person to approve.',
    status: 'Planned',
    repositoryUrl: null,
    technologies: ['Laravel', 'AI APIs'],
    purpose:
      'Treat a language model as an unreliable external service: validate what it returns, control its cost, and keep a person in charge of anything sent to a customer.',
    features: [
      { name: 'Lead classification', detail: 'Structured output checked against a schema.' },
      {
        name: 'AI-assisted response generation',
        detail: 'Drafts only. A person reviews each reply before it is sent.',
      },
      { name: 'Workflow automation', detail: 'Rules route a lead after it is classified.' },
      { name: 'Webhooks', detail: 'Signed, idempotent intake from external forms.' },
      {
        name: 'Integration architecture',
        detail: 'A provider interface so the model can be changed or faked in tests.',
      },
    ],
    diagram: {
      title: 'Lead workflow',
      description:
        'A signed webhook is stored and queued. A worker calls the AI provider, validates the result and places a draft in a review queue for a person.',
      nodes: [
        { id: 'form', label: 'Lead source', col: 0, row: 0, kind: 'external' },
        { id: 'hook', label: 'Webhook intake', detail: 'verify signature', col: 1, row: 0 },
        { id: 'worker', label: 'Classifier job', detail: 'validate output', col: 2, row: 0 },
        { id: 'ai', label: 'AI provider', col: 3, row: 0, kind: 'external' },
        {
          id: 'review',
          label: 'Review queue',
          detail: 'draft replies',
          col: 2,
          row: 1,
          kind: 'store',
        },
        {
          id: 'person',
          label: 'Team member',
          detail: 'approves',
          col: 1,
          row: 1,
          kind: 'external',
        },
      ],
      edges: [
        { from: 'form', to: 'hook', label: 'signed' },
        { from: 'hook', to: 'worker', label: 'queue', async: true },
        { from: 'worker', to: 'ai', label: 'API' },
        { from: 'worker', to: 'review' },
        { from: 'review', to: 'person' },
      ],
    },
    relatedCaseStudies: ['ai-integration-architecture', 'background-job-processing'],
  },
  {
    slug: 'laravel-devops-starter',
    title: 'Laravel DevOps Starter',
    summary:
      'A Laravel starting point with containerized development, a CI pipeline and written deployment steps.',
    status: 'Planned',
    repositoryUrl: null,
    technologies: ['Docker', 'GitHub Actions', 'Laravel'],
    purpose:
      'Make the first day on a project short: one command to run it, and the same checks locally and in CI.',
    features: [
      { name: 'Containerized development', detail: 'PHP, MySQL and Redis through Docker Compose.' },
      { name: 'CI pipeline', detail: 'GitHub Actions runs on every pull request.' },
      { name: 'Automated tests', detail: 'Tests run against MySQL, not an in-memory substitute.' },
      { name: 'Code quality checks', detail: 'Formatting and static analysis block a merge.' },
      { name: 'Deployment documentation', detail: 'Release, migration and rollback steps.' },
    ],
    diagram: {
      title: 'From commit to image',
      description:
        'A pull request triggers quality checks and tests in parallel. When both pass, an image is built and published for a deployment that requires approval.',
      nodes: [
        { id: 'pr', label: 'Pull request', col: 0, row: 0, kind: 'external' },
        { id: 'quality', label: 'Quality checks', detail: 'style, analysis', col: 1, row: 0 },
        { id: 'tests', label: 'Tests', detail: 'with MySQL', col: 1, row: 1 },
        { id: 'image', label: 'Build image', col: 2, row: 0 },
        {
          id: 'deploy',
          label: 'Deploy',
          detail: 'manual approval',
          col: 3,
          row: 0,
          kind: 'external',
        },
      ],
      edges: [
        { from: 'pr', to: 'quality' },
        { from: 'pr', to: 'tests', leave: 'vertical' },
        { from: 'quality', to: 'image' },
        { from: 'tests', to: 'image', leave: 'horizontal' },
        { from: 'image', to: 'deploy', label: 'tagged' },
      ],
    },
    relatedCaseStudies: ['ci-cd-architecture', 'laravel-application-structure'],
  },
];
