import type { ProjectStatus } from '~/types';

const marker: Record<ProjectStatus, string> = {
  Planned: 'border border-muted',
  'In Development': 'border border-accent bg-accent-soft',
  Completed: 'bg-accent',
};

export function StatusLabel({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm whitespace-nowrap text-muted">
      <span className={`size-2.5 rounded-[2px] ${marker[status]}`} aria-hidden />
      <span className="sr-only">Status: </span>
      {status}
    </span>
  );
}
