import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, FileWarning, FileText } from 'lucide-react';
import { checkAssetExists } from '../utils/assetProbe';

export default function PdfViewerModal({
  open,
  onClose,
  title,
  subtitle,
  fileUrl,
  downloadName,
  expectedPath,
}) {
  const [exists, setExists] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      const ua = navigator.userAgent || '';
      setIsMobile(window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(ua));
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    if (!open || !fileUrl) return;
    let active = true;
    setExists(null);
    checkAssetExists(fileUrl).then((ok) => {
      if (active) setExists(ok);
    });
    return () => {
      active = false;
    };
  }, [open, fileUrl]);

  // Continuous scrollable multi-page PDF parameters (shows ALL pages, e.g. both pages of copyright PDF)
  const viewerUrl = `${fileUrl}#toolbar=1&navpanes=0&view=FitH&scrollbar=1`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#03040A]/92 backdrop-blur-xl p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0F20] shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 sm:px-6 py-4">
              <div className="min-w-0">
                <h3 className="truncate font-display text-base sm:text-lg font-bold text-white">
                  {title}
                </h3>
                {subtitle && <p className="truncate text-xs text-[#9AA8CC]">{subtitle}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {exists === true && (
                  <>
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open PDF
                    </a>
                    <a
                      href={fileUrl}
                      download={downloadName || true}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-1)] px-3.5 py-2 text-xs font-semibold text-white hover:brightness-110"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close document viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="relative flex-1 overflow-auto bg-[#05060C]">
              {exists === null && (
                <div className="flex h-full items-center justify-center text-sm text-[#9AA8CC]">
                  Loading document...
                </div>
              )}

              {exists === true && !isMobile && (
                <object
                  data={viewerUrl}
                  type="application/pdf"
                  className="block h-full min-h-[74vh] w-full"
                  aria-label={title}
                >
                  <iframe
                    src={viewerUrl}
                    title={title}
                    className="h-full min-h-[74vh] w-full border-0"
                  />
                </object>
              )}

              {exists === true && isMobile && (
                <div className="flex h-full flex-col items-center justify-center gap-5 p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--accent-1)]/40 bg-[var(--accent-1)]/15">
                    <FileText className="h-8 w-8 text-[var(--accent-3)]" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-white">{title}</h4>
                    <p className="mt-1.5 max-w-xs text-sm text-[#B4BED8]">
                      Open or download the PDF to view all pages clearly on mobile.
                    </p>
                  </div>
                  <div className="flex w-full max-w-xs flex-col gap-2.5">
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-1)] px-5 py-3 text-sm font-semibold text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open PDF
                    </a>
                    <a
                      href={fileUrl}
                      download={downloadName || true}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </a>
                  </div>
                </div>
              )}

              {exists === false && (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-400/10">
                    <FileWarning className="h-8 w-8 text-amber-300" />
                  </div>
                  <h4 className="mt-5 font-display text-xl font-bold text-white">
                    PDF File Not Found
                  </h4>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#B4BED8]">
                    Expected file at{' '}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white">
                      {expectedPath}
                    </code>
                    . Add the file to that path and refresh to preview and download it.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
