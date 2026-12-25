import type { SkillGroup } from '~/types';
import { SkillBadge } from './SkillBadge';

export function SkillCategory({ group }: { group: SkillGroup }) {
  return (
    <div className="grid gap-x-8 gap-y-4 border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr]">
      <h3 className="text-lg">{group.name}</h3>
      <div>
        <ul className="flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <SkillBadge key={skill} name={skill} />
          ))}
        </ul>
        <p className="mt-3 text-muted">{group.summary}</p>
      </div>
    </div>
  );
}
