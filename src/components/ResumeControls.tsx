import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Download, ExternalLink, Eye, FileText, X } from 'lucide-react';

export const RESUME_PDF_URL = '/Sathwik-Tumma-Resume.pdf';
export const RESUME_DOWNLOAD_NAME = 'Sathwik-Tumma-Resume.pdf';

interface ResumeActionButtonsProps {
  onView: () => void;
  compact?: boolean;
}

export const ResumeActionButtons: React.FC<ResumeActionButtonsProps> = ({
  onView,
  compact = false,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadClick = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {/* Animated View Resume Button */}
      <motion.button
        type="button"
        onClick={onView}
        data-cursor="VIEW PDF"
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#E86F2C]/55 bg-[#1B1815] font-medium text-[#F4EFE6] shadow-[0_8px_24px_-8px_rgba(232,111,44,0.4)] transition-colors hover:border-[#E86F2C] ${
          compact ? 'px-4 py-2.5 text-xs' : 'px-5 py-3 text-xs sm:py-3.5'
        }`}
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#E86F2C]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <Eye className="relative z-10 h-4 w-4 text-[#E86F2C] transition-transform duration-300 group-hover:scale-110" />
        <span className="relative z-10">View Resume</span>
      </motion.button>

      {/* Animated Download PDF Button */}
      <motion.a
        href={RESUME_PDF_URL}
        download={RESUME_DOWNLOAD_NAME}
        onClick={handleDownloadClick}
        data-cursor="DOWNLOAD"
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#E86F2C] font-semibold text-[#0A0908] shadow-[0_10px_28px_-8px_rgba(232,111,44,0.55)] transition-colors hover:bg-[#F59E0B] ${
          compact ? 'px-4 py-2.5 text-xs' : 'px-5 py-3 text-xs sm:py-3.5'
        }`}
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        {downloaded ? (
          <Check className="relative z-10 h-4 w-4 transition-transform" />
        ) : (
          <Download className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        )}
        <span className="relative z-10">{downloaded ? 'Downloading...' : 'Resume PDF'}</span>
      </motion.a>
    </div>
  );
};

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0A0908]/85 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="atelier-glass flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl p-4 sm:p-6"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4EFE6]/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E86F2C]/15 text-[#E86F2C]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#F4EFE6] sm:text-lg">
                    Sathwik Tumma — Master Resume
                  </h3>
                  <p className="font-mono text-[11px] text-[#ABA398]">
                    Single-Page ATS PDF · Updated 2026
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <motion.a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] px-3.5 py-2 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#7FA3B8]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">New Tab</span>
                </motion.a>

                <motion.a
                  href={RESUME_PDF_URL}
                  download={RESUME_DOWNLOAD_NAME}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E86F2C] px-4 py-2 text-xs font-semibold text-[#0A0908] transition-colors hover:bg-[#F59E0B]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </motion.a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] text-[#F4EFE6] transition-colors hover:border-[#E86F2C] hover:text-[#E86F2C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Preview (Desktop/Tablet) + Mobile Action Fallback */}
            <div className="mt-4 flex-1 overflow-hidden rounded-2xl border border-[#F4EFE6]/10 bg-[#13110F]">
              <iframe
                src={`${RESUME_PDF_URL}#view=FitH`}
                title="Sathwik Tumma PDF Resume"
                className="hidden h-[70dvh] w-full bg-white sm:block"
              />
              <div className="flex flex-col items-center justify-center gap-4 px-5 py-12 text-center sm:hidden">
                <FileText className="h-10 w-10 text-[#E86F2C]" />
                <div className="space-y-1">
                  <p className="font-display text-lg font-bold text-[#F4EFE6]">
                    Ready to View or Download
                  </p>
                  <p className="text-xs leading-relaxed text-[#ABA398]">
                    Mobile browsers handle PDFs best natively. Open in your built-in viewer or save a copy directly.
                  </p>
                </div>
                <div className="flex w-full flex-col gap-2.5 pt-2">
                  <a
                    href={RESUME_PDF_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F4EFE6]/20 bg-[#1B1815] py-3 text-xs font-semibold text-[#F4EFE6]"
                  >
                    <ExternalLink className="h-4 w-4 text-[#E86F2C]" />
                    <span>Open PDF in Browser</span>
                  </a>
                  <a
                    href={RESUME_PDF_URL}
                    download={RESUME_DOWNLOAD_NAME}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E86F2C] py-3 text-xs font-semibold text-[#0A0908]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF Copy</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
