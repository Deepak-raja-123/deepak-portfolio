import { motion } from 'framer-motion';
import { Download, FileText, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { SectionWrapper } from '../../layouts';
import { heroItemVariants, heroStaggerVariants } from '../../utils/motion';
import { InteractiveHoverButton } from '../ui/interactive-hover-button';
import { MagneticButton } from '../ui/magnetic-button';
import { GitHubIcon, LinkedInIcon, SocialIconLink } from '../ui/SocialIcons';

export interface HeroSectionProps {
  isReady?: boolean;
  onOpenResume: () => void;
}

export function HeroSection({
  isReady = true,
  onOpenResume,
}: HeroSectionProps) {
  return (
    <SectionWrapper
      id="home"
      withDivider={false}
      animate={false}
      className="flex min-h-[calc(100dvh-6rem)] items-center justify-center py-10 sm:py-14"
    >
      <motion.div
        variants={heroStaggerVariants}
        initial="hidden"
        animate={isReady ? 'visible' : 'hidden'}
        className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center"
      >
        {/* 1. Greeting */}
        <motion.p
          variants={heroItemVariants}
          className="font-mono text-base font-medium tracking-wide text-[#94A3B8] sm:text-lg"
        >
          Hello! I&apos;m
        </motion.p>

        {/* 2. Mint display name */}
        <motion.h1
          variants={heroItemVariants}
          className="group/name relative inline-block cursor-default font-display text-5xl font-bold tracking-tight text-[#B8F2E6] text-balance sm:text-6xl lg:text-7xl"
        >
          <span>{PERSONAL_INFO.name}</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-1/2 h-1 w-0 -translate-x-1/2 rounded-full bg-[#B8F2E6] transition-[width] duration-300 ease-out group-hover/name:w-full motion-reduce:transition-none"
          />
        </motion.h1>

        {/* 3. Positioning role */}
        <motion.p
          variants={heroItemVariants}
          className="max-w-3xl font-headline text-xl font-normal leading-relaxed text-[#CBD5E1] text-balance sm:text-2xl lg:text-[28px]"
        >
          {PERSONAL_INFO.headline}
        </motion.p>

        {/* Centered divider */}
        <motion.div
          variants={heroItemVariants}
          aria-hidden="true"
          className="h-1 w-32 rounded-full bg-[#B8F2E6]/75 sm:w-44"
        />

        {/* 4. Introduction */}
        <motion.p
          variants={heroItemVariants}
          className="max-w-2xl text-base leading-relaxed text-[#94A3B8] text-pretty sm:text-lg"
        >
          {PERSONAL_INFO.heroBio}
        </motion.p>

        {/* 5. Primary CTA buttons */}
        <motion.div
          variants={heroItemVariants}
          className="flex w-full flex-col items-center justify-center gap-4 pt-2 sm:w-auto sm:flex-row"
        >
          <InteractiveHoverButton
            type="button"
            onClick={onOpenResume}
            className="w-full sm:w-auto"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>View Resume</span>
            </span>
          </InteractiveHoverButton>

          <MagneticButton
            href="#contact"
            className="w-full sm:w-auto"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Get In Touch</span>
          </MagneticButton>
        </motion.div>

        {/* 6. Social links & direct PDF download */}
        <motion.div
          variants={heroItemVariants}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <SocialIconLink
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            glowTone="purple"
          >
            <GitHubIcon className="h-5 w-5" />
          </SocialIconLink>

          <SocialIconLink
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            glowTone="cyan"
          >
            <LinkedInIcon className="h-5 w-5" />
          </SocialIconLink>

          <a
            href={PERSONAL_INFO.resumePdfUrl}
            download={PERSONAL_INFO.resumeFileName}
            className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] px-4 text-xs font-mono font-medium text-[#CBD5E1] transition-[transform,border-color,color,box-shadow] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2.5px] hover:border-[#B8F2E6]/45 hover:text-[#B8F2E6] hover:shadow-[0_10px_24px_-8px_rgba(184,242,230,0.28)] focus-visible:-translate-y-[2.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
          >
            <span
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(110deg, transparent 20%, rgba(184, 242, 230, 0.24) 50%, transparent 80%)',
              }}
              className="pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-[350ms] ease-out group-hover:translate-x-full group-focus-visible:translate-x-full motion-reduce:hidden"
            />
            <Download className="relative z-10 h-3.5 w-3.5 text-[#B8F2E6]" aria-hidden="true" />
            <span className="relative z-10">Download PDF</span>
          </a>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
