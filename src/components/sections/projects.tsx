import { projects } from '@/data/projects';
import ProjectCard from '@/components/projects/project-card';

export default function Projects() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Trabalhos Selecionados
        </span>
        <h2 className="mt-1 text-3xl font-bold tracking-tight">Projetos</h2>
        <p className="mt-2 text-base text-muted-foreground">
          Projetos pessoais, experimentos e desafios técnicos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
