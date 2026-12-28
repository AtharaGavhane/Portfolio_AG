import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { TIMELINE } from '../data/portfolio';

export default function TimelineSection() {
  return (
    <section id="timeline" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
            // Journey
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div className="relative pl-8 sm:pl-12">
          {/* Glowing vertical rail */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px]"
            style={{
              background:
                'linear-gradient(180deg, var(--accent-3), var(--accent-1), var(--accent-2), transparent)',
            }}
          />

          <div className="flex flex-col gap-8">
            {TIMELINE.map((item, idx) => {
              const isExp = item.type === 'experience';
              return (
                <motion.div
                  key={item.role}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Node icon */}
                  <div
                    className="absolute -left-8 sm:-left-12 top-6 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/25 bg-[#0B1020] shadow-[0_0_20px_-4px_var(--glow-1)]"
                  >
                    {isExp ? (
                      <Briefcase className="h-4 w-4 text-[var(--accent-3)]" />
                    ) : (
                      <GraduationCap className="h-4 w-4 text-[var(--accent-2)]" />
                    )}
                  </div>

                  <div className="glass-panel rounded-3xl p-6 sm:p-7 transition-all hover:accent-border-glow">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--accent-3)]">
                        {isExp ? 'Experience' : 'Education'}
                      </span>
                      <span className="font-mono text-xs text-[#9AA8CC]">{item.period}</span>
                    </div>

                    <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white">
                      {item.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2.5">
                      <p className="text-sm font-medium text-[#C4CDE6]">{item.org}</p>
                      {item.badge && (
                        <span className="rounded-full border border-[var(--accent-2)]/50 bg-[var(--accent-2)]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#EAE4FF]">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {item.points && item.points.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#B4BED8]">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-3)]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
