import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-surface-soft">
      <div className="mx-auto max-w-container px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ink font-mono text-[11px] font-medium text-white">
                {PROFILE.initials}
              </span>
              <span className="text-sm font-semibold tracking-tight">{PROFILE.name}</span>
            </a>
            <p className="mt-2 whitespace-nowrap text-xs text-slate-500">
              {PROFILE.degreeShort} · Class of {PROFILE.graduationYear}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-2 lg:flex-nowrap">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="whitespace-nowrap text-xs font-medium text-slate-600 transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-accent-border hover:text-accent"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-accent-border hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-accent-border hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              title="Back to top"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-ink"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-400">
            {PROFILE.institution}
          </p>
        </div>
      </div>
    </footer>
  );
}
