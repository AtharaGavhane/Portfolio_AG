import React from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight, FolderGit2 } from 'lucide-react';
import TiltCard from './TiltCard';
import { MORE_PROJECTS } from '../data/portfolio';

export default function MoreProjectsSection() {
  return (
    <section id="more-projects" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
              // Open Source &amp; Experiments
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              More <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <p className="text-sm text-[#B4BED8]">
            Additional repositories verified directly from GitHub.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_PROJECTS.map((repo, idx) => (
            <motion.div
              key={repo.githubUrl}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <TiltCard maxTilt={5} className="glass-panel group flex h-full flex-col justify-between rounded-2xl p-6 transition-all hover:accent-border-glow">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B1020]">
                      <FolderGit2 className="h-5 w-5 text-[var(--accent-3)]" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#CBD5EC]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: repo.langColor }}
                      />
                      {repo.language}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white group-hover:text-[var(--accent-3)] transition-colors">
                    {repo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B4BED8]">
                    {repo.description}
                  </p>
                </div>

                <a
                  href={repo.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5ECFF] transition-colors hover:text-[var(--accent-3)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  View on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
