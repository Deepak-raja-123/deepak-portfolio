import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';

export interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full max-w-4xl flex-col gap-4 rounded-2xl border border-white/[0.1] bg-[#202225] p-4 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)] sm:p-6"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B8F2E6]/30 bg-[#B8F2E6]/10 text-[#B8F2E6]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-headline text-xl font-semibold text-[#B8F2E6] sm:text-2xl"
                  >
                    {PERSONAL_INFO.name} — Resume
                  </h3>
                  <p className="mt-0.5 text-sm text-[#94A3B8]">
                    {PERSONAL_INFO.resumeFileName}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-sm font-semibold text-[#F1F5F9] transition-colors hover:border-[#B8F2E6]/45 hover:text-[#B8F2E6]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open in New Tab</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  download={PERSONAL_INFO.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8F2E6] bg-[#B8F2E6] px-4 py-2 text-sm font-semibold text-[#181818] transition-colors hover:bg-[#A7F3D0]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#181818] text-[#CBD5E1] transition-colors hover:border-[#B8F2E6]/45 hover:text-[#B8F2E6]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#181818]">
              <iframe
                src={PERSONAL_INFO.resumePdfUrl}
                title={`${PERSONAL_INFO.name} Resume PDF`}
                className="h-[68vh] w-full bg-[#181818]"
              />
            </div>

            <p className="text-center text-xs text-[#94A3B8]">
              If the PDF preview does not render in your browser, use{' '}
              <a
                href={PERSONAL_INFO.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#38BDF8] underline underline-offset-4 hover:text-[#B8F2E6]"
              >
                Open in New Tab
              </a>{' '}
              or{' '}
              <a
                href={PERSONAL_INFO.resumePdfUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="text-[#38BDF8] underline underline-offset-4 hover:text-[#B8F2E6]"
              >
                Download {PERSONAL_INFO.resumeFileName}
              </a>
              .
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
