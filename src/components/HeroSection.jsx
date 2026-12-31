import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Briefcase, Download, Zap, MapPin } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { PROFILE } from '../data/portfolio';

export default function HeroSection({ onOpenQuickView, onOpenResume }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [photoOk, setPhotoOk] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 768) return;
    let raf = null;
    let latest = { x: 0, y: 0 };
    const handleMove = (e) => {
      latest = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
      if (!raf) {
        raf = requestAnimationFrame(() => {
          setParallax(latest);
          raf = null;
        });
      }
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden pt-[84px]"
    >
      {/* Subtle architectural background grid */}
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_78%)]" />

      {/* Deep cinematic studio spotlight behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full opacity-40 blur-[145px] animate-pulse-slow"
        style={{
          background:
            'radial-gradient(circle, var(--accent-1) 0%, var(--accent-2) 52%, transparent 78%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[30%] left-1/2 h-[340px] w-[520px] -translate-x-1/2 rounded-full opacity-25 blur-[110px]"
        style={{ background: 'var(--accent-3)' }}
      />

      {/* Editorial Layered FULL NAME Typography BEHIND the cutout portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[46%] sm:top-[48%] z-[1] flex flex-col items-center justify-center select-none overflow-hidden"
        style={{
          transform: `translate3d(${parallax.x * -30}px, calc(-50% + ${parallax.y * -14}px), 0)`,
          transition: 'transform 0.18s ease-out',
        }}
      >
        <span
          className="font-display text-[17vw] sm:text-[14vw] lg:text-[178px] xl:text-[204px] font-black uppercase tracking-[0.06em] leading-[0.86] whitespace-nowrap"
          style={{
            background:
              'linear-gradient(180deg, rgba(245,247,255,0.22) 0%, rgba(124,92,255,0.16) 55%, rgba(37,99,255,0.06) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(190, 210, 255, 0.14)',
          }}
        >
          {PROFILE.firstName}
        </span>
        <span
          className="font-display text-[17vw] sm:text-[14vw] lg:text-[178px] xl:text-[204px] font-black uppercase tracking-[0.08em] leading-[0.88] whitespace-nowrap"
          style={{
            background:
              'linear-gradient(180deg, rgba(34,211,238,0.16) 0%, rgba(37,99,255,0.14) 55%, rgba(5,6,12,0.02) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(34, 211, 238, 0.12)',
          }}
        >
          {PROFILE.lastName}
        </span>
      </div>

      {/* Main Hero Grid — Seamless Frameless Transparent Cutout Overlapping Full Name */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-end gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-4 lg:px-8">
        {/* Left: Bold Headline & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start pt-8 lg:col-span-4 lg:pt-0 lg:pb-14 z-20"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1020]/80 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-3)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-3)]" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#D8E2FF]">
              Open to Opportunities
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-extrabold leading-[1.02] tracking-tight text-white">
            Hi, I&apos;m{' '}
            <span className="block gradient-text drop-shadow-[0_0_32px_var(--glow-1)]">
              {PROFILE.firstName}
            </span>
            <span className="block">{PROFILE.lastName}</span>
          </h1>

          <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[#A6B2CF]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-3)]" />
            {PROFILE.location}
          </p>

          <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#C4CDE6]">
            {PROFILE.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <MagneticButton
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_30px_-6px_var(--glow-1)] transition-all hover:brightness-110"
              style={{
                background: 'linear-gradient(120deg, var(--accent-1), var(--accent-2))',
              }}
            >
              <Briefcase className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              View Projects
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B1020]/75 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[var(--accent-3)]/60 hover:bg-white/10"
            >
              <Download className="h-4 w-4 text-[var(--accent-3)]" />
              Resume
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={onOpenQuickView}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-3)]/35 bg-[var(--accent-3)]/10 px-4 py-2.5 text-sm font-semibold text-[#D6F7FF] transition-all hover:bg-[var(--accent-3)]/20"
            >
              <Zap className="h-4 w-4 text-[var(--accent-3)]" />
              Quick View
            </MagneticButton>
          </div>
        </motion.div>

        {/* Center: Frameless Transparent PNG Cutout Standing in Front of Full Name */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-end justify-center self-end lg:col-span-5 h-[440px] sm:h-[540px] lg:h-[calc(100vh-88px)] lg:max-h-[780px] perspective-1200"
        >
          {/* Subtle 3D orbital halo ring behind shoulders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[22%] left-1/2 h-[300px] w-[300px] sm:h-[390px] sm:w-[390px] -translate-x-1/2 rounded-full border border-[var(--accent-1)]/28 opacity-65"
            style={{
              boxShadow: 'inset 0 0 90px -15px var(--glow-1), 0 0 110px -18px var(--glow-2)',
              transform: `translate3d(calc(-50% + ${parallax.x * -14}px), ${parallax.y * -8}px, 0)`,
              transition: 'transform 0.25s ease-out',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[17%] left-1/2 h-[360px] w-[360px] sm:h-[470px] sm:w-[470px] -translate-x-1/2 rounded-full border border-dashed border-[var(--accent-3)]/20 animate-[spin_46s_linear_infinite]"
          />

          {photoOk ? (
            <div
              className="relative h-full w-full flex items-end justify-center pointer-events-none select-none preserve-3d"
              style={{
                transform: `translate3d(${parallax.x * 16}px, ${parallax.y * 8}px, 0) rotateY(${parallax.x * 4}deg) rotateX(${parallax.y * -2}deg)`,
                transition: 'transform 0.18s ease-out',
              }}
            >
              <img
                src={PROFILE.photoPath}
                alt={PROFILE.fullName}
                onError={() => setPhotoOk(false)}
                className="h-full w-auto max-w-none object-contain object-bottom"
                style={{
                  filter:
                    'drop-shadow(0 -10px 44px color-mix(in srgb, var(--accent-1) 36%, transparent)) drop-shadow(0 0 18px color-mix(in srgb, var(--accent-3) 18%, transparent))',
                }}
              />
            </div>
          ) : (
            <div className="mb-24 flex h-44 w-44 items-center justify-center rounded-full border border-white/20 bg-[#0B1020]/90">
              <span className="font-display text-6xl font-black gradient-text">
                {PROFILE.initials}
              </span>
            </div>
          )}

          {/* Soft bottom gradient fade dissolving portrait seamlessly into #05060C */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-24%] bottom-0 h-28 bg-gradient-to-t from-[#05060C] via-[#05060C]/75 to-transparent"
          />
        </motion.div>

        {/* Right: Bold Role Lockup & Highlight Chips */}
        <motion.div
          initial={{ opacity: 0, x: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start pb-16 lg:pb-14 lg:items-end lg:text-right lg:col-span-3 z-20"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
            // Specialization
          </span>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-white">
            AI &amp; DATA SCIENCE
            <span className="block gradient-text">ENGINEER</span>
          </h2>
          <p className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#DCE4FF]">
            FULL-STACK
            <span className="block text-[#9AA8CC]">DEVELOPER</span>
          </p>

          <div className="mt-5 flex flex-wrap gap-2 lg:justify-end">
            {PROFILE.floatingChips.map((chip) => (
              <span
                key={chip.label}
                className="rounded-full border border-white/12 bg-[#0B1020]/80 px-3 py-1.5 text-[11px] font-medium text-[#D5DDF5] backdrop-blur-md"
              >
                {chip.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-5 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#A6B2CF] transition-colors hover:text-white"
        aria-label="Scroll to About section"
      >
        <div className="flex h-8 w-5 items-start justify-center rounded-full border border-white/30 bg-[#05060C]/40 p-1 backdrop-blur-sm">
          <span className="h-1.5 w-1 rounded-full bg-[var(--accent-3)] animate-bounce" />
        </div>
        <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.22em]">
          Scroll <ArrowDown className="h-2.5 w-2.5" />
        </span>
      </button>
    </section>
  );
}
