interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2.5">
        <span className="font-mono text-xs font-medium tracking-wider text-accent">
          {index}
        </span>
        <span className="h-px w-6 bg-slate-300" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          {label}
        </span>
      </div>
      <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-[2.125rem] sm:leading-[1.2]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
    </div>
  );
}
