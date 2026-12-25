import { Section } from '~/components/common/Section';
import { experience } from '~/data/experience';

export function ExperienceTimeline() {
  return (
    <Section
      id="experience"
      title="Professional experience"
      intro="Professional and freelance work. Project details stay confidential."
      split
    >
      <ol className="border-l border-line-strong">
        {experience.map((entry) => (
          <li key={entry.organisation} className="relative pb-12 pl-8 last:pb-0">
            <span
              className="absolute top-2 -left-[5.5px] size-2.5 rounded-[2px] border border-accent bg-bg"
              aria-hidden
            />
            <h3 className="text-xl">{entry.organisation}</h3>
            {entry.engagement && entry.work.length > 0 && (
              <p className="text-muted">{entry.engagement}</p>
            )}
            <p className="mt-2 text-lg text-muted">{entry.summary}</p>
            {entry.work.length > 0 && (
              <ul className="mt-4 grid list-disc gap-x-10 gap-y-1.5 pl-5 marker:text-line-strong sm:grid-cols-2">
                {entry.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
