import { Section } from '~/components/common/Section';
import { SkillCategory } from '~/components/skills/SkillCategory';
import { skillGroups } from '~/data/skills';

export function Skills() {
  return (
    <Section
      id="skills"
      title="Technical skills"
      intro="Backend and database work is my main strength. The rest supports it."
      split
      tinted
    >
      {skillGroups.map((group) => (
        <SkillCategory key={group.name} group={group} />
      ))}
    </Section>
  );
}
