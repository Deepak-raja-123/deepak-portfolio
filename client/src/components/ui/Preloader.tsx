import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/portfolio';
import { REVEAL_EASE } from '../../utils/motion';

export interface PreloaderProps {
  isVisible: boolean;
  onComplete: () => void;
}

const PRELOADER_DURATION_MS = 920;

export function Preloader({ isVisible, onComplete }: PreloaderProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isVisible) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reducedMotion) {
      onComplete();
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(1, elapsed / PRELOADER_DURATION_MS);
      const easedProgress = 1 - Math.pow(1 - rawProgress, 3);
      const percent = Math.round(easedProgress * 100);

      if (counterRef.current) {
        counterRef.current.textContent = `${percent}%`;
      }

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${easedProgress})`;
      }

      if (rawProgress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        onComplete();
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [isVisible, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.55, ease: REVEAL_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1A1A1A] px-6 text-[#F1F5F9]"
        >
          <div className="relative z-10 flex w-full max-w-xs flex-col items-center gap-5">
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#94A3B8]">
                {PERSONAL_INFO.name}
              </span>
              <span
                ref={counterRef}
                className="font-mono text-2xl font-semibold tabular-nums text-[#B8F2E6] sm:text-3xl"
              >
                0%
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                ref={barRef}
                style={{ transform: 'scaleX(0)' }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#B8F2E6] to-[#38BDF8] will-change-transform"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
