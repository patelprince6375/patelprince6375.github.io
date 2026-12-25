import type { ReactNode } from 'react';
import { SectionHeading } from './SectionHeading';

interface Props {
  id: string;
  title: string;
  intro?: string;
  /** Puts the heading beside the content on wide screens. */
  split?: boolean;
  tinted?: boolean;
  children: ReactNode;
}

export function Section({ id, title, intro, split, tinted, children }: Props) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`section ${tinted ? 'bg-bg-alt' : ''}`}>
      <div
        className={`container-page grid gap-10 ${split ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16' : ''}`}
      >
        <SectionHeading id={headingId} title={title} intro={intro} />
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
