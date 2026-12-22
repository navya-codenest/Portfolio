import { ArrowRight, Github, GraduationCap, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-white pt-[68px]"
    >
      {/* Subtle architectural background grid */}
      <div
        className="hero-grid-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      {/* Ultra-subtle radial accent wash */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.06)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-container px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Editorial Identity */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-[11.5px] font-medium tracking-wide text-slate-700">
                {PROFILE.role}
              </span>
            </div>

            <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
              {PROFILE.displayName}
            </p>

            <h1 className="text-[2.5rem] font-bold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[3.35rem] lg:text-[3.65rem]">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-xl text-[1.05rem] leading-[1.7] text-slate-600 sm:text-[1.1rem]">
              {PROFILE.intro}
            </p>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-accent"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-ink shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50"
              >
                <span>Get In Touch</span>
              </a>
            </div>

            {/* Compact Social Links */}
            <div className="mt-8 flex items-center gap-3 pt-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                Profiles
              </span>
              <span className="h-px w-6 bg-slate-200" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile of Navya Rajan"
                  title="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-all hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile of Navya Rajan"
                  title="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-all hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send an email to Navya Rajan"
                  title="Email"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-all hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Typography-Based Academic & Engineering Snapshot */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink font-mono text-sm font-semibold tracking-tight text-white">
                    {PROFILE.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{PROFILE.name}</p>
                    <p className="font-mono text-[11.5px] text-slate-500">
                      {PROFILE.degreeShort} | {PROFILE.graduationYear}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-1 font-mono text-[10.5px] font-medium text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  SDE Track
                </span>
              </div>

              <dl className="mt-5 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
                    Focus
                  </dt>
                  <dd className="text-right text-sm font-medium text-ink">
                    {PROFILE.role}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
                    <GraduationCap className="h-3.5 w-3.5 text-slate-400" />
                    <span>Institution</span>
                  </dt>
                  <dd className="max-w-[240px] text-right text-sm font-medium leading-snug text-ink">
                    {PROFILE.institution}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl border border-slate-100 bg-surface-soft p-3.5">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-500">
                      Program
                    </dt>
                    <dd className="mt-1 text-base font-semibold tracking-tight text-ink">
                      {PROFILE.degreeShort}
                    </dd>
                    <dd className="mt-0.5 font-mono text-[11px] text-slate-500">
                      Class of {PROFILE.graduationYear}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-accent-border/70 bg-accent-soft/60 p-3.5">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent">
                      Academic CGPA
                    </dt>
                    <dd className="mt-1 text-base font-semibold tracking-tight text-ink">
                      {PROFILE.cgpa}
                    </dd>
                    <dd className="mt-0.5 font-mono text-[11px] text-slate-600">
                      Undergraduate
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 font-mono text-[11px] text-slate-500">
                <span>SIH College-Level: 2025 &amp; 2026</span>
                <span className="text-accent">Intermediate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
