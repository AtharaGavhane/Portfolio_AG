import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, FileCheck2, ExternalLink, Eye, BookOpen, ShieldCheck, ZoomIn } from 'lucide-react';
import TiltCard from './TiltCard';
import { RESEARCH_AND_COPYRIGHT } from '../data/portfolio';

export default function ResearchSection({ onOpenCertificate, onOpenPaper }) {
  const { paper, copyright } = RESEARCH_AND_COPYRIGHT;
  const [paperOk, setPaperOk] = useState(true);
  const [copyrightOk, setCopyrightOk] = useState(true);

  return (
    <section id="research" className="relative py-20 sm:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background: 'linear-gradient(120deg, var(--accent-1), var(--accent-2), var(--accent-3))',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
            // Publications &amp; Intellectual Property
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Research &amp; <span className="gradient-text">Copyright</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#B4BED8]">
            Peer-reviewed IEEE conference publication and registered Government of India copyright for AI-powered missing person retrieval.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {/* IEEE Paper Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <TiltCard className="glass-panel flex h-full flex-col overflow-hidden rounded-[28px] p-6 sm:p-8 accent-border-glow">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-3)]/50 bg-[var(--accent-3)]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#E0F9FF]">
                  <Award className="h-3.5 w-3.5 text-[var(--accent-3)]" />
                  {paper.badge}
                </span>
                <span className="font-mono text-xs text-[#9AA8CC]">IEEE PUNECON 2025</span>
              </div>

              {/* Paper Visual Preview — full uncropped image */}
              <button
                type="button"
                onClick={paperOk ? onOpenPaper : undefined}
                disabled={!paperOk}
                className={`group relative mt-5 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#060916] p-2 text-left focus:outline-none ${
                  paperOk ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                {paperOk ? (
                  <>
                    <img
                      src={paper.image}
                      alt={paper.title}
                      onError={() => setPaperOk(false)}
                      className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#05060C]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      <ZoomIn className="h-3.5 w-3.5 text-[var(--accent-3)]" />
                      Expand
                    </span>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <BookOpen className="h-10 w-10 text-[var(--accent-3)]" />
                    <p className="mt-3 font-display text-sm font-bold text-white">
                      IEEE Xplore Document #11378635
                    </p>
                  </div>
                )}
              </button>

              <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold leading-snug text-white">
                {paper.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#C4CDE6]">{paper.venue}</p>
              <p className="mt-1 text-xs font-medium text-[#9AA8CC]">{paper.role}</p>

              <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_-6px_var(--glow-1)] transition-all hover:brightness-110"
                  style={{
                    background: 'linear-gradient(120deg, var(--accent-1), var(--accent-2))',
                  }}
                >
                  {paper.buttonLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                {paperOk && (
                  <button
                    type="button"
                    onClick={onOpenPaper}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/15"
                  >
                    <ZoomIn className="h-3.5 w-3.5 text-[var(--accent-3)]" />
                    View Paper
                  </button>
                )}
              </div>
            </TiltCard>
          </motion.div>

          {/* Indian Copyright Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <TiltCard className="glass-panel flex h-full flex-col overflow-hidden rounded-[28px] p-6 sm:p-8 border-[var(--accent-2)]/40 hover:accent-border-glow">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-2)]/50 bg-[var(--accent-2)]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#EDE8FF]">
                  <FileCheck2 className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                  {copyright.badge}
                </span>
                <span className="font-mono text-xs text-[#9AA8CC]">{copyright.certNumber}</span>
              </div>

              {/* Official copyright preview image — full uncropped */}
              <button
                type="button"
                onClick={onOpenCertificate}
                className="group relative mt-5 flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#060916] p-2 text-center focus:outline-none cursor-pointer"
              >
                {copyrightOk ? (
                  <>
                    <img
                      src={copyright.image}
                      alt={copyright.title}
                      onError={() => setCopyrightOk(false)}
                      className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#05060C]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      <Eye className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                      Open PDF
                    </span>
                  </>
                ) : (
                  <div className="p-6">
                    <div className="absolute inset-3 rounded-xl border border-dashed border-[var(--accent-2)]/40" />
                    <ShieldCheck className="mx-auto h-11 w-11 text-[var(--accent-2)]" />
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#A6B2CF]">
                      {copyright.authority}
                    </p>
                    <p className="mt-1 font-display text-lg font-extrabold gradient-text">
                      {copyright.certNumber}
                    </p>
                    <p className="mt-1 text-xs text-[#9AA8CC]">
                      Registered {copyright.registeredDate}
                    </p>
                  </div>
                )}
              </button>

              <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold leading-snug text-white">
                {copyright.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#C4CDE6]">
                {copyright.authority} · Certificate No. {copyright.certNumber}
              </p>
              <p className="mt-1 text-xs font-medium text-[#9AA8CC]">
                {copyright.role} · {copyright.note}
              </p>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={onOpenCertificate}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-2)]/60 bg-[var(--accent-2)]/20 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[var(--accent-2)]/35 hover:shadow-[0_0_24px_-6px_var(--glow-2)]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {copyright.buttonLabel}
                </button>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
