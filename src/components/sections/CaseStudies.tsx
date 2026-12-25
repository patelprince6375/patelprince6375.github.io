import { Section } from '~/components/common/Section';
import { CaseStudyCard } from '~/components/projects/CaseStudyCard';
import { caseStudies } from '~/data/case-studies';

export function CaseStudies() {
  return (
    <Section
      id="case-studies"
      title="Engineering case studies"
      intro="How I approach common backend problems, with architecture, decisions and trade-offs. All examples are original and do not describe any company’s system."
    >
      <ul className="grid gap-x-12 md:grid-cols-2">
        {caseStudies.map((study) => (
          <li key={study.slug}>
            <CaseStudyCard study={study} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
