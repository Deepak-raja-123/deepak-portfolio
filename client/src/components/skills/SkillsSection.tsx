import {
  BarChart3,
  BrainCircuit,
  Code2,
  Cpu,
  Monitor,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../../data/portfolio';
import { SectionWrapper } from '../../layouts';
import { ScrollReveal, ScrollRevealItem } from '../ui/ScrollReveal';
import { SpotlightTiltCard } from '../ui/spotlight-tilt-card';
import { TechLogo } from './TechLogo';

const ICON_MAP: Record<SkillCategory['iconName'], typeof Monitor> = {
  monitor: Monitor,
  brain: BrainCircuit,
  code: Code2,
  chart: BarChart3,
  wrench: Wrench,
  cpu: Cpu,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { iconBox: string }
> = {
  primary: {
    iconBox: 'bg-[#B8F2E6]/10 border-[#B8F2E6]/30 text-[#B8F2E6]',
  },
  secondary: {
    iconBox: 'bg-[#A7F3D0]/10 border-[#A7F3D0]/30 text-[#A7F3D0]',
  },
  tertiary: {
    iconBox: 'bg-[#38BDF8]/10 border-[#38BDF8]/30 text-[#38BDF8]',
  },
};

export function SkillsSection() {
  return (
    <SectionWrapper
      id="skills"
      title="Skills"
      description="Technologies, libraries, and foundational computer science areas supporting my academic and project work."
      withDivider={false}
    >
      <ScrollReveal
        stagger
        className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {SKILL_CATEGORIES.map((category) => {
          const Icon = ICON_MAP[category.iconName];
          const styles = ACCENT_STYLES[category.accent];

          return (
            <ScrollRevealItem key={category.id} className="h-full">
              <SpotlightTiltCard
                maxTiltDeg={3}
                spotlightRadius={280}
                radius="2xl"
                contentClassName="gap-4"
                className="group"
              >
                <header className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-[transform,border-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:rotate-[6deg] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0 ${styles.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-headline text-lg font-semibold text-[#B8F2E6] sm:text-xl">
                    {category.title}
                  </h3>
                </header>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#181818]/90 px-3 py-1.5 font-mono text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#B8F2E6]/45 hover:text-[#B8F2E6]"
                    >
                      <TechLogo name={skill} />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </SpotlightTiltCard>
            </ScrollRevealItem>
          );
        })}
      </ScrollReveal>
    </SectionWrapper>
  );
}
