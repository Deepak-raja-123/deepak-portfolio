import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { REVEAL_EASE } from '../../utils/motion';

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const heroEl = document.getElementById('home');
      const passedHero = heroEl
        ? heroEl.getBoundingClientRect().bottom < 80
        : window.scrollY > 520;

      setIsVisible((prev) => (prev === passedHero ? prev : passedHero));
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  const handleScrollToTop = () => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.24, ease: REVEAL_EASE }}
          className="fixed bottom-6 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-[#202225]/90 text-[#B8F2E6] shadow-[0_10px_28px_-8px_rgba(0,0,0,0.65)] backdrop-blur-md transition-[border-color,color,transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#B8F2E6]/45 hover:bg-[#B8F2E6]/15 focus-visible:border-[#B8F2E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:bottom-8 sm:right-8"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
