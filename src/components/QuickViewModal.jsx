import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, ExternalLink, Github, Mail, Award, FileCheck2 } from 'lucide-react';
import {
  PROFILE,
  FEATURED_PROJECTS,
  SKILL_CATEGORIES,
  TIMELINE,
  RESEARCH_AND_COPYRIGHT,
  ACHIEVEMENTS,
} from '../data/portfolio';

export default function QuickViewModal({ open, onClose, onOpenCertificate }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] overflow-y-auto bg-[#03040A]/92 backdrop-blur-xl p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="HR Quick View Summary"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28 }}
            className="mx-auto max-w-4xl rounded-3xl border border-white/15 bg-[#0A0F20] p-6 sm:p-9 text-[#F5F7FF] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="inline-block rounded-full border border-[var(--accent-3)]/40 bg-[var(--accent-3)]/10 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-3)]">
                  30-Second Recruiter Quick View
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {PROFILE.fullName}
                </h2>
                <p className="text-sm font-medium text-[#C4CDE6]">{PROFILE.role}</p>
                <p className="mt-1 text-xs text-[#9AA8CC]">
                  {PROFILE.location} ·{' '}
                  <a href={`mailto:${PROFILE.email}`} className="underline hover:text-white">
                    {PROFILE.email}
                  </a>
                </p>
              </div>

              <div className="no-print flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Quick View"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Links Row */}
            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-[#D5DDF5] hover:text-[var(--accent-3)]"
              >
                <Mail className="h-3.5 w-3.5" /> Email
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#D5DDF5] hover:text-[var(--accent-3)]"
              >
                <ExternalLink className="h-3.5 w-3.5" /> LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#D5DDF5] hover:text-[var(--accent-3)]"
              >
                <Github className="h-3.5 w-3.5" /> GitHub
              </a>
            </div>

            {/* Summary */}
            <div className="mt-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-3)]">
                Summary
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5EC]">{PROFILE.about}</p>
            </div>

            {/* Experience & Education */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {TIMELINE.map((t) => (
                <div key={t.role} className="rounded-2xl border border-white/10 bg-[#060916]/80 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-3)]">
                      {t.type}
                    </span>
                    <span className="font-mono text-[10px] text-[#9AA8CC]">{t.period}</span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-bold text-white">{t.role}</p>
                  <p className="text-xs text-[#B4BED8]">
                    {t.org} {t.badge ? `· ${t.badge}` : ''}
                  </p>
                  {t.points && t.points.length > 0 && (
                    <ul className="mt-2 space-y-1 text-xs text-[#A6B2CF]">
                      {t.points.slice(0, 2).map((p) => (
                        <li key={p}>• {p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Projects Table */}
            <div className="mt-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-3)]">
                Featured Projects (Top 6)
              </h3>
              <div className="mt-3 space-y-2.5">
                {FEATURED_PROJECTS.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#060916]/75 px-4 py-3"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-white">
                        {p.index}. {p.title}
                      </p>
                      <p className="text-xs text-[#A6B2CF]">{p.tech.join(' · ')}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full bg-[var(--accent-1)] px-3 py-1 text-[11px] font-semibold text-white"
                        >
                          Live
                        </a>
                      )}
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold text-[#E5ECFF]"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Research & Copyright */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={RESEARCH_AND_COPYRIGHT.paper.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-[var(--accent-3)]/35 bg-[var(--accent-3)]/10 p-4 hover:bg-[var(--accent-3)]/15"
              >
                <Award className="h-5 w-5 shrink-0 text-[var(--accent-3)] mt-0.5" />
                <div>
                  <p className="font-display text-xs font-bold text-white">IEEE PUNECON Paper</p>
                  <p className="text-[11px] text-[#CBD5EC]">
                    {RESEARCH_AND_COPYRIGHT.paper.title}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={onOpenCertificate}
                className="flex items-start gap-3 rounded-2xl border border-[var(--accent-2)]/35 bg-[var(--accent-2)]/10 p-4 text-left hover:bg-[var(--accent-2)]/15"
              >
                <FileCheck2 className="h-5 w-5 shrink-0 text-[var(--accent-2)] mt-0.5" />
                <div>
                  <p className="font-display text-xs font-bold text-white">
                    Copyright {RESEARCH_AND_COPYRIGHT.copyright.certNumber}
                  </p>
                  <p className="text-[11px] text-[#CBD5EC]">
                    Govt. of India · Registered {RESEARCH_AND_COPYRIGHT.copyright.registeredDate}
                  </p>
                </div>
              </button>
            </div>

            {/* Skills Summary */}
            <div className="mt-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-3)]">
                Technical Skills
              </h3>
              <div className="mt-2 space-y-1.5 text-xs text-[#CBD5EC]">
                {SKILL_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <p key={cat.id}>
                    <span className="font-semibold text-white">{cat.label}:</span>{' '}
                    {cat.items.join(', ')}
                  </p>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="mt-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-3)]">
                Achievements &amp; Certifications
              </h3>
              <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#CBD5EC]">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a.title}>• {a.title}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
