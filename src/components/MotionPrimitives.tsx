import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const EASE_CURVE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-500"
    />
  );
}

export function AmbientAuraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="animate-aura-slow absolute -top-40 -left-24 h-[520px] w-[520px] rounded-full bg-blue-400/10 blur-3xl" />
      <div className="animate-aura-slower absolute top-[26%] -right-32 h-[540px] w-[540px] rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="animate-aura-slow absolute bottom-[-10%] left-[22%] h-[460px] w-[460px] rounded-full bg-cyan-400/10 blur-3xl" />
    </div>
  );
}

interface WordRevealProps {
  text: string;
  accentText?: string;
  accentClassName?: string;
  immediate?: boolean;
  stagger?: number;
  baseDelay?: number;
}

export function WordReveal({
  text,
  accentText,
  accentClassName = '',
  immediate = false,
  stagger = 0.045,
  baseDelay = 0.05,
}: WordRevealProps) {
  const words = text.split(' ').filter(Boolean);
  const accentWords = accentText ? accentText.split(' ').filter(Boolean) : [];

  const renderWord = (word: string, idx: number, isAccent: boolean) => {
    const delay = baseDelay + idx * stagger;
    if (immediate) {
      return (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay, ease: EASE_CURVE }}
          className={`inline-block ${isAccent ? accentClassName : ''}`}
        >
          {word}
        </motion.span>
      );
    }

    return (
      <motion.span
        key={`${word}-${idx}`}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.42, delay, ease: EASE_CURVE }}
        className={`inline-block ${isAccent ? accentClassName : ''}`}
      >
        {word}
      </motion.span>
    );
  };

  return (
    <>
      {words.map((word, idx) => (
        <span key={`w-${idx}`}>
          {renderWord(word, idx, false)}
          {(idx < words.length - 1 || accentWords.length > 0) && ' '}
        </span>
      ))}
      {accentText && (
        immediate ? (
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: baseDelay + words.length * stagger,
              ease: EASE_CURVE,
            }}
            className={`inline-block ${accentClassName}`}
          >
            {accentText}
          </motion.span>
        ) : (
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.45,
              delay: baseDelay + words.length * stagger,
              ease: EASE_CURVE,
            }}
            className={`inline-block ${accentClassName}`}
          >
            {accentText}
          </motion.span>
        )
      )}
    </>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({ children, delay = 0, className = '' }: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: EASE_CURVE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
