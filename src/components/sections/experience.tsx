import type { Experience as ExperienceItem } from '@/types/portfolio';

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export default function Experience({ experiences }: ExperienceProps) {
  return (
    <section id="experience" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-12">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Trajetória Profissional
        </span>
        <h2 className="mt-1 text-3xl font-bold tracking-tight">Experiência</h2>
        <p className="mt-2 text-base text-muted-foreground">
          Minha atuação profissional e os desafios técnicos nos quais trabalhei.
        </p>
      </div>

      <div className="space-y-10">
        {experiences.map(experience => (
          <div key={experience.id} className="relative border-l-2 border-border pl-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-foreground">{experience.company}</h3>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {experience.employmentType}
              </span>
            </div>

            <h4 className="mt-1 text-xl font-bold text-foreground">{experience.role}</h4>
            <span className="mt-1 block text-sm text-muted-foreground">
              {experience.startDate} — {experience.endDate ? experience.endDate : 'Atual'}
            </span>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {experience.description}
            </p>

            <h5 className="mt-5 text-sm font-semibold text-foreground">Responsabilidades</h5>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
              {experience.responsibilities.map(responsibility => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {experience.technologies.map(technology => (
                <span
                  key={technology}
                  className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
