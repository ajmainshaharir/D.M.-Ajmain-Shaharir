import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioFilters';

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'government', label: 'Government' },
  { id: 'monitoring', label: 'Monitoring' },
  { id: 'operations', label: 'Operations' },
];

const CARD_TOP_ACCENT = {
  blue: 'from-blue-600 to-cyan-400',
  emerald: 'from-emerald-600 to-teal-400',
  amber: 'from-amber-500 to-orange-400',
  cyan: 'from-sky-500 to-blue-500',
} as const;

const LABEL_COLOR = {
  blue: 'text-blue-700',
  emerald: 'text-emerald-700',
  amber: 'text-amber-700',
  cyan: 'text-sky-700',
} as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const visibleProjects = filterProjects(PROJECTS, selectedCategory);

  return (
    <section id="projects" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 tabular-nums">
              01 · Projects & Operational Scope
            </p>
            <h2
              className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Structured Execution Across Government &{' '}
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                Corporate Operations.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs self-start lg:self-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Bento Grid: Project Cards + Operational Architecture Panel */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          <div className="grid grid-cols-1 content-start gap-5 sm:grid-cols-2 lg:col-span-8">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${CARD_TOP_ACCENT[project.accentColor]}`}
                />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`text-xs font-semibold ${LABEL_COLOR[project.accentColor]}`}>
                      {project.categoryLabel}
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      {project.index}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {project.organization} · {project.status}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500 truncate max-w-[180px]">
                    {project.tools.slice(0, 2).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                  >
                    <span>Inspect Scope</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Right Architecture Companion Panel */}
          <aside className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-4">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-600 via-emerald-500 to-amber-500"
            />
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Operational Workflow</h3>
                  <p className="text-xs text-slate-500">Dhaka, Bangladesh · Enterprise & Govt.</p>
                </div>
              </div>

              {/* Clean Custom SVG Workflow Visualization */}
              <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <svg
                  viewBox="0 0 280 110"
                  className="h-28 w-full"
                  role="img"
                  aria-label="Project monitoring and branch liaison workflow diagram"
                >
                  <defs>
                    <linearGradient id="flowLineA" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="50%" stopColor="#059669" />
                      <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                    <linearGradient id="flowLineB" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#059669" />
                      <stop offset="100%" stopColor="#2563EB" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 24 32 C 84 32, 92 78, 140 78 C 188 78, 196 32, 256 32"
                    fill="none"
                    stroke="url(#flowLineA)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 24 78 C 84 78, 92 32, 140 32 C 188 32, 196 78, 256 78"
                    fill="none"
                    stroke="url(#flowLineB)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeOpacity="0.65"
                  />
                  <circle cx="24" cy="32" r="5" fill="#2563EB" />
                  <circle cx="24" cy="78" r="5" fill="#059669" />
                  <circle cx="140" cy="32" r="5.5" fill="#059669" />
                  <circle cx="140" cy="78" r="5.5" fill="#D97706" />
                  <circle cx="256" cy="32" r="5" fill="#D97706" />
                  <circle cx="256" cy="78" r="5" fill="#2563EB" />
                  <text x="16" y="16" fontSize="9" fill="#475569" fontWeight="600">
                    Planning
                  </text>
                  <text x="115" y="16" fontSize="9" fill="#475569" fontWeight="600">
                    Monitoring
                  </text>
                  <text x="218" y="16" fontSize="9" fill="#475569" fontWeight="600">
                    Compliance
                  </text>
                </svg>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600">
                Connecting MS Project milestone tracking, budget variance control, branch policy
                compliance, and head-office reporting so teams execute on schedule with full
                documentation clarity.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-slate-400">
                  Primary Stack
                </p>
                <p className="mt-1 text-xs font-bold text-slate-900">
                  MS Project · MS Excel
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-slate-400">
                  Focus Area
                </p>
                <p className="mt-1 text-xs font-bold text-emerald-700">
                  Ops & DYD-48 Support
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Project Scope Inspection Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-semibold text-blue-700">
              {activeProject.categoryLabel} · {activeProject.status}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 pr-8 text-2xl font-bold tracking-tight text-slate-900"
            >
              {activeProject.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-500">
              {activeProject.organization}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {activeProject.summary}
            </p>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <h4 className="text-xs font-semibold tracking-wider text-slate-500">
                Key Deliverables & Activities
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeProject.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Core Tools & Disciplines: </span>
                {activeProject.tools.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
