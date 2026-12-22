import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { CertificateItem } from '../../data/portfolio';

export interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const [zoomState, setZoomState] = useState<{ certId: string; value: number }>({
    certId: '',
    value: 1,
  });

  const zoom =
    certificate && zoomState.certId === certificate.id ? zoomState.value : 1;

  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  const adjustZoom = (delta: number) => {
    if (!certificate) return;
    setZoomState((prev) => {
      const base = prev.certId === certificate.id ? prev.value : 1;
      return {
        certId: certificate.id,
        value: Math.min(2, Math.max(0.75, Math.round((base + delta) * 100) / 100)),
      };
    });
  };

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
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
              <div className="flex flex-col gap-1">
                <h3
                  id="cert-modal-title"
                  className="font-headline text-xl font-semibold text-[#B8F2E6] sm:text-2xl"
                >
                  {certificate.title}
                </h3>
                <p className="text-sm text-[#94A3B8]">
                  {certificate.issuer} &middot; {certificate.badge}
                  {certificate.score ? ` · ${certificate.score}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => adjustZoom(-0.25)}
                  aria-label="Zoom out certificate"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#181818] text-[#CBD5E1] transition-colors hover:border-[#B8F2E6]/45 hover:text-[#B8F2E6]"
                >
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="rounded-lg border border-white/[0.1] bg-[#181818] px-3 py-2 font-mono text-xs font-medium tabular-nums text-[#F1F5F9]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => adjustZoom(0.25)}
                  aria-label="Zoom in certificate"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#181818] text-[#CBD5E1] transition-colors hover:border-[#B8F2E6]/45 hover:text-[#B8F2E6]"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={certificate.imageSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-sm font-semibold text-[#F1F5F9] transition-colors hover:border-[#B8F2E6]/45 hover:text-[#B8F2E6]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Original</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8F2E6] bg-[#B8F2E6] px-4 py-2 text-sm font-semibold text-[#181818] transition-colors hover:bg-[#A7F3D0]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div className="flex max-h-[70vh] items-center justify-center overflow-auto rounded-xl border border-white/[0.08] bg-[#181818] p-4">
              <img
                src={certificate.imageSrc}
                alt={certificate.imageAlt}
                style={{ transform: `scale(${zoom})` }}
                className="max-w-full origin-center rounded-lg transition-transform duration-150"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
