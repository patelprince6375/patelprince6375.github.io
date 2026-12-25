import type { Product, ProjectStatus } from '~/types';

type Status = ProjectStatus | Product['status'];

const marker: Record<Status, string> = {
  Planned: 'border border-muted',
  'In Development': 'border border-accent bg-accent-soft',
  Completed: 'bg-accent',
  Live: 'bg-accent',
};

export function StatusLabel({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm whitespace-nowrap text-muted">
      <span className={`size-2.5 rounded-[2px] ${marker[status]}`} aria-hidden />
      <span className="sr-only">Status: </span>
      {status}
    </span>
  );
}
