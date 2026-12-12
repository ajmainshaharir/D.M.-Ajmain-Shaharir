import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioFilters';
import { EASE_CURVE, RevealBlock, WordReveal } from './MotionPrimitives';

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'government', label: 'Government' },
  { id: 'monitoring', label: 'Monitoring' },
  { id: 'operations', label: 'Operations' },
];

const CARD_TOP_ACCENT = {
  blue: 'from-blue-700 via-blue-500 to-sky-400',
  emerald: 'from-teal-600 via-emerald-500 to-teal-400',
  amber: 'from-amber-600 via-orange-500 to-amber-400',
  cyan: 'from-sky-500 via-blue-500 to-cyan-400',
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
            <RevealBlock>
              <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 tabular-nums">
                01 · Projects & Operational Scope
              </p>
            </RevealBlock>
            <h2
              className="mt-2 max-w-2xl text-3xl font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0B1220] sm:text-4xl lg:text-[42px]"
              style={{ textWrap: 'balance' }}
            >
              <WordReveal
                text="Structured Execution Across Government &"
                accentText="Corporate Operations."
                accentClassName="bg-gradient-to-r from-blue-700 via-teal-600 to-amber-600 bg-clip-text text-transparent"
              />
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xs self-start lg:self-auto"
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
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected ? 'text-white' : 'text-slate-700 hover:text-[#0B1220]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-tab-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-700 to-teal-600 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Bento Grid: Project Cards + Operational Architecture Panel */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          <motion.div
            layout
            className="grid grid-cols-1 content-start gap-5 sm:grid-cols-2 lg:col-span-8"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE_CURVE }}
                  className="h-full"
                >
                  <article className="crisp-card card-accent-glow glossy-sweep group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-6">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${CARD_TOP_ACCENT[project.accentColor]}`}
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
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        <span>Inspect Scope</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </article>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Right Architecture Companion Panel */}
          <RevealBlock delay={0.12} className="lg:col-span-4 h-full">
            <aside className="crisp-card card-accent-glow glossy-sweep relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-700 via-emerald-500 to-amber-500"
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

                {/* Animated Custom SVG Workflow Visualization matching reference */}
                <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/40 p-3">
                  <svg
                    viewBox="0 0 360 150"
                    fill="none"
                    className="h-36 w-full select-none"
                    role="img"
                    aria-label="Operational workflow coordination diagram"
                  >
                    <defs>
                      <linearGradient
                        id="workflowGradA"
                        x1="0"
                        y1="0"
                        x2="360"
                        y2="150"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.35" />
                        <stop offset="50%" stopColor="#0D9488" stopOpacity="0.92" />
                        <stop offset="100%" stopColor="#D97706" stopOpacity="0.7" />
                      </linearGradient>
                      <linearGradient
                        id="workflowGradB"
                        x1="0"
                        y1="120"
                        x2="360"
                        y2="30"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#0D9488" stopOpacity="0.3" />
                        <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.88" />
                        <stop offset="100%" stopColor="#10B981" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>

                    {/* Subtle dashed guide lines */}
                    <line
                      x1="20"
                      y1="45"
                      x2="340"
                      y2="45"
                      stroke="#CBD5E1"
                      strokeOpacity="0.55"
                      strokeDasharray="3 5"
                    />
                    <line
                      x1="20"
                      y1="105"
                      x2="340"
                      y2="105"
                      stroke="#CBD5E1"
                      strokeOpacity="0.55"
                      strokeDasharray="3 5"
                    />

                    {/* Primary & Secondary Bezier workflow curves */}
                    <motion.path
                      d="M 28 106 C 100 106, 128 38, 180 42 C 232 46, 260 106, 332 46"
                      stroke="url(#workflowGradA)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 1.15, ease: EASE_CURVE }}
                    />
                    <motion.path
                      d="M 28 48 C 96 48, 134 114, 186 106 C 238 98, 268 48, 332 104"
                      stroke="url(#workflowGradB)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 1.25, delay: 0.15, ease: EASE_CURVE }}
                    />

                    {/* Traveling motion dots gliding smoothly along both Bezier paths */}
                    <circle r="3.6" fill="#0D9488">
                      <animateMotion
                        dur="3.4s"
                        repeatCount="indefinite"
                        path="M 28 106 C 100 106, 128 38, 180 42 C 232 46, 260 106, 332 46"
                      />
                    </circle>
                    <circle r="3.2" fill="#D97706">
                      <animateMotion
                        dur="4.2s"
                        begin="1.1s"
                        repeatCount="indefinite"
                        path="M 28 48 C 96 48, 134 114, 186 106 C 238 98, 268 48, 332 104"
                      />
                    </circle>

                    {/* 6 Concentric pulsing workflow nodes */}
                    {[
                      { cx: 28, cy: 106, color: '#1D4ED8', delay: 0 },
                      { cx: 28, cy: 48, color: '#0D9488', delay: 0.35 },
                      { cx: 180, cy: 42, color: '#1D4ED8', delay: 0.7 },
                      { cx: 186, cy: 106, color: '#D97706', delay: 1.05 },
                      { cx: 332, cy: 46, color: '#059669', delay: 1.4 },
                      { cx: 332, cy: 104, color: '#0D9488', delay: 1.75 },
                    ].map((node) => (
                      <g key={`${node.cx}-${node.cy}`}>
                        <motion.circle
                          cx={node.cx}
                          cy={node.cy}
                          r="10"
                          fill={node.color}
                          opacity="0.12"
                          style={{ transformOrigin: '50% 50%', transformBox: 'fill-box' }}
                          animate={{ scale: [0.9, 1.24, 0.9] }}
                          transition={{
                            duration: 2.6,
                            delay: node.delay,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r="4.3"
                          fill="#FFFFFF"
                          stroke={node.color}
                          strokeWidth="2.3"
                        />
                      </g>
                    ))}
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
          </RevealBlock>
        </div>
      </div>

      {/* Project Scope Inspection Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 sm:p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: EASE_CURVE }}
              className="relative w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-slate-950 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="h-4 w-4" />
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
