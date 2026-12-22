import { Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="achievements"
      className="border-b border-slate-200/70 bg-gradient-to-b from-surface-soft to-white py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-container px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="05"
          label="Hackathons"
          title="Achievements & Recognition"
          description="Consistent participation and college-level selection in Smart India Hackathon across consecutive editions."
        />

        {/* Modern Horizontal/Vertical Timeline */}
        <div className="relative">
          {/* Desktop horizontal connecting line spanning cleanly from marker 1 to marker 2 */}
          <div
            className="pointer-events-none absolute left-[22px] right-[calc(50%-14px)] top-[22px] hidden h-px bg-gradient-to-r from-accent/60 via-accent-border to-slate-200 md:block"
            aria-hidden="true"
          />

          <div className="grid gap-6 md:grid-cols-2">
            {ACHIEVEMENTS.map((item, idx) => (
              <div key={item.id} className="relative">
                {/* Timeline Year Marker */}
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 shadow-sm ${
                      idx === 0
                        ? 'border-accent bg-accent text-white'
                        : 'border-accent-border bg-white text-accent'
                    }`}
                  >
                    <Trophy className="h-[18px] w-[18px]" />
                  </div>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-semibold tracking-wider text-ink shadow-sm">
                    {item.year}
                  </span>
                </div>

                {/* Prominent Achievement Card */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-border hover:shadow-card-hover sm:p-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-accent-border/80 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                      {item.badge}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                      Hackathon
                    </span>
                  </div>

                  <h3 className="text-[1.25rem] font-semibold tracking-tight text-ink">
                    {item.event}
                  </h3>

                  <div className="mt-5 grid gap-3.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-500">
                        Project
                      </p>
                      <p className="mt-1 text-[14.5px] font-semibold text-ink">
                        {item.project}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-500">
                        Recognition
                      </p>
                      <p className="mt-1 text-[14.5px] font-medium text-slate-700">
                        {item.recognition}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
