import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  id: ProjectItem['id'];
  compact?: boolean;
  showBadge?: boolean;
}

/**
 * Minimal, editorial abstract geometric graphics for each project card.
 * Designed as understated product-architecture illustrations with no fabricated data.
 */
export function ProjectVisual({ id, compact = false, showBadge = true }: ProjectVisualProps) {
  const heightClass = compact ? 'h-32' : 'h-44';

  if (id === 'algoplay') {
    return (
      <div className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50`}>
        <svg
          viewBox="0 0 360 176"
          className="h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="grid-algo" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#CBD5E1" strokeOpacity="0.4" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="360" height="176" fill="url(#grid-algo)" />

          {/* Connecting learning path */}
          <path
            d="M 68 118 C 110 118, 118 58, 168 58 C 218 58, 224 114, 290 114"
            fill="none"
            stroke="#2563EB"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* Step modules */}
          <g transform="translate(46, 94)">
            <rect width="48" height="48" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="9" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
            <circle cx="24" cy="24" r="3" fill="#2563EB" />
          </g>

          <g transform="translate(144, 34)">
            <rect width="54" height="54" rx="14" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
            <rect x="14" y="16" width="26" height="4" rx="2" fill="#2563EB" />
            <rect x="14" y="25" width="18" height="4" rx="2" fill="#94A3B8" fillOpacity="0.6" />
            <rect x="14" y="34" width="22" height="4" rx="2" fill="#CBD5E1" />
          </g>

          <g transform="translate(262, 88)">
            <rect width="52" height="52" rx="12" fill="#0F172A" />
            <path d="M18 26l5 5 11-11" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Subtle satellite nodes */}
          <circle cx="114" cy="84" r="3" fill="#4338CA" fillOpacity="0.4" />
          <circle cx="232" cy="72" r="3.5" fill="#2563EB" fillOpacity="0.35" />
          <circle cx="96" cy="48" r="2.5" fill="#94A3B8" fillOpacity="0.5" />
        </svg>
        {showBadge && (
          <span className="absolute right-3.5 top-3 rounded-md border border-blue-200/80 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent shadow-sm">
            SIH 2025
          </span>
        )}
      </div>
    );
  }

  // JenSeva — Smart Municipal Complaint Management System
  return (
    <div className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100/80`}>
      <svg
        viewBox="0 0 360 176"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="grid-civic" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#CBD5E1" strokeOpacity="0.42" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="360" height="176" fill="url(#grid-civic)" />

        {/* Civic routing grid lines */}
        <line x1="72" y1="54" x2="180" y2="88" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="286" y1="52" x2="180" y2="88" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="94" y1="132" x2="180" y2="88" stroke="#2563EB" strokeOpacity="0.4" strokeWidth="1.4" />
        <line x1="266" y1="130" x2="180" y2="88" stroke="#2563EB" strokeOpacity="0.4" strokeWidth="1.4" />

        {/* Outer civic endpoint nodes */}
        <g transform="translate(56, 38)">
          <rect width="32" height="32" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="4" fill="#64748B" />
        </g>
        <g transform="translate(270, 36)">
          <rect width="32" height="32" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="4" fill="#64748B" />
        </g>
        <g transform="translate(78, 116)">
          <rect width="32" height="32" rx="8" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="4" fill="#2563EB" />
        </g>
        <g transform="translate(250, 114)">
          <rect width="32" height="32" rx="8" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="4" fill="#4338CA" />
        </g>

        {/* Central municipal hub */}
        <circle cx="180" cy="88" r="42" fill="#EFF6FF" fillOpacity="0.7" stroke="#BFDBFE" strokeWidth="1" />
        <g transform="translate(154, 62)">
          <rect width="52" height="52" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="14" y="24" width="24" height="14" rx="2" fill="none" stroke="#0F172A" strokeWidth="1.6" />
          <path d="M12 24l14-10 14 10" fill="none" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="21" y1="30" x2="21" y2="38" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="31" y1="30" x2="31" y2="38" stroke="#0F172A" strokeWidth="1.5" />
        </g>
      </svg>
      {showBadge && (
        <span className="absolute right-3.5 top-3 rounded-md border border-slate-200 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-700 shadow-sm">
          GVMC
        </span>
      )}
    </div>
  );
}
