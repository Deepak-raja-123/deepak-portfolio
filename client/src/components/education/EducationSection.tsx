import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION_HISTORY, type EducationEntry } from '../../data/portfolio';
import { SectionWrapper } from '../../layouts';
import { ScrollReveal, ScrollRevealItem } from '../ui/ScrollReveal';

const ICON_MAP: Record<EducationEntry['iconName'], typeof GraduationCap> = {
  school: GraduationCap,
  book: BookOpen,
};

export function EducationSection() {
  return (
    <SectionWrapper
      id="education"
      title="Education"
      description="Academic foundation in artificial intelligence, statistical modeling, and software systems."
      withDivider={false}
    >
      <ScrollReveal stagger className="relative flex flex-col gap-6 md:pl-8">
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-3 top-8 hidden w-0.5 bg-[#B8F2E6]/25 md:block"
        />

        {EDUCATION_HISTORY.map((entry) => {
          const Icon = ICON_MAP[entry.iconName];

          return (
            <ScrollRevealItem key={entry.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-8 hidden h-6 w-6 items-center justify-center rounded-full border-2 border-[#B8F2E6]/65 bg-[#1A1A1A] md:flex"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#B8F2E6]" />
              </span>

              <article className="charcoal-card-hover flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-6 backdrop-blur-md lg:p-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#B8F2E6]/30 bg-[#B8F2E6]/10 text-[#B8F2E6]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="flex flex-col gap-1">
                      {entry.eyebrow && (
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                          {entry.eyebrow}
                        </span>
                      )}
                      <h3 className="font-headline text-xl font-semibold text-[#F1F5F9] sm:text-2xl">
                        {entry.degree}
                      </h3>
                      <p className="text-base font-medium text-[#CBD5E1]">
                        {entry.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {entry.badges.map((badge, index) => (
                      <span
                        key={badge}
                        className={`rounded-full border px-3 py-1.5 font-mono text-xs font-medium tabular-nums ${
                          index === 0
                            ? 'border-white/[0.08] bg-[#181818]/90 text-[#CBD5E1]'
                            : 'border-[#B8F2E6]/35 bg-[#B8F2E6]/10 text-[#B8F2E6]'
                        }`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </ScrollRevealItem>
          );
        })}
      </ScrollReveal>
    </SectionWrapper>
  );
}
