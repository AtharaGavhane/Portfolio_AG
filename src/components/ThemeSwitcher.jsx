import React, { useState } from 'react';
import { Palette, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { THEMES } from '../data/portfolio';

export default function ThemeSwitcher({ themeId, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="no-print fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-2xl p-3 shadow-2xl min-w-[200px]"
          >
            <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B98BA]">
              Color Atmosphere
            </p>
            <div className="flex flex-col gap-1.5">
              {THEMES.map((t) => {
                const active = t.id === themeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onChange(t.id);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-all ${
                      active
                        ? 'bg-white/10 text-white'
                        : 'text-[#B4BED8] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex -space-x-1">
                        {t.swatch.map((color) => (
                          <span
                            key={color}
                            className="h-3.5 w-3.5 rounded-full border border-[#05060C]"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </span>
                      {t.name}
                    </span>
                    {active && <Check className="h-3.5 w-3.5 text-[var(--accent-3)]" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-label="Toggle color theme"
        onClick={() => setOpen((o) => !o)}
        className="glass-panel group flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-105 accent-border-glow"
      >
        <Palette className="h-5 w-5 text-[var(--accent-3)] transition-transform duration-300 group-hover:rotate-12" />
      </button>
    </div>
  );
}
