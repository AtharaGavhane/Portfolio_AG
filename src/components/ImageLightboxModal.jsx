import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download } from 'lucide-react';

export default function ImageLightboxModal({
  open,
  onClose,
  title,
  subtitle,
  imageUrl,
  primaryHref,
  primaryLabel,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#03040A]/92 backdrop-blur-xl p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0F20] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 sm:px-6 py-4">
              <div className="min-w-0">
                <h3 className="truncate font-display text-base sm:text-lg font-bold text-white">
                  {title}
                </h3>
                {subtitle && <p className="truncate text-xs text-[#9AA8CC]">{subtitle}</p>}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {primaryHref && (
                  <a
                    href={primaryHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_-6px_var(--glow-1)] hover:brightness-110"
                    style={{
                      background: 'linear-gradient(120deg, var(--accent-1), var(--accent-2))',
                    }}
                  >
                    {primaryLabel || 'Open'}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {imageUrl && (
                  <a
                    href={imageUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-[#05060C] p-4 flex items-center justify-center">
              <img
                src={imageUrl}
                alt={title}
                className="max-h-[75vh] w-auto rounded-xl border border-white/10 shadow-2xl object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
