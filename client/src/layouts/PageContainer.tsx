import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { ConstellationCanvas } from '../components/ui/ConstellationCanvas';
import { CustomCursor } from '../components/ui/custom-cursor';
import { ScrollToTopButton } from '../components/ui/ScrollToTopButton';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export interface PageContainerProps {
  children: ReactNode;
  onOpenResume: () => void;
  className?: string;
}

export function PageContainer({
  children,
  onOpenResume,
  className = '',
}: PageContainerProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-transparent text-[#F1F5F9] selection:bg-[#B8F2E6]/20 selection:text-[#B8F2E6]">
        <ConstellationCanvas />

        <Navbar onOpenResume={onOpenResume} />

        <main
          id="main-content"
          className={`relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-5 pb-14 pt-20 sm:px-6 sm:pt-24 lg:gap-28 lg:px-8 lg:pb-20 lg:pt-24 ${className}`.trim()}
        >
          {children}
        </main>

        <Footer />
        <ScrollToTopButton />
        <CustomCursor />
      </div>
    </MotionConfig>
  );
}
