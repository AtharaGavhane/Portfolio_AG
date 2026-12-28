import React, { useEffect, useState } from 'react';
import { FileText, Zap, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'office', label: '3D Studio' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenQuickView, onOpenResume }) {
  const [active, setActive] = useState('hero');
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      // Update active section
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActive(offsets[0].id);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05060C]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)]'
          : 'bg-[#05060C]/70 backdrop-blur-lg border-b border-white/5'
      }`}
    >
      {/* Top scroll progress hairline */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/5">
        <div
          className="h-full transition-[width] duration-75 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--accent-1), var(--accent-2), var(--accent-3))',
            boxShadow: '0 0 12px var(--glow-3)',
          }}
        />
      </div>

      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram Logo */}
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0B1020] font-display text-sm font-extrabold tracking-tight text-white shadow-[0_0_20px_-6px_var(--glow-1)] transition-transform duration-300 group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <span className="font-display text-lg font-extrabold tracking-wider text-white">
            ATHARAV<span className="text-[var(--accent-3)]">.</span>
          </span>
        </button>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-[#0B1020]/90 p-1.5 backdrop-blur-xl"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-[#A6B2CF] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[var(--accent-1)]/60"
                    style={{
                      background:
                        'linear-gradient(135deg, color-mix(in srgb, var(--accent-1) 35%, transparent), color-mix(in srgb, var(--accent-2) 25%, transparent))',
                      boxShadow: '0 0 22px -6px var(--glow-1)',
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenQuickView}
            className="flex items-center gap-1.5 rounded-full border border-[var(--accent-3)]/40 bg-[var(--accent-3)]/10 px-3.5 py-2 text-xs font-semibold text-[#D6F7FF] transition-all hover:bg-[var(--accent-3)]/20 hover:shadow-[0_0_20px_-6px_var(--glow-3)]"
          >
            <Zap className="h-3.5 w-3.5 text-[var(--accent-3)]" />
            Quick View
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.12]"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0B1020] text-white"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#05060C]/98 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    active === item.id
                      ? 'bg-[var(--accent-1)]/20 text-white border border-[var(--accent-1)]/40'
                      : 'text-[#B4BED8] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-2 flex gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenQuickView();
                  }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--accent-3)]/40 bg-[var(--accent-3)]/10 px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <Zap className="h-3.5 w-3.5 text-[var(--accent-3)]" />
                  Quick View
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResume();
                  }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Resume
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
