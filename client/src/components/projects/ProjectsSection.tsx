import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Download, FileText, Layers } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilter,
} from '../../data/portfolio';
import { SectionWrapper } from '../../layouts';
import { REVEAL_EASE } from '../../utils/motion';
import { ArrowSlideButton } from '../ui/arrow-slide-button';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GitHubIcon } from '../ui/SocialIcons';
import { SpotlightTiltCard } from '../ui/spotlight-tilt-card';

const METRIC_ACCENT_TEXT = {
  primary: 'text-[#B8F2E6]',
  secondary: 'text-[#A7F3D0]',
  tertiary: 'text-[#38BDF8]',
} as const;

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <SectionWrapper
      id="projects"
      title="Projects"
      description="Here are some of my projects that showcase my skills and passion for AI, data analytics, and full-stack development."
      withDivider={false}
    >
      <ScrollReveal className="flex flex-col gap-6">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2 sm:justify-start"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] ${
                  isSelected
                    ? 'border-[#B8F2E6]/50 text-[#B8F2E6]'
                    : 'border-white/[0.08] bg-[rgba(32,34,37,0.78)] text-[#94A3B8] hover:border-[#B8F2E6]/35 hover:text-[#F1F5F9]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#B8F2E6]/45 bg-[#B8F2E6]/12"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isInProgress = project.status === 'In Progress';
              const isPlacement = project.id === 'ai-placement-os';

              return (
                <motion.div
                  key={project.id}
                  layout="position"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: REVEAL_EASE }}
                  className="h-full"
                >
                  <div className="h-full transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <SpotlightTiltCard radius="2xl">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#181818]/90 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#94A3B8]">
                            {isPlacement ? (
                              <Layers
                                className="h-3.5 w-3.5 text-[#38BDF8]"
                                aria-hidden="true"
                              />
                            ) : (
                              <Bot
                                className="h-3.5 w-3.5 text-[#B8F2E6]"
                                aria-hidden="true"
                              />
                            )}
                            <span>{project.category}</span>
                          </span>

                          <span
                            className={`shrink-0 rounded-full border px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider ${
                              isInProgress
                                ? 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]'
                                : 'border-[#A7F3D0]/35 bg-[#A7F3D0]/10 text-[#A7F3D0]'
                            }`}
                          >
                            {project.status}
                          </span>
                        </div>

                        <header>
                          <h3 className="font-headline text-2xl font-bold text-[#B8F2E6] text-balance">
                            {project.title}
                          </h3>
                        </header>

                        <p className="text-base leading-relaxed text-[#CBD5E1] text-pretty">
                          {project.summary}
                        </p>

                        {project.plannedNote && (
                          <p className="rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/[0.07] px-3.5 py-2.5 text-xs leading-relaxed text-[#CBD5E1]">
                            <span className="font-mono font-semibold uppercase tracking-wider text-[#38BDF8]">
                              Planned Scope:{' '}
                            </span>
                            {project.plannedNote}
                          </p>
                        )}

                        {project.datasetSummary && (
                          <p className="rounded-lg border border-white/[0.08] bg-[#181818]/90 px-3.5 py-2 font-mono text-xs text-[#CBD5E1]">
                            {project.datasetSummary}
                          </p>
                        )}

                        {project.metrics && (
                          <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/[0.08] bg-[#181818]/90 p-4 sm:grid-cols-4">
                            {project.metrics.map((metric) => (
                              <div key={metric.label} className="flex flex-col">
                                <span className="font-mono text-xs text-[#94A3B8]">
                                  {metric.label}
                                </span>
                                <span
                                  className={`mt-0.5 text-base font-semibold tabular-nums ${METRIC_ACCENT_TEXT[metric.accent]}`}
                                >
                                  {metric.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-col gap-2">
                          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#64748B]">
                            {project.stackLabel}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="inline-flex items-center rounded-full border border-white/[0.08] bg-[#181818]/90 px-3 py-1 font-mono text-xs font-medium text-[#CBD5E1]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {project.researchPaper && (
                          <div className="rounded-xl border border-[#B8F2E6]/25 bg-[#181818]/90 p-3.5">
                            <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[#B8F2E6]">
                              <FileText
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Research Paper</span>
                            </div>
                            <p className="mt-1.5 text-sm font-medium leading-snug text-[#F1F5F9] text-pretty">
                              {project.researchPaper.title}
                            </p>
                          </div>
                        )}
                      </div>

                      <footer className="flex flex-col gap-3 border-t border-white/[0.08] pt-4 sm:flex-row sm:flex-wrap sm:items-center">
                        <ArrowSlideButton
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} repository on GitHub`}
                          icon={<GitHubIcon className="h-4 w-4" />}
                          className="w-full sm:w-auto"
                        >
                          View Repository
                        </ArrowSlideButton>

                        {project.researchPaper && (
                          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
                            <ArrowSlideButton
                              href={project.researchPaper.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Read research paper: ${project.researchPaper.title}`}
                              icon={
                                <FileText className="h-4 w-4 shrink-0 text-[#B8F2E6]" />
                              }
                              className="w-full sm:w-auto"
                            >
                              Read Research Paper
                            </ArrowSlideButton>

                            <a
                              href={project.researchPaper.url}
                              download={project.researchPaper.fileName}
                              aria-label={`Download ${project.researchPaper.fileName}`}
                              title={`Download ${project.researchPaper.fileName}`}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818]/90 px-3.5 py-2.5 text-sm font-semibold text-[#CBD5E1] transition-colors duration-150 hover:border-[#B8F2E6]/45 hover:text-[#B8F2E6] sm:w-auto"
                            >
                              <Download
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="sm:sr-only">Download PDF</span>
                            </a>
                          </div>
                        )}
                      </footer>
                    </SpotlightTiltCard>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
