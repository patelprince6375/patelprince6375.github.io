interface Props {
  id: string;
  title: string;
  intro?: string;
}

export function SectionHeading({ id, title, intro }: Props) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-title">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </div>
  );
}
