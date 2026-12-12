import { useEffect, useRef, useState, type ReactNode } from 'react';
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
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-blue-700 via-teal-500 to-amber-500 pointer-events-none"
    />
  );
}

export function AmbientAuraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="animate-aura-slow absolute -top-40 -left-24 h-[520px] w-[520px] rounded-full bg-blue-100/65 blur-[110px]" />
      <div className="animate-aura-slower absolute top-[26%] -right-32 h-[540px] w-[540px] rounded-full bg-sky-100/60 blur-[120px]" />
      <div className="animate-aura-slow absolute bottom-[-10%] left-[22%] h-[460px] w-[460px] rounded-full bg-teal-100/50 blur-[110px]" />
    </div>
  );
}

export function MouseSpotlight() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const mountedRef = useRef(false);
  const coordsRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const spotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      coordsRef.current = { x: e.clientX, y: e.clientY };
      if (!mountedRef.current) {
        mountedRef.current = true;
        setMounted(true);
      }
      setVisible(true);
      if (spotRef.current) {
        spotRef.current.style.background = `radial-gradient(520px at ${e.clientX}px ${e.clientY}px, rgba(13, 148, 136, 0.08), rgba(29, 78, 216, 0.04) 45%, transparent 72%)`;
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{
        opacity: visible ? 1 : 0,
        background: `radial-gradient(520px at ${coordsRef.current.x}px ${coordsRef.current.y}px, rgba(13, 148, 136, 0.08), rgba(29, 78, 216, 0.04) 45%, transparent 72%)`,
      }}
    />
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
  stagger = 0.055,
  baseDelay = 0.04,
}: WordRevealProps) {
  const words = text.split(' ').filter(Boolean);

  const renderMaskedWord = (
    content: string,
    idx: number,
    isAccent: boolean,
    isLast: boolean
  ) => {
    const delay = baseDelay + idx * stagger;
    return (
      <span
        key={`${content}-${idx}`}
        className={`inline-block overflow-hidden align-bottom pb-[0.06em] ${
          isLast ? '' : 'mr-[0.24em]'
        }`}
      >
        {immediate ? (
          <motion.span
            initial={{ y: '95%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.55, delay, ease: EASE_CURVE }}
            className={`inline-block ${isAccent ? accentClassName : ''}`}
          >
            {content}
          </motion.span>
        ) : (
          <motion.span
            initial={{ y: '95%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.52, delay, ease: EASE_CURVE }}
            className={`inline-block ${isAccent ? accentClassName : ''}`}
          >
            {content}
          </motion.span>
        )}
      </span>
    );
  };

  return (
    <>
      {words.map((word, idx) =>
        renderMaskedWord(word, idx, false, !accentText && idx === words.length - 1)
      )}
      {accentText &&
        renderMaskedWord(accentText, words.length, true, true)}
    </>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function RevealBlock({ children, delay = 0, y = 20, className = '' }: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.48, delay, ease: EASE_CURVE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
