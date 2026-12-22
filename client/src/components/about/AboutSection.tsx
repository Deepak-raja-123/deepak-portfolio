import { PERSONAL_INFO } from '../../data/portfolio';
import { SectionWrapper } from '../../layouts';
import { ScrollReveal, ScrollRevealItem } from '../ui/ScrollReveal';

export function AboutSection() {
  return (
    <SectionWrapper id="about" withDivider={false}>
      <ScrollReveal
        stagger
        className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16"
      >
        <ScrollRevealItem className="flex w-full justify-center lg:w-5/12">
          <div className="group relative w-full max-w-[320px] sm:max-w-[360px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-2xl bg-[#B8F2E6]/12 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-[#B8F2E6]/35 bg-[#181818] shadow-[0_20px_48px_-18px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
              <img
                src={PERSONAL_INFO.profileImage}
                alt={`${PERSONAL_INFO.name} portrait`}
                loading="lazy"
                className="aspect-square w-full object-cover object-top"
              />
            </div>
          </div>
        </ScrollRevealItem>

        <ScrollRevealItem className="w-full lg:w-7/12">
          <div className="flex flex-col gap-6">
            <header className="flex flex-col items-center gap-3 text-center lg:items-start lg:text-left">
              <h2
                id="about-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#B8F2E6] sm:text-4xl lg:text-5xl"
              >
                About Me
              </h2>
              <span
                aria-hidden="true"
                className="h-1 w-20 rounded-full bg-[#B8F2E6]/85"
              />
            </header>

            <div className="space-y-5 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'text-lg font-normal text-[#F1F5F9] sm:text-xl'
                      : 'text-[#CBD5E1]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-5 backdrop-blur-md sm:grid-cols-3">
              <div className="flex flex-col">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#64748B]">
                  Degree
                </span>
                <span className="mt-0.5 text-sm font-semibold text-[#F1F5F9] sm:text-base">
                  {PERSONAL_INFO.degreeShort}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#64748B]">
                  Institution
                </span>
                <span className="mt-0.5 text-sm font-semibold text-[#F1F5F9] sm:text-base">
                  {PERSONAL_INFO.institutionShort}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#64748B]">
                  Location
                </span>
                <span className="mt-0.5 text-sm font-semibold text-[#F1F5F9] sm:text-base">
                  {PERSONAL_INFO.shortLocation}
                </span>
              </div>
            </div>
          </div>
        </ScrollRevealItem>
      </ScrollReveal>
    </SectionWrapper>
  );
}
