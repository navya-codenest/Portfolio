import { Code2, Globe, Layers, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

const ICON_MAP: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  layers: Layers,
  wrench: Wrench,
};

export function Skills() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="skills" className="border-b border-slate-200/70 bg-white py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-container px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="02"
          label="Capabilities"
          title="Technical Skills"
          description="Core languages, web technologies, foundational computer science concepts, and development tools I work with."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <div
                key={category.id}
                className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card transition-all duration-200 hover:border-accent-border hover:shadow-card-hover sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-surface-soft text-slate-700 transition-colors group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-[1.05rem] font-semibold tracking-tight text-ink">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-lg border border-slate-200/90 bg-surface-soft px-3.5 py-2 text-[13.5px] font-medium text-ink transition-colors hover:border-slate-300 hover:bg-slate-100/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
