import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText, User } from 'lucide-react';
import { PROFILE, SUMMARY_HIGHLIGHTS } from '../data/portfolioData';
import { EASE_CURVE, WordReveal } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenCv: () => void;
}

const TOP_BAR_ACCENTS = {
  blue: 'from-blue-600 to-blue-400',
  emerald: 'from-emerald-600 to-teal-400',
  amber: 'from-amber-500 to-orange-400',
  cyan: 'from-sky-500 to-cyan-400',
} as const;

const VALUE_ACCENTS = {
  blue: 'text-blue-600',
  emerald: 'text-emerald-600',
  amber: 'text-amber-600',
  cyan: 'text-slate-900',
} as const;

export function HeroSection({ onOpenCv }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="overview" className="pt-8 pb-6 sm:pt-10 sm:pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Dark Obsidian Split Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_CURVE }}
          className="glossy-sweep relative overflow-hidden rounded-3xl bg-[#07111E] text-white shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
            {/* Left Typographic Column */}
            <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:px-12 lg:py-14">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05, ease: EASE_CURVE }}
                className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-slate-300"
              >
                <span className="text-amber-400">{PROFILE.shortRole}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-emerald-400">{PROFILE.organization}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-slate-300">{PROFILE.location}</span>
              </motion.div>

              <h1
                className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.15rem] lg:leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                <WordReveal
                  text={PROFILE.heroHeadlinePrefix}
                  accentText={PROFILE.heroHeadlineAccent}
                  accentClassName="bg-gradient-to-r from-emerald-300 via-teal-300 to-amber-300 bg-clip-text text-transparent"
                  immediate
                  baseDelay={0.08}
                  stagger={0.05}
                />
              </h1>

              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.35, ease: EASE_CURVE }}
                className="my-6 h-0.5 w-28 origin-left rounded-full bg-gradient-to-r from-blue-500 via-emerald-400 to-amber-400"
              />

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: EASE_CURVE }}
                className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
              >
                {PROFILE.summary}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.38, ease: EASE_CURVE }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <motion.button
                  type="button"
                  onClick={handleScrollToContact}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={onOpenCv}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <FileText className="h-4 w-4 text-slate-300" />
                  <span>View Full CV</span>
                </motion.button>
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
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Subtle edge blend on desktop so portrait merges into dark left canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111E] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#07111E] lg:via-[#07111E]/25 lg:to-transparent"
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 + idx * 0.07, ease: EASE_CURVE }}
              whileHover={{ y: -4 }}
              className="glossy-sweep relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white px-5 py-5 shadow-xs transition-shadow hover:shadow-md"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${TOP_BAR_ACCENTS[item.accentColor]}`}
              />
              <p className="text-[11px] font-semibold tracking-wider text-slate-500">
                {item.label}
              </p>
              <p className={`mt-1.5 text-xl font-bold tracking-tight tabular-nums ${VALUE_ACCENTS[item.accentColor]}`}>
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
