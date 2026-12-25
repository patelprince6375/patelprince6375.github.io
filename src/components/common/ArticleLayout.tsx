import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface Props {
  back: { to: string; label: string };
  title: string;
  summary: string;
  aside?: ReactNode;
  children: ReactNode;
}

export function ArticleLayout({ back, title, summary, aside, children }: Props) {
  return (
    <article className="container-page py-10 sm:py-14">
      <Link
        to={back.to}
        className="inline-flex items-center gap-2 py-2 text-muted hover:text-accent"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {back.label}
      </Link>
      <header className="mt-6 max-w-3xl">
        <h1 className="text-[clamp(2.125rem,1.6rem+2.2vw,3.25rem)] leading-[1.1]">{title}</h1>
        <p className="mt-5 text-xl text-muted">{summary}</p>
        {aside && <div className="mt-6">{aside}</div>}
      </header>
      <div className="mt-12 space-y-14">{children}</div>
    </article>
  );
}

export function ArticleSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 text-lg">{children}</div>
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-3xl list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
