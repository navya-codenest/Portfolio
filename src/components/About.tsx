import { BookOpen, Calendar, GraduationCap, Award } from 'lucide-react';
import { ABOUT_PARAGRAPHS, CORE_VALUES, PROFILE } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="border-b border-slate-200/70 bg-surface-soft py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-container px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="01"
          label="About"
          title="About Me"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Authentic Introduction */}
          <div className="space-y-4 lg:col-span-7">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className={`leading-[1.78] ${
                  idx === 0
                    ? 'text-[1.075rem] font-medium text-ink'
                    : 'text-[0.98rem] text-slate-600'
                }`}
              >
                {paragraph}
              </p>
            ))}

            {/* Core Working Principles */}
            <div className="grid gap-3.5 pt-6 sm:grid-cols-2">
              {CORE_VALUES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-slate-300"
                >
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Academic Summary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-sm font-semibold tracking-tight text-ink">
                  Academic Profile
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                  Verified Info
                </span>
              </div>

              <dl className="divide-y divide-slate-100">
                <div className="flex items-start gap-3.5 py-4 first:pt-1">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-500">
                      Degree
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-semibold text-ink">
                      {PROFILE.degreeShort}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-500">
                      Institution
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-semibold leading-snug text-ink">
                      {PROFILE.institution}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-500">
                      Graduation
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-semibold text-ink">
                      {PROFILE.graduationYear}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4 last:pb-1">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-500">
                      CGPA
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-semibold text-ink">
                      {PROFILE.cgpa}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
