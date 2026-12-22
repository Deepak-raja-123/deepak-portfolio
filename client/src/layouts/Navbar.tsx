import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { PORTFOLIO_NAV_ITEMS, type SectionId } from '../data/navigation';
import { PERSONAL_INFO } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { REVEAL_EASE } from '../utils/motion';

export interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const sectionIds = useMemo<SectionId[]>(
    () => PORTFOLIO_NAV_ITEMS.map((item) => item.id),
    [],
  );
  const activeSection = useActiveSection(sectionIds, 'home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: REVEAL_EASE }}
      className={`navbar-glass fixed left-0 top-0 z-40 w-full border-b motion-reduce:transition-none ${
        isScrolled
          ? 'navbar-glass-scrolled border-[#B8F2E6]/20 bg-[#181818]/92 backdrop-blur-xl'
          : 'border-white/[0.08] bg-[#1A1A1A]/75 backdrop-blur-md'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#202225] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#B8F2E6] focus:shadow-lg focus:ring-2 focus:ring-[#B8F2E6]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group relative rounded-lg px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6]"
          aria-label={`${PERSONAL_INFO.name} — Back to Home`}
        >
          <span className="font-headline text-2xl font-bold tracking-tight text-[#B8F2E6] transition-colors duration-150 group-hover:text-[#A7F3D0]">
            {PERSONAL_INFO.brandTitle}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 left-1 h-0.5 w-0 rounded-full bg-[#B8F2E6] transition-[width] duration-300 group-hover:w-[calc(100%-0.5rem)] motion-reduce:transition-none"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {PORTFOLIO_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative rounded-sm py-1 text-sm font-medium transition-colors duration-[260ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-4 focus-visible:ring-offset-[#1A1A1A] motion-reduce:transition-none ${
                  isActive
                    ? 'text-[#B8F2E6]'
                    : 'text-[#CBD5E1] hover:text-[#B8F2E6] focus-visible:text-[#B8F2E6]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-1 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#B8F2E6] to-[#38BDF8] transition-[width,opacity] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isActive
                      ? 'w-full opacity-100'
                      : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100 group-focus-visible:w-full group-focus-visible:opacity-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="navbar-resume-hover hidden items-center justify-center gap-2 rounded-xl border border-[#B8F2E6]/40 bg-[#B8F2E6]/10 px-4 py-2 text-sm font-semibold text-[#B8F2E6] hover:border-[#B8F2E6] hover:bg-[#B8F2E6] hover:text-[#181818] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] motion-reduce:animate-none motion-reduce:transition-none lg:inline-flex"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-[#202225]/90 text-[#F1F5F9] transition-colors hover:border-[#B8F2E6]/45 hover:text-[#B8F2E6] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#181818]/96 px-5 py-4 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {PORTFOLIO_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-[240ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] motion-reduce:transition-none ${
                      isActive
                        ? 'bg-[#B8F2E6]/12 text-[#B8F2E6]'
                        : 'text-[#CBD5E1] hover:bg-white/[0.04] hover:text-[#B8F2E6] focus-visible:text-[#B8F2E6]'
                    }`}
                  >
                    <span className="relative inline-block py-0.5">
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#B8F2E6] to-[#38BDF8] transition-[width,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          isActive
                            ? 'w-full opacity-100'
                            : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100 group-focus-visible:w-full group-focus-visible:opacity-100'
                        }`}
                      />
                    </span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#B8F2E6]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}

              <div className="mt-2 border-t border-white/[0.08] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    handleLinkClick();
                    onOpenResume();
                  }}
                  className="navbar-resume-hover inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#B8F2E6] bg-[#B8F2E6] px-4 py-2.5 text-sm font-semibold text-[#181818] hover:bg-[#A7F3D0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] motion-reduce:animate-none motion-reduce:transition-none"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
