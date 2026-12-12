import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, ExternalLink, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE_TIMELINE,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  REFERENCES,
  SKILL_CLUSTERS,
  TRAINING,
} from '../data/portfolioData';
import { EASE_CURVE } from './MotionPrimitives';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const allCoreSkills = SKILL_CLUSTERS.flatMap((c) => c.items);
  const dydProject = PROJECTS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: EASE_CURVE }}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 sm:px-8">
              <div>
                <h2 id="cv-modal-title" className="text-lg font-bold text-slate-900">
                  Curriculum Vitae — {PROFILE.name}
                </h2>
                <p className="text-xs text-slate-500">
                  {PROFILE.title} · {PROFILE.location}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.cvPdfUrl}
                  download="D.M._Ajmain_Shaharir_CV.pdf"
                  className="glossy-sweep inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2 text-xs font-semibold text-white hover:brightness-105 transition-all whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={PROFILE.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:text-slate-950 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable CV Body */}
            <div className="overflow-y-auto px-6 py-6 text-sm text-slate-700 sm:px-8 space-y-6">
              {/* Contact Header */}
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-xl font-extrabold text-slate-900">{PROFILE.name}</h3>
                <p className="text-sm font-medium text-blue-700">{PROFILE.title}</p>
                <p className="mt-1.5 text-xs text-slate-600">
                  {PROFILE.location} | {PROFILE.phone} | {PROFILE.email} | linkedin.com/in/{PROFILE.linkedinHandle}
                </p>
              </div>

              {/* Summary */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Professional Summary
                </h4>
                <p className="mt-2 leading-relaxed text-slate-700">{PROFILE.summary}</p>
              </div>

              {/* Core Skills */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Core Skills
                </h4>
                <p className="mt-2 leading-relaxed text-slate-700">
                  {allCoreSkills.join(' · ')}
                </p>
              </div>

              {/* Experience */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Professional Experience
                </h4>
                <div className="mt-3 space-y-5">
                  {EXPERIENCE_TIMELINE.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-bold text-slate-900">
                          {exp.role} — {exp.company}
                        </p>
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
                        {exp.deliverables.map((d) => (
                          <li key={d.text}>{d.text}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlighted Government Project */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Key Project
                </h4>
                <div className="mt-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-slate-900">
                      {dydProject.title} — {dydProject.organization}
                    </p>
                    <span className="text-xs font-medium text-emerald-700">{dydProject.status}</span>
                  </div>
                  <p className="mt-1 text-slate-700">{dydProject.summary}</p>
                </div>
              </div>

              {/* Education & Training */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 border-t border-slate-200 pt-5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Education
                  </h4>
                  <p className="mt-2 font-bold text-slate-900">{EDUCATION.degree}</p>
                  <p className="text-slate-600">{EDUCATION.institution}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {EDUCATION.period} · {EDUCATION.instruction}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    Training & Languages
                  </h4>
                  <p className="mt-2 font-bold text-slate-900">{TRAINING.provider}</p>
                  <p className="text-slate-600">{TRAINING.title}</p>
                  <p className="mt-2 text-xs text-slate-600">
                    Languages: {LANGUAGES.map((l) => `${l.language} (${l.proficiency})`).join(' · ')}
                  </p>
                </div>
              </div>

              {/* References */}
              <div className="border-t border-slate-200 pt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  References
                </h4>
                <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {REFERENCES.map((r) => (
                    <div key={r.email} className="text-xs text-slate-600">
                      <p className="font-bold text-slate-900">{r.name}</p>
                      <p>
                        {r.role}, {r.organization}
                      </p>
                      <p className="mt-0.5 font-mono tabular-nums">
                        {r.phone} · {r.email}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
