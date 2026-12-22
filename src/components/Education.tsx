import { Award, Calendar, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className="border-b border-slate-200/70 bg-surface-soft py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-container px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="07"
          label="Academic Background"
          title="Education"
        />

        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card">
          <div className="h-1.5 w-full bg-gradient-to-r from-ink via-accent to-accent-indigo" aria-hidden="true" />
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent-border/80 bg-accent-soft text-accent">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {PROFILE.degreeFull}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {PROFILE.institution}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-slate-600">
                    {PROFILE.branch}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-4">
                <div className="rounded-xl border border-slate-200/90 bg-surface-soft px-5 py-3.5 text-left sm:min-w-[140px]">
                  <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span>Graduation</span>
                  </div>
                  <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
                    {PROFILE.graduationYear}
                  </p>
                </div>

                <div className="rounded-xl border border-accent-border/80 bg-accent-soft/70 px-5 py-3.5 text-left sm:min-w-[140px]">
                  <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent">
                    <Award className="h-3.5 w-3.5" />
                    <span>CGPA</span>
                  </div>
                  <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
                    {PROFILE.cgpa}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
