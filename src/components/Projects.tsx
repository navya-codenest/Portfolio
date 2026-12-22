import { useState } from 'react';
import { ArrowUpRight, Award, Github } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisuals';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const { ref, isVisible } = useReveal();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="border-b border-slate-200/70 bg-surface-soft py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-container px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="03"
          label="Selected Work"
          title="Featured Projects"
          description="Practical software and product concepts focused on accessible education and smart governance."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-border hover:shadow-card-hover"
            >
              <div
                onClick={() => setSelectedProject(project)}
                className="block w-full cursor-pointer"
                aria-hidden="true"
              >
                <ProjectVisual id={project.id} />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11.5px] font-medium text-slate-700">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.number}
                  </span>
                </div>

                <h3 className="text-[1.15rem] font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2.5 flex-1 text-[14.25px] leading-relaxed text-slate-600">
                  {project.summary}
                </p>

                {project.recognition && (
                  <div className="mt-4 flex items-start gap-2 rounded-lg border border-accent-border/70 bg-accent-soft/60 px-3 py-2">
                    <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                    <span className="text-xs font-medium leading-snug text-slate-700">
                      {project.recognition}
                    </span>
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-ink transition-colors hover:text-accent"
                  >
                    <span>View details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <a
                    href={project.repoUrl ?? PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-ink"
                    aria-label={`${project.title} on GitHub (${project.repoUrl ? 'repository' : 'Navya Rajan profile'})`}
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Individual project repository links are not yet published; GitHub buttons currently open{' '}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline decoration-slate-300 underline-offset-2 transition-colors hover:text-accent hover:decoration-accent"
          >
            Navya’s GitHub profile
          </a>
          .
        </p>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
