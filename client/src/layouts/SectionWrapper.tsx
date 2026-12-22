import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { SectionId } from '../data/navigation';
import { sectionRevealVariants, VIEWPORT_ONCE } from '../utils/motion';

export interface SectionWrapperProps {
  id: SectionId | (string & {});
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  withDivider?: boolean;
  animate?: boolean;
}

export function SectionWrapper({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
  contentClassName = '',
  withDivider = false,
  animate = true,
}: SectionWrapperProps) {
  const headingId = title ? `${id}-heading` : undefined;

  const headerContent = (eyebrow || title || description) && (
    <>
      {eyebrow && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#94A3B8]">
          {eyebrow}
        </p>
      )}
      {title && (
        <div className="flex flex-col items-center gap-4">
          <h2
            id={headingId}
            className="font-display text-3xl font-bold tracking-tight text-[#B8F2E6] sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          <span
            aria-hidden="true"
            className="h-1 w-20 rounded-full bg-[#B8F2E6]/85"
          />
        </div>
      )}
      {description && (
        <p className="mx-auto mt-2 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {description}
        </p>
      )}
    </>
  );

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-24 ${
        withDivider ? 'border-t border-white/[0.08] pt-14 lg:pt-20' : ''
      } ${className}`.trim()}
    >
      {headerContent &&
        (animate ? (
          <motion.header
            variants={sectionRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mb-10 flex flex-col items-center gap-2 text-center sm:mb-12"
          >
            {headerContent}
          </motion.header>
        ) : (
          <header className="mb-10 flex flex-col items-center gap-2 text-center sm:mb-12">
            {headerContent}
          </header>
        ))}

      <div className={contentClassName}>{children}</div>
    </section>
  );
}
