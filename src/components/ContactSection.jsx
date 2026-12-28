import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Linkedin, Github, MapPin, FileText, ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { PROFILE } from '../data/portfolio';

export default function ContactSection({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[36px] border border-white/15 bg-gradient-to-br from-[#0E1632]/90 via-[#080C1B]/95 to-[#05060C] p-8 sm:p-12 lg:p-14 shadow-[0_30px_90px_-24px_rgba(0,0,0,0.95)]"
        >
          {/* Ambient corner glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-35 blur-[100px]"
            style={{ background: 'var(--accent-1)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-30 blur-[100px]"
            style={{ background: 'var(--accent-2)' }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
              // Let&apos;s Connect
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Ready to Build Something <span className="gradient-text">Remarkable?</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#C4CDE6]">
              Open to full-time Software Engineering, Full-Stack, and AI/Data Science roles. Reach out directly via email, LinkedIn, or GitHub.
            </p>

            {/* Primary Email Pill with one-click Copy */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[0_0_32px_-8px_var(--glow-1)] transition-all hover:brightness-110"
                style={{
                  background: 'linear-gradient(120deg, var(--accent-1), var(--accent-2))',
                }}
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>

              <MagneticButton
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-white/[0.14]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--accent-3)]" />
                    Copy Email
                  </>
                )}
              </MagneticButton>
            </div>

            {/* Social & Resume Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1020]/90 px-4 py-2 text-xs font-semibold text-[#E5ECFF] transition-all hover:border-[var(--accent-1)]/60 hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5 text-[var(--accent-3)]" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1020]/90 px-4 py-2 text-xs font-semibold text-[#E5ECFF] transition-all hover:border-[var(--accent-2)]/60 hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                GitHub
                <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1020]/90 px-4 py-2 text-xs font-semibold text-[#E5ECFF] transition-all hover:border-[var(--accent-3)]/60 hover:text-white"
              >
                <FileText className="h-3.5 w-3.5 text-[var(--accent-3)]" />
                Resume PDF
              </button>
            </div>

            <p className="mt-7 inline-flex items-center gap-1.5 text-xs text-[#9AA8CC]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-3)]" />
              {PROFILE.location}
            </p>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#8B98BA]">
          <p>
            © {new Date().getFullYear()} <span className="font-semibold text-[#DCE4FF]">{PROFILE.fullName}</span>. Crafted with React, Three.js &amp; Framer Motion.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono uppercase tracking-[0.16em] text-[#A6B2CF] hover:text-[var(--accent-3)] transition-colors"
          >
            Back to Top ↑
          </button>
        </footer>
      </div>
    </section>
  );
}
