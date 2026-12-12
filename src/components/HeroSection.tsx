import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText, User } from 'lucide-react';
import { PROFILE, SUMMARY_HIGHLIGHTS } from '../data/portfolioData';
import { EASE_CURVE, WordReveal } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenCv: () => void;
}

const TOP_BAR_ACCENTS = {
  blue: 'from-blue-700 via-blue-500 to-sky-400',
  emerald: 'from-teal-600 via-emerald-500 to-teal-400',
  amber: 'from-amber-600 via-orange-500 to-amber-400',
  cyan: 'from-blue-700 via-teal-500 to-cyan-400',
} as const;

const VALUE_ACCENTS = {
  blue: 'text-blue-700',
  emerald: 'text-teal-700',
  amber: 'text-amber-700',
  cyan: 'text-slate-900',
} as const;

export function HeroSection({ onOpenCv }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="overview" className="relative pt-6 pb-8 sm:pt-10 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Dark Obsidian Split Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_CURVE }}
          className="glossy-sweep relative overflow-hidden rounded-[26px] sm:rounded-[34px] border border-slate-200/80 bg-[#060912] text-white shadow-[0_32px_72px_-24px_rgba(11,18,32,0.34)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch lg:min-h-[540px]">
            {/* Left Typographic Column */}
            <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:px-12 lg:py-14">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.05, ease: EASE_CURVE }}
                className="font-mono mb-4 flex flex-wrap items-center gap-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-amber-300"
              >
                <span className="text-amber-300">{PROFILE.shortRole}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-emerald-300">{PROFILE.organization}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-slate-300">{PROFILE.location}</span>
              </motion.div>

              <h1
                className="text-4xl font-extrabold tracking-[-0.035em] leading-[1.06] text-white sm:text-5xl lg:text-[54px]"
                style={{ textWrap: 'balance' }}
              >
                <WordReveal
                  text={PROFILE.heroHeadlinePrefix}
                  accentText={PROFILE.heroHeadlineAccent}
                  accentClassName="bg-gradient-to-r from-teal-300 via-emerald-300 to-amber-300 bg-clip-text text-transparent"
                  immediate
                  baseDelay={0.08}
                  stagger={0.055}
                />
              </h1>

              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.34, ease: EASE_CURVE }}
                className="mt-5 h-[3px] w-28 origin-left rounded-full bg-gradient-to-r from-blue-400 via-teal-400 to-amber-400"
              />

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: EASE_CURVE }}
                className="mt-5 max-w-[46ch] text-sm sm:text-[15px] leading-relaxed text-slate-200"
              >
                {PROFILE.summary}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.38, ease: EASE_CURVE }}
                className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={handleScrollToContact}
                  className="glossy-sweep inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-teal-600 to-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(13,148,136,0.6)] hover:brightness-110 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/12 px-5 py-3 text-sm font-semibold text-white hover:bg-white/22 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <FileText className="h-4 w-4 text-slate-300" />
                  <span>View Full CV</span>
                </button>
              </motion.div>
            </div>

            {/* Right Portrait Column */}
            <div className="relative min-h-[340px] overflow-hidden bg-gradient-to-b from-slate-200 to-slate-300 sm:min-h-[420px] lg:col-span-5 lg:min-h-full">
              {!imageError ? (
                <>
                  <motion.img
                    src={PROFILE.photoUrl}
                    alt={`${PROFILE.name} — ${PROFILE.title}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    initial={{ scale: 1.05, opacity: 0.88 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.75, ease: EASE_CURVE }}
                    className="h-full w-full object-cover object-[76%_12%] sm:object-top"
                  />
                  {/* Subtle edge blend on desktop so portrait merges into dark left canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060912] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#060912] lg:via-[#060912]/25 lg:to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-slate-800 p-8 text-center text-slate-300">
                  <User className="mb-3 h-14 w-14 text-slate-400" />
                  <p className="text-base font-semibold text-white">{PROFILE.name}</p>
                  <p className="mt-1 text-xs text-slate-400">{PROFILE.title}</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* 4-Column Summary Strip Below Hero */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUMMARY_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.08 + idx * 0.07, ease: EASE_CURVE }}
              className="h-full"
            >
              <div className="crisp-card card-accent-glow glossy-sweep relative h-full overflow-hidden rounded-[24px] p-5">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${TOP_BAR_ACCENTS[item.accentColor]}`}
                />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  {item.label}
                </p>
                <p
                  className={`mt-2 font-display text-2xl font-extrabold tracking-tight tabular-nums ${VALUE_ACCENTS[item.accentColor]}`}
                >
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-slate-700">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
