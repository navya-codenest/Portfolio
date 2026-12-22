import { useEffect } from 'react';
import { Award, ExternalLink, Github, Info, X } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const targetUrl = project.repoUrl ?? PROFILE.githubUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-3.5 top-3.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-600 shadow-sm transition-colors hover:bg-slate-100 hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>

        <ProjectVisual id={project.id} compact showBadge={false} />

        <div className="p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-medium text-accent">
              PROJECT {project.number}
            </span>
            <span className="text-slate-300" aria-hidden="true">
              /
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
              {project.category}
            </span>
          </div>

          <h3
            id="project-modal-title"
            className="text-2xl font-semibold tracking-[-0.02em] text-ink"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            {project.summary}
          </p>

          {project.recognition && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-accent-border/80 bg-accent-soft/70 p-3.5">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <p className="text-[13.5px] font-medium text-slate-800">
                {project.recognition}
              </p>
            </div>
          )}

          <div className="mt-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
              Overview
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.details.map((line, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
              Focus Areas
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-md border border-slate-200 bg-surface-soft px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {!project.repoUrl && project.statusNote && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-slate-200/80 bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span>{project.statusNote}</span>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Close
            </button>
            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent"
            >
              <Github className="h-4 w-4" />
              <span>{project.repoUrl ? 'View Repository' : 'Visit GitHub Profile'}</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
