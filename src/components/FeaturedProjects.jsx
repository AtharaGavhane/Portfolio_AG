import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Award, FileCheck2, Laptop, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolio';

export default function FeaturedProjects({ onOpenMockup }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
              // Selected Works
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B4BED8]">
            Hover or tap any vertical panel to expand it in 3D, explore verified architecture details, and launch live demos or source repositories.
          </p>
        </div>

        {/* Desktop: Tall Expanding Accordion Cards */}
        <div className="hidden lg:flex h-[540px] w-full items-stretch gap-3 perspective-1200">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-expanded={isActive}
                className={`group relative overflow-visible rounded-[32px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none ${
                  isActive ? 'flex-[5.2]' : 'flex-[0.95]'
                }`}
              >
                {/* Glow aura behind active card */}
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-[34px] opacity-55 blur-xl transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${project.accent}66, var(--accent-2)44)`,
                    }}
                  />
                )}

                {/* Card inner surface */}
                <div
                  className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[32px] border transition-colors duration-500 ${
                    isActive
                      ? 'border-[var(--accent-1)]/60 bg-[#080C1C]'
                      : 'border-white/12 bg-[#070A16] hover:border-white/30'
                  }`}
                >
                  {/* Background image with smooth zoom + dark gradient scrim */}
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                      isActive
                        ? 'scale-105 opacity-35'
                        : 'scale-100 opacity-50 group-hover:scale-110 group-hover:opacity-70'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#05060C]/95 via-[#060916]/88 to-[#05060C]/45'
                        : 'bg-gradient-to-t from-[#05060C]/92 via-[#05060C]/45 to-[#05060C]/75'
                    }`}
                  />

                  {/* Collapsed Vertical Strip Label */}
                  {!isActive && (
                    <div className="relative z-10 flex h-full flex-col items-center justify-between py-6 px-2">
                      <span className="font-mono text-xs font-bold text-[#DCE4FF]">
                        {project.index}
                      </span>
                      <span
                        className="font-display text-sm font-bold tracking-wide text-white/90 whitespace-nowrap"
                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                      >
                        {project.shortTitle}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: project.accent, boxShadow: `0 0 12px ${project.accent}` }}
                      />
                    </div>
                  )}

                  {/* Expanded Active Card Content */}
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 grid h-full grid-cols-12 gap-6 p-8"
                      >
                        {/* Left column: details */}
                        <div className="col-span-7 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[var(--accent-3)]">
                                {project.index}
                              </span>
                              <span className="text-xs text-[#9AA8CC]">· {project.period}</span>
                              {project.badges.map((badge) => (
                                <span
                                  key={badge}
                                  className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-3)]/45 bg-[var(--accent-3)]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#E0F9FF]"
                                >
                                  {badge.includes('IEEE') ? (
                                    <Award className="h-3 w-3 text-[var(--accent-3)]" />
                                  ) : badge.includes('Copyright') ? (
                                    <FileCheck2 className="h-3 w-3 text-[var(--accent-3)]" />
                                  ) : (
                                    <Sparkles className="h-3 w-3 text-[var(--accent-3)]" />
                                  )}
                                  {badge}
                                </span>
                              ))}
                            </div>

                            <h3 className="mt-4 font-display text-2xl xl:text-[28px] font-extrabold leading-tight text-white">
                              {project.title}
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-[#CBD5EC]">
                              {project.description}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {project.tech.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#E5ECFF]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Buttons: Live Demo ON TOP, GitHub BELOW (hide if missing) */}
                          <div className="mt-5 flex flex-col items-start gap-2.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_-6px_var(--glow-1)] transition-all hover:brightness-110"
                                  style={{
                                    background: 'linear-gradient(120deg, var(--accent-1), var(--accent-2))',
                                  }}
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                  Live Demo
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenMockup(project);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.07] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-white/[0.15]"
                              >
                                <Laptop className="h-3.5 w-3.5 text-[var(--accent-3)]" />
                                3D Mockup
                              </button>
                            </div>

                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B1020]/90 px-5 py-2 text-xs font-semibold text-[#E5ECFF] transition-all hover:border-[var(--accent-3)]/60 hover:text-white"
                              >
                                <Github className="h-3.5 w-3.5" />
                                GitHub
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Right column: 3D pop-forward preview window */}
                        <div className="col-span-5 flex items-center justify-center">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotateY: -14 }}
                            animate={{ opacity: 1, scale: 1, rotateY: -6 }}
                            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenMockup(project);
                            }}
                            className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl border border-white/25 bg-[#05060C] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9),0_0_32px_-10px_var(--glow-1)] transition-transform duration-500 hover:scale-[1.06] hover:-translate-y-2"
                          >
                            <img
                              src={project.image}
                              alt={`${project.title} preview`}
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#05060C]/45 via-transparent to-white/10" />
                            <div className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#05060C]/85 px-3 py-1 font-mono text-[10px] font-semibold text-[var(--accent-3)] backdrop-blur-md">
                              {project.metric}
                            </div>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet: Stacked Responsive Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:hidden">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060C] via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#05060C]/80 px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--accent-3)] backdrop-blur-md">
                  {project.index} · {project.metric}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                {project.badges.length > 0 && (
                  <div className="mb-2.5 flex flex-wrap gap-1.5">
                    {project.badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full border border-[var(--accent-3)]/40 bg-[var(--accent-3)]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#E0F9FF]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}

                <p className="text-[11px] text-[#9AA8CC]">{project.period}</p>
                <h3 className="mt-1 font-display text-xl font-bold leading-snug text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C4CDE6]">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-[#DCE4FF]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Live Demo on top, GitHub below */}
                <div className="mt-6 flex flex-col gap-2 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white"
                      style={{
                        background: 'linear-gradient(120deg, var(--accent-1), var(--accent-2))',
                      }}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
