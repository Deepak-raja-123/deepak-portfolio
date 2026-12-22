import { useState } from 'react';
import { BadgeCheck, Calendar, Eye, MapPin } from 'lucide-react';
import {
  EXPERIENCE_MILESTONES,
  VERIFIED_CERTIFICATES,
  type CertificateItem,
} from '../../data/portfolio';
import { SectionWrapper } from '../../layouts';
import { CertificateModal } from '../achievements/CertificateModal';
import { ScrollReveal, ScrollRevealItem } from '../ui/ScrollReveal';

const CERTIFICATE_BADGE_STYLES: Record<CertificateItem['accent'], string> = {
  tertiary: 'bg-[#38BDF8]/10 text-[#38BDF8] border-[#38BDF8]/35',
  secondary: 'bg-[#A7F3D0]/10 text-[#A7F3D0] border-[#A7F3D0]/35',
  primary: 'bg-[#B8F2E6]/10 text-[#B8F2E6] border-[#B8F2E6]/35',
};

export function ExperienceSection() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  return (
    <SectionWrapper
      id="my-journey"
      title="My Journey"
      description="Academic progression, verified technical certifications, and hackathon milestones."
      withDivider={false}
    >
      <div className="flex flex-col gap-16">
        <ScrollReveal
          stagger
          className="relative mx-auto flex w-full max-w-4xl flex-col gap-10 pl-8 md:pl-14"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2.5 top-2 w-0.5 bg-[#B8F2E6]/25 md:left-4"
          />

          {EXPERIENCE_MILESTONES.map((milestone) => (
            <ScrollRevealItem key={milestone.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-2 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#1A1A1A] bg-[#B8F2E6] md:-left-14 md:ml-1.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#181818]" />
              </span>

              <article className="charcoal-card-hover flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-6 backdrop-blur-md lg:p-7">
                <header className="flex flex-col gap-2">
                  <span className="w-fit rounded-full border border-[#B8F2E6]/30 bg-[#B8F2E6]/10 px-3 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#B8F2E6]">
                    {milestone.type}
                  </span>

                  <h3 className="font-headline text-xl font-bold text-[#F1F5F9] sm:text-2xl">
                    {milestone.title}
                  </h3>

                  <p className="text-base font-medium text-[#B8F2E6] sm:text-lg">
                    {milestone.organization}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-mono text-xs text-[#94A3B8] sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar
                        className="h-3.5 w-3.5 text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span>{milestone.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="h-3.5 w-3.5 text-[#B8F2E6]"
                        aria-hidden="true"
                      />
                      <span>{milestone.location}</span>
                    </span>
                  </div>
                </header>

                <ul className="flex flex-col gap-2.5 border-t border-white/[0.08] pt-4">
                  {milestone.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8F2E6]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollRevealItem>
          ))}
        </ScrollReveal>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-1.5 text-center">
            <h3 className="font-headline text-xl font-semibold text-[#B8F2E6] sm:text-2xl">
              Verified Certificates
            </h3>
            <p className="text-sm text-[#94A3B8]">
              Official course and competition credentials — click any card to
              inspect and zoom.
            </p>
          </div>

          <ScrollReveal
            stagger
            className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3"
          >
            {VERIFIED_CERTIFICATES.map((cert) => (
              <ScrollRevealItem key={cert.id} className="h-full">
                <article className="charcoal-card-hover flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-5 backdrop-blur-md">
                  <div className="flex flex-col gap-4">
                    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#181818]">
                      <img
                        src={cert.imageSrc}
                        alt={cert.imageAlt}
                        loading="lazy"
                        className="h-44 w-full object-cover object-top"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium ${CERTIFICATE_BADGE_STYLES[cert.accent]}`}
                      >
                        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{cert.badge}</span>
                      </span>

                      {cert.score && (
                        <span className="font-mono text-xs font-medium tabular-nums text-[#B8F2E6]">
                          {cert.score}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <h4 className="font-headline text-lg font-semibold text-[#F1F5F9] text-balance">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-[#CBD5E1] text-pretty">
                        {cert.issuer}
                      </p>
                      <p className="font-mono text-xs text-[#94A3B8]">
                        {cert.meta}
                      </p>
                    </div>
                  </div>

                  <footer className="border-t border-white/[0.08] pt-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(cert)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#B8F2E6]/40 bg-[#B8F2E6]/10 px-4 py-2 text-sm font-semibold text-[#B8F2E6] transition-colors duration-150 hover:border-[#B8F2E6] hover:bg-[#B8F2E6] hover:text-[#181818]"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>
                  </footer>
                </article>
              </ScrollRevealItem>
            ))}
          </ScrollReveal>
        </div>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </SectionWrapper>
  );
}
