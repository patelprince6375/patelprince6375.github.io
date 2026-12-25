import { Section } from '~/components/common/Section';
import { experience } from '~/data/experience';
import { formatMonth } from '~/utils/format';

export function ExperienceTimeline() {
  return (
    <Section
      id="experience"
      title="Professional experience"
      intro="Employment, freelance work and my own companies. Client and project details stay confidential."
      split
    >
      <ol className="border-l border-line-strong">
        {experience.map((entry) => (
          <li key={entry.organisation} className="relative pb-12 pl-8 last:pb-0">
            <span
              className="absolute top-2 -left-[5.5px] size-2.5 rounded-[2px] border border-accent bg-bg"
              aria-hidden
            />
            <h3 className="text-xl">{entry.role}</h3>
            <p className="mt-1 font-medium">
              {entry.organisation}, {entry.location}
            </p>
            <p className="text-muted">
              <time dateTime={entry.start}>{formatMonth(entry.start)}</time> to{' '}
              {entry.end ? <time dateTime={entry.end}>{formatMonth(entry.end)}</time> : 'present'}
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-line-strong">
              {entry.work.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
