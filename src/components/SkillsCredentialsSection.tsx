import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, GraduationCap, Languages, Mail, Phone, Users } from 'lucide-react';
import {
  EDUCATION,
  LANGUAGES,
  REFERENCES,
  SKILL_CLUSTERS,
  TRAINING,
  type SkillDomain,
} from '../data/portfolioData';
import { filterSkillClusters } from '../utils/portfolioFilters';
import { EASE_CURVE, RevealBlock, WordReveal } from './MotionPrimitives';

const SKILL_TABS: { id: SkillDomain; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'operations', label: 'Operations' },
  { id: 'monitoring', label: 'Monitoring' },
  { id: 'leadership', label: 'Leadership' },
];

const CLUSTER_TOP_BORDER = {
  blue: 'from-blue-700 via-blue-500 to-sky-400',
  emerald: 'from-teal-600 via-emerald-500 to-teal-400',
  amber: 'from-amber-600 via-orange-500 to-amber-400',
} as const;

const CLUSTER_LABEL_TEXT = {
  blue: 'text-blue-700',
  emerald: 'text-emerald-700',
  amber: 'text-amber-700',
} as const;

export function SkillsCredentialsSection() {
  const [selectedDomain, setSelectedDomain] = useState<SkillDomain>('all');

  const visibleClusters = filterSkillClusters(SKILL_CLUSTERS, selectedDomain);

  return (
    <section id="skills" className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <RevealBlock>
              <p className="font-mono text-xs font-semibold tracking-wider text-emerald-700 tabular-nums">
                02 · Skills, Education & Training
              </p>
            </RevealBlock>
            <h2
              className="mt-2 max-w-2xl text-3xl font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0B1220] sm:text-4xl lg:text-[42px]"
              style={{ textWrap: 'balance' }}
            >
              <WordReveal
                text="Core Capabilities Across Operations,"
                accentText="Monitoring & Governance."
                accentClassName="bg-gradient-to-r from-blue-700 via-teal-600 to-amber-600 bg-clip-text text-transparent"
              />
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter core skills"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xs self-start lg:self-auto"
          >
            {SKILL_TABS.map((tab) => {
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
                      layoutId="skills-tab-indicator"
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

        {/* Skills Cluster Grid */}
        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleClusters.map((cluster, idx) => (
              <motion.div
                key={cluster.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE_CURVE }}
                className="h-full"
              >
                <div className="crisp-card card-accent-glow glossy-sweep group relative h-full overflow-hidden rounded-[24px] p-6">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${CLUSTER_TOP_BORDER[cluster.accentColor]}`}
                  />
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${CLUSTER_LABEL_TEXT[cluster.accentColor]}`}>
                      {cluster.domainLabel}
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {cluster.items.length} capabilities
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900">
                    {cluster.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {cluster.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {cluster.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm font-medium text-slate-700 transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-teal-500/80 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Education, Training, Languages & References Row */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Education & Training Panel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, delay: 0.05, ease: EASE_CURVE }}
            className="lg:col-span-7 h-full"
          >
            <div className="crisp-card card-accent-glow glossy-sweep group relative h-full overflow-hidden rounded-[24px] p-6 sm:p-8">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.7, delay: 0.12, ease: EASE_CURVE }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-blue-700 to-emerald-500"
              />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Education & Training</h3>
                  <p className="text-xs text-slate-500">
                    Academic Engineering Foundation & Capacity Building
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.42, delay: 0.12, ease: EASE_CURVE }}
                  whileHover={{ x: 3 }}
                  className="border-b border-slate-100 pb-5 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-700 tabular-nums">
                      {EDUCATION.period}
                    </span>
                    <span>{EDUCATION.instruction}</span>
                  </div>
                  <h4 className="mt-1.5 text-base font-bold text-slate-900">{EDUCATION.degree}</h4>
                  <p className="mt-1 text-sm text-slate-600">{EDUCATION.institution}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.42, delay: 0.2, ease: EASE_CURVE }}
                  whileHover={{ x: 3 }}
                  className="border-b border-slate-100 pb-5 transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                    <Award className="h-3.5 w-3.5" />
                    <span>{TRAINING.provider}</span>
                  </div>
                  <h4 className="mt-1.5 text-base font-bold text-slate-900">{TRAINING.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{TRAINING.detail}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: 0.28, ease: EASE_CURVE }}
                  className="flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Languages className="h-4 w-4 text-slate-500" />
                    <span>Languages</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                    {LANGUAGES.map((lang, idx) => (
                      <div key={lang.language} className="flex items-center gap-3">
                        <span>
                          <span className="font-semibold text-slate-900">{lang.language}</span> —{' '}
                          {lang.proficiency}
                        </span>
                        {idx < LANGUAGES.length - 1 && (
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* References Panel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, delay: 0.14, ease: EASE_CURVE }}
            className="lg:col-span-5 h-full"
          >
            <div className="crisp-card card-accent-glow glossy-sweep group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-8">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.7, delay: 0.2, ease: EASE_CURVE }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-amber-500 to-blue-700"
              />
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Professional References</h3>
                    <p className="text-xs text-slate-500">Industry & Academic Endorsements</p>
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  {REFERENCES.map((refPerson, idx) => (
                    <motion.div
                      key={refPerson.email}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.42,
                        delay: 0.16 + idx * 0.1,
                        ease: EASE_CURVE,
                      }}
                      whileHover={{ x: 3 }}
                      className={idx < REFERENCES.length - 1 ? 'border-b border-slate-100 pb-5' : ''}
                    >
                      <h4 className="text-base font-bold text-slate-900">{refPerson.name}</h4>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {refPerson.role} · {refPerson.organization}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600">
                        <a
                          href={`tel:${refPerson.phone.replace(/[^+\d]/g, '')}`}
                          className="inline-flex items-center gap-1.5 font-mono hover:text-blue-700 transition-colors tabular-nums"
                        >
                          <Phone className="h-3.5 w-3.5 text-slate-400" />
                          <span>{refPerson.phone}</span>
                        </a>
                        <a
                          href={`mailto:${refPerson.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors"
                        >
                          <Mail className="h-3.5 w-3.5 text-slate-400" />
                          <span>{refPerson.email}</span>
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: 0.34, ease: EASE_CURVE }}
                className="mt-6 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500"
              >
                Combining a Computer Science & Engineering degree from BUBT with hands-on project
                monitoring and branch administration in Dhaka.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
