import { useState } from 'react';
import { Award, BadgeCheck, Eye, Trophy } from 'lucide-react';
import {
  ACHIEVEMENT_HIGHLIGHTS,
  VERIFIED_CERTIFICATES,
  type AchievementHighlight,
  type CertificateItem,
} from '../../data/portfolio';
import { SectionWrapper } from '../../layouts';
import { ScrollReveal, ScrollRevealItem } from '../ui/ScrollReveal';
import { CertificateModal } from './CertificateModal';

const HIGHLIGHT_ICONS: Record<AchievementHighlight['iconName'], typeof Trophy> = {
  trophy: Trophy,
  award: Award,
};

const CERTIFICATE_BADGE_STYLES: Record<CertificateItem['accent'], string> = {
  tertiary: 'bg-[#38BDF8]/10 text-[#38BDF8] border-[#38BDF8]/35',
  secondary: 'bg-[#A7F3D0]/10 text-[#A7F3D0] border-[#A7F3D0]/35',
  primary: 'bg-[#B8F2E6]/10 text-[#B8F2E6] border-[#B8F2E6]/35',
};

export function AchievementsSection() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  return (
    <SectionWrapper
      id="achievements"
      title="Certifications & Achievements"
      description="Verified technical certifications, competitive milestones, and hackathon recognitions."
      withDivider={false}
    >
      <div className="flex flex-col gap-8">
        <ScrollReveal
          stagger
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2"
        >
          {ACHIEVEMENT_HIGHLIGHTS.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.iconName];
            const isTertiary = item.accent === 'tertiary';

            return (
              <ScrollRevealItem key={item.id} className="h-full">
                <article className="charcoal-card-hover flex h-full items-start gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-6 backdrop-blur-md">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
                      isTertiary
                        ? 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]'
                        : 'border-[#B8F2E6]/30 bg-[#B8F2E6]/10 text-[#B8F2E6]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-xl font-semibold text-[#F1F5F9]">
                      {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#CBD5E1] text-pretty">
                      {item.description}
                    </p>
                  </div>
                </article>
              </ScrollRevealItem>
            );
          })}
        </ScrollReveal>

        <ScrollReveal
          stagger
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3"
        >
          {VERIFIED_CERTIFICATES.map((cert) => (
            <ScrollRevealItem key={cert.id} className="h-full">
              <article className="charcoal-card-hover flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-6 backdrop-blur-md">
                <div className="flex flex-col gap-4">
                  <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#181818]">
                    <img
                      src={cert.imageSrc}
                      alt={cert.imageAlt}
                      loading="lazy"
                      className="h-48 w-full object-cover object-top"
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
                    <h3 className="font-headline text-xl font-semibold text-[#F1F5F9] text-balance">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-[#CBD5E1] text-pretty">
                      {cert.issuer}
                    </p>
                    <p className="font-mono text-xs text-[#94A3B8]">
                      {cert.meta}
                    </p>
                  </div>
                </div>

                <footer className="border-t border-white/[0.08] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(cert)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#B8F2E6]/40 bg-[#B8F2E6]/10 px-4 py-2.5 text-sm font-semibold text-[#B8F2E6] transition-colors duration-150 hover:border-[#B8F2E6] hover:bg-[#B8F2E6] hover:text-[#181818]"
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

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </SectionWrapper>
  );
}
