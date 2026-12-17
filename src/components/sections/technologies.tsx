import type { Technology, TechnologyGroup } from '@/types/portfolio';

interface TechnologiesProps {
  technologies: Technology;
}

interface TechnologyGroupProps {
  group: TechnologyGroup;
}

export default function Technologies({ technologies }: TechnologiesProps) {
  return (
    <section id="technologies" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-12">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {technologies.eyebrow}
        </span>
        <h2 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
          {technologies.title}
        </h2>
        <p className="mt-2 text-base text-muted-foreground">{technologies.description}</p>
      </div>

      <div className="space-y-8">
        {technologies.groups.map(group => (
          <TechnologyGroup key={group.name} group={group} />
        ))}
      </div>
    </section>
  );
}

function TechnologyGroup({ group }: TechnologyGroupProps) {
  return (
    <div>
      <h3 className="text-base font-semibold text-foreground">{group.name}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {group.technologies.map(technology => (
          <span
            key={technology}
            className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
          >
            {technology}
          </span>
        ))}
      </div>
    </div>
  );
}
