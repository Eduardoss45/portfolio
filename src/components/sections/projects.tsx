import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project, ProjectCategory, ProjectStatus } from '@/types/portfolio';

interface ProjectsProps {
  projects: Project[];
}

interface ProjectCardProps {
  project: Project;
}

const categoryLabels: Record<ProjectCategory, string> = {
  'personal-product': 'Produto pessoal',
  'technical-challenge': 'Desafio técnico',
  'engineering-lab': 'Laboratório de engenharia',
  'completed-project': 'Projeto concluído',
};

const statusLabels: Record<ProjectStatus, string> = {
  'in-development': 'Em desenvolvimento',
  completed: 'Concluído',
  archived: 'Arquivado',
};

const FALLBACK_IMAGE = '/images/project-fallback.svg';

export default function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-12">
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

function ProjectCard({ project }: ProjectCardProps) {
  const coverImage = project.coverImage || FALLBACK_IMAGE;
  const isSvg = coverImage.split('?')[0].toLowerCase().endsWith('.svg');

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        <Image
          src={coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          unoptimized={isSvg}
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            {categoryLabels[project.category]}
          </span>
          <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
            {statusLabels[project.status]}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-foreground">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map(technology => (
            <span
              key={technology}
              className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
            >
              {technology}
            </span>
          ))}
        </div>

        {(project.repositoryUrl || project.demoUrl) && (
          <div className="mt-6 flex items-center gap-4 pt-2">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
              >
                Repositório
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
              >
                Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
