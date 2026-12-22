import { type ChangeEvent, type FormEvent, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { SectionWrapper } from '../../layouts';
import {
  submitContactMessage,
  type ContactFormPayload,
  type ContactSubmissionResult,
} from '../../services/contactService';
import { ScrollReveal, ScrollRevealItem } from '../ui/ScrollReveal';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

type ContactFieldValues = Omit<ContactFormPayload, 'subject'>;
type FormErrors = Partial<Record<keyof ContactFieldValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES: ContactFieldValues = {
  name: '',
  email: '',
  message: '',
};

function validateContactForm(values: ContactFieldValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<ContactFieldValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] =
    useState<ContactSubmissionResult | null>(null);
  const submittingRef = useRef(false);

  const handleFieldChange =
    (field: keyof ContactFieldValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (submissionResult) {
        setSubmissionResult(null);
      }
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submittingRef.current || isSubmitting) {
      return;
    }

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmissionResult({
        status: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    submittingRef.current = true;
    setErrors({});
    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const payload: ContactFormPayload = {
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      };

      const result = await submitContactMessage(payload);
      setSubmissionResult(result);

      if (result.status === 'sent') {
        setValues(INITIAL_VALUES);
      }
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    'Portfolio Inquiry',
  )}&body=${encodeURIComponent(
    values.message.trim()
      ? `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`
      : '',
  )}`;

  return (
    <SectionWrapper id="contact" title="Get In Touch" withDivider={false}>
      <ScrollReveal
        stagger
        className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
      >
        <ScrollRevealItem className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-2xl font-bold text-[#B8F2E6] sm:text-3xl">
              Let&apos;s Connect
            </h3>
            <p className="text-base leading-relaxed text-[#CBD5E1]">
              Have an opportunity or project in mind? Feel free to reach out.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="contact-card-interactive group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-5 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] transition-[transform,border-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:-rotate-6 group-hover:border-[#38BDF8]/55 group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="flex min-w-0 flex-col transition-transform duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                  Email
                </span>
                <span className="break-all text-base font-semibold text-[#F1F5F9]">
                  {PERSONAL_INFO.email}
                </span>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub: ${PERSONAL_INFO.githubLabel}`}
              className="contact-card-interactive group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-5 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B8F2E6]/30 bg-[#B8F2E6]/10 text-[#B8F2E6] transition-[transform,border-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:rotate-[6deg] group-hover:border-[#B8F2E6]/55 group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
                <GitHubIcon className="h-5 w-5" />
              </span>
              <div className="flex min-w-0 flex-col transition-transform duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                  GitHub
                </span>
                <span className="break-all text-base font-semibold text-[#F1F5F9]">
                  {PERSONAL_INFO.githubLabel}
                </span>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn: ${PERSONAL_INFO.linkedinLabel}`}
              className="contact-card-interactive group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-5 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] transition-[transform,border-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:rotate-[6deg] group-hover:border-[#38BDF8]/55 group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
                <LinkedInIcon className="h-5 w-5" />
              </span>
              <div className="flex min-w-0 flex-col transition-transform duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                  LinkedIn
                </span>
                <span className="break-all text-base font-semibold text-[#F1F5F9]">
                  {PERSONAL_INFO.linkedinLabel}
                </span>
              </div>
            </a>
          </div>
        </ScrollRevealItem>

        <ScrollRevealItem className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[rgba(32,34,37,0.78)] p-6 backdrop-blur-md lg:p-8"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="text-xs font-medium text-[#CBD5E1]"
              >
                Name <span className="text-[#B8F2E6]">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={values.name}
                onChange={handleFieldChange('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Enter your name"
                className="contact-input-glow w-full rounded-xl border border-white/[0.08] bg-[#181818]/90 px-4 py-3 text-sm text-[#F1F5F9] placeholder-[#64748B] motion-reduce:transition-none"
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  className="text-xs text-[#FCA5A5]"
                  role="alert"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="text-xs font-medium text-[#CBD5E1]"
              >
                Email <span className="text-[#B8F2E6]">*</span>
              </label>
              <div className="group relative flex items-center">
                <Mail
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#64748B] transition-colors duration-[240ms] group-focus-within:text-[#B8F2E6] motion-reduce:transition-none"
                  aria-hidden="true"
                />
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  required
                  value={values.email}
                  onChange={handleFieldChange('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  placeholder="recruiter@company.com"
                  className="contact-input-glow w-full rounded-xl border border-white/[0.08] bg-[#181818]/90 py-3 pl-10 pr-4 text-sm text-[#F1F5F9] placeholder-[#64748B] motion-reduce:transition-none"
                />
              </div>
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="text-xs text-[#FCA5A5]"
                  role="alert"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-[#CBD5E1]"
              >
                Message <span className="text-[#B8F2E6]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={values.message}
                onChange={handleFieldChange('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                placeholder="Share details about an internship role, data project, or collaboration..."
                className="contact-input-glow w-full rounded-xl border border-white/[0.08] bg-[#181818]/90 px-4 py-3 text-sm text-[#F1F5F9] placeholder-[#64748B] motion-reduce:transition-none"
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="text-xs text-[#FCA5A5]"
                  role="alert"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {submissionResult && (
              <div
                role={submissionResult.status === 'error' ? 'alert' : 'status'}
                className={`flex flex-col gap-2 rounded-xl border p-3.5 text-sm ${
                  submissionResult.status === 'sent'
                    ? 'border-[#A7F3D0]/40 bg-[#A7F3D0]/10 text-[#A7F3D0]'
                    : submissionResult.status === 'unconfigured'
                      ? 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#F1F5F9]'
                      : 'border-[#FCA5A5]/40 bg-red-500/10 text-[#FCA5A5]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {submissionResult.status === 'sent' ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#A7F3D0]"
                      aria-hidden="true"
                    />
                  ) : submissionResult.status === 'unconfigured' ? (
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FCA5A5]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{submissionResult.message}</span>
                </div>

                {submissionResult.status === 'unconfigured' && (
                  <div className="pl-6">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#38BDF8] underline underline-offset-4 hover:text-[#B8F2E6]"
                    >
                      <span>Open pre-filled email in mail app</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs text-[#94A3B8]">
                Required fields are validated before submission.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#B8F2E6]/45 bg-[#181818] px-6 py-3 text-sm font-semibold text-[#B8F2E6] transition-[border-color,color,box-shadow] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] enabled:hover:border-[#B8F2E6] enabled:hover:text-[#181818] enabled:hover:shadow-[0_12px_28px_-10px_rgba(184,242,230,0.25)] focus-visible:border-[#B8F2E6] focus-visible:text-[#181818] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F2E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none motion-reduce:enabled:hover:bg-[#B8F2E6] motion-reduce:enabled:hover:text-[#181818] sm:w-auto"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 -left-[10%] z-0 w-[125%] -translate-x-full rounded-r-[40%] bg-[#B8F2E6] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:hidden ${
                    isSubmitting
                      ? ''
                      : 'group-hover:translate-x-0 group-focus-visible:translate-x-0'
                  }`}
                />
                <span className="relative z-10 inline-flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send
                        className="h-4 w-4 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0"
                        aria-hidden="true"
                      />
                      <span>Send Message</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>
        </ScrollRevealItem>
      </ScrollReveal>
    </SectionWrapper>
  );
}
