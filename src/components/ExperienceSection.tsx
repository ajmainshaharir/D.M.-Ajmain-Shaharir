import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  type ExperienceDomain,
} from '../data/portfolioData';
import { filterExperienceDeliverables } from '../utils/portfolioFilters';
import { EASE_CURVE, RevealBlock, WordReveal } from './MotionPrimitives';

const EXP_TABS: { id: ExperienceDomain; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'operations', label: 'Operations' },
  { id: 'monitoring', label: 'Monitoring' },
  { id: 'governance', label: 'Governance' },
];

const CARD_TOP_BORDER = {
  blue: 'from-blue-700 via-blue-500 to-sky-400',
  emerald: 'from-teal-600 via-emerald-500 to-teal-400',
} as const;

const COMPANY_TEXT = {
  blue: 'text-blue-700',
  emerald: 'text-emerald-700',
} as const;

const INDEX_TEXT = {
  blue: 'text-blue-700',
  emerald: 'text-emerald-700',
} as const;

export function ExperienceSection() {
  const [selectedDomain, setSelectedDomain] = useState<ExperienceDomain>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="experience" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <RevealBlock>
              <p className="font-mono text-xs font-semibold tracking-wider text-blue-700 tabular-nums">
                03 · Experience Timeline
              </p>
            </RevealBlock>
            <h2
              className="mt-2 max-w-2xl text-3xl font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0B1220] sm:text-4xl lg:text-[42px]"
              style={{ textWrap: 'balance' }}
            >
              <WordReveal
                text="Proven Execution in"
                accentText="Corporate & Project Roles."
                accentClassName="bg-gradient-to-r from-blue-700 via-teal-600 to-amber-600 bg-clip-text text-transparent"
              />
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter experience deliverables"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xs self-start lg:self-auto"
          >
            {EXP_TABS.map((tab) => {
              const isSelected = selectedDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedDomain(tab.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected ? 'text-white' : 'text-slate-700 hover:text-[#0B1220]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="exp-tab-indicator"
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

        {/* Experience Cards */}
        <div className="mt-8 space-y-6">
          {EXPERIENCE_TIMELINE.map((exp, expIdx) => {
            const filteredItems = filterExperienceDeliverables(exp, selectedDomain);
            const isExpanded = Boolean(expandedIds[exp.id]);
            const visibleItems = isExpanded ? filteredItems : filteredItems.slice(0, 4);
            const canExpand = filteredItems.length > 4;

            return (
              <motion.div
                key={exp.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: expIdx * 0.1, ease: EASE_CURVE }}
              >
                <article className="crisp-card card-accent-glow glossy-sweep relative overflow-hidden rounded-[24px] p-6 sm:p-8">
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.75, delay: expIdx * 0.1 + 0.1, ease: EASE_CURVE }}
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r ${CARD_TOP_BORDER[exp.accentColor]}`}
                  />

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, delay: expIdx * 0.1 + 0.08, ease: EASE_CURVE }}
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                          {exp.period}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-700">{exp.employmentType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.location}</span>
                      </div>

                      <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                        {exp.role} at{' '}
                        <span className={COMPANY_TEXT[exp.accentColor]}>{exp.company}</span>
                      </h3>

                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                        {exp.summary}
                      </p>
                    </motion.div>

                    {canExpand && (
                      <button
                        type="button"
                        onClick={() => toggleExpanded(exp.id)}
                        aria-expanded={isExpanded}
                        className="glossy-sweep inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <span>
                          {isExpanded ? 'Show Fewer' : `Show All (${filteredItems.length})`}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Deliverables 2-column grid */}
                  <motion.div
                    layout
                    className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-slate-100 pt-6 md:grid-cols-2"
                  >
                    <AnimatePresence mode="popLayout">
                      {visibleItems.map((item, index) => (
                        <motion.div
                          key={item.text}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          viewport={{ once: true, amount: 'some' }}
                          whileHover={{ x: 3 }}
                          transition={{
                            duration: 0.35,
                            delay: Math.min(index * 0.045, 0.24),
                            ease: EASE_CURVE,
                          }}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#0B1220]"
                        >
                          <span
                            className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${INDEX_TEXT[exp.accentColor]}`}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <p className="text-sm leading-relaxed text-slate-700">{item.text}</p>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
