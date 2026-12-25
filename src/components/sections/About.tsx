import { Section } from '~/components/common/Section';
import { profile } from '~/data/profile';

export function About() {
  const { education } = profile;
  return (
    <Section id="about" title="About" split>
      <div className="max-w-2xl space-y-5 text-lg">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-10 max-w-2xl border-t border-line pt-6">
        <h3 className="text-lg">Education</h3>
        <p className="mt-2">{education.degree}</p>
        <p className="text-muted">
          {education.institution}, {education.graduation}
        </p>
      </div>
    </Section>
  );
}
