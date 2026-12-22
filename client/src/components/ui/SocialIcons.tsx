import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface SocialIconLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  glowTone?: 'purple' | 'cyan';
}

const GLOW_TONE_CLASSES: Record<'purple' | 'cyan', string> = {
  purple:
    'hover:border-[#B8F2E6]/45 hover:bg-[#B8F2E6]/10 hover:text-[#B8F2E6] hover:shadow-[0_10px_22px_-8px_rgba(0,0,0,0.65)] focus-visible:text-[#B8F2E6]',
  cyan:
    'hover:border-[#38BDF8]/45 hover:bg-[#38BDF8]/10 hover:text-[#38BDF8] hover:shadow-[0_10px_22px_-8px_rgba(0,0,0,0.65)] focus-visible:text-[#38BDF8]',
};

export function SocialIconLink({
  children,
  className = '',
  glowTone = 'purple',
  ...props
}: SocialIconLinkProps) {
  return (
    <a
      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] text-[#CBD5E1] backdrop-blur-md transition-[transform,border-color,color,box-shadow,background-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:rotate-[6deg] focus-visible:scale-105 focus-visible:rotate-[6deg] focus-visible:border-[#B8F2E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:hover:rotate-0 motion-reduce:focus-visible:scale-100 motion-reduce:focus-visible:rotate-0 ${GLOW_TONE_CLASSES[glowTone]} ${className}`.trim()}
      {...props}
    >
      {children}
    </a>
  );
}

export function GitHubIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}
