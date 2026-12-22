import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  sectionRevealVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_ONCE,
} from '../../utils/motion';

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
}

export function ScrollReveal({
  children,
  className = '',
  stagger = false,
}: ScrollRevealProps) {
  return (
    <motion.div
      variants={stagger ? staggerContainerVariants : sectionRevealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface ScrollRevealItemProps {
  children: ReactNode;
  className?: string;
}

export function ScrollRevealItem({
  children,
  className = '',
}: ScrollRevealItemProps) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}
