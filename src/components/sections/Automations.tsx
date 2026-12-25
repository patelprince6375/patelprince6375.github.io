import { ArchitectureDiagram } from '~/components/common/ArchitectureDiagram';
import { Section } from '~/components/common/Section';
import { automations } from '~/data/automations';

export function Automations() {
  return (
    <Section
      id="automations"
      title="Workflow automations"
      intro="Automations I built in Zapier to take repetitive work off a team."
    >
      <ul className="grid gap-x-5 gap-y-10 xl:grid-cols-2">
        {automations.map(({ title, technologies, diagram }) => (
          <li key={title} className="min-w-0 xl:last:odd:col-span-2">
            <h3 className="text-xl">{title}</h3>
            <p className="mt-1 mb-4 font-mono text-sm text-muted">{technologies.join(', ')}</p>
            <ArchitectureDiagram diagram={diagram} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
