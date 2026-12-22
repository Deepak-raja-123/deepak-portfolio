import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#181818]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="text-sm text-[#94A3B8]">
          &copy; {CURRENT_YEAR}{' '}
          <span className="font-medium text-[#B8F2E6]">{PERSONAL_INFO.name}</span>{' '}
          &middot; B.Tech AI &amp; Data Science, {PERSONAL_INFO.institutionShort}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#94A3B8] transition-colors duration-150 hover:text-[#B8F2E6]"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#94A3B8] transition-colors duration-150 hover:text-[#38BDF8]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-sm font-medium text-[#94A3B8] transition-colors duration-150 hover:text-[#B8F2E6]"
          >
            Email
          </a>
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-[#202225] px-3 py-1 text-xs font-medium text-[#B8F2E6] transition-colors hover:border-[#B8F2E6]/45 hover:bg-[#B8F2E6]/12"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
