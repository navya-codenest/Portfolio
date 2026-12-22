import { Briefcase, MessageSquare, Plus, Users } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="experience" className="border-b border-slate-200/70 bg-white py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-container px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="04"
          label="Experience"
          title="Professional Experience"
          description="Roles focused on community engagement, teamwork, and clear communication."
        />

        <div className="space-y-6">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card transition-all duration-200 hover:border-slate-300 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent-border/80 bg-accent-soft text-accent">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {exp.role}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-[15px] font-medium text-slate-600">
                      <span>{exp.organisation}</span>
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-surface-soft px-3 py-1 font-mono text-[11px] font-medium text-slate-600">
                  Internship
                </span>
              </div>

              <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-slate-600">
                {exp.summary}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
                  Key Focus Areas
                </h4>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {exp.focusAreas.map((area, index) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-surface-soft px-3.5 py-2 text-[13.5px] font-medium text-ink"
                    >
                      {index % 2 === 0 ? (
                        <Users className="h-3.5 w-3.5 text-accent" />
                      ) : (
                        <MessageSquare className="h-3.5 w-3.5 text-accent" />
                      )}
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-500">
                <Plus className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span>{exp.futureNote}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
