import type { Diagram } from '~/types';

export const heroDiagram: Diagram = {
  title: 'Typical shape of a full stack application',
  description:
    'A React interface calls a Laravel API, which reads and writes MySQL. Slow work goes to queue workers, which call AI and third-party services.',
  nodes: [
    {
      id: 'client',
      label: 'React interface',
      detail: 'web, mobile',
      col: 0,
      row: 0,
      kind: 'external',
    },
    { id: 'api', label: 'Laravel API', detail: 'auth, rules, tests', col: 1, row: 0 },
    { id: 'db', label: 'MySQL', detail: 'schema, indexes', col: 2, row: 0, kind: 'store' },
    { id: 'queue', label: 'Queue workers', detail: 'background jobs', col: 1, row: 1 },
    {
      id: 'ext',
      label: 'Integrations',
      detail: 'AI, third-party',
      col: 2,
      row: 1,
      kind: 'external',
    },
  ],
  edges: [
    { from: 'client', to: 'api', label: 'HTTPS' },
    { from: 'api', to: 'db', label: 'queries' },
    { from: 'api', to: 'queue', label: 'dispatch', async: true },
    { from: 'queue', to: 'ext', label: 'API' },
  ],
};
