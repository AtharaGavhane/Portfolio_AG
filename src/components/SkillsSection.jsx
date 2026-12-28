import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio';

export default function SkillsSection() {
  const [selected, setSelected] = useState('all');

  const categories = SKILL_CATEGORIES.filter((c) => c.id !== 'all');
  const visible = selected === 'all' ? categories : categories.filter((c) => c.id === selected);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
              // Technical Arsenal
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Skills &amp; <span className="gradient-text">Stack</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((cat) => {
              const active = selected === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelected(cat.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-[var(--accent-3)]/70 bg-[var(--accent-1)]/25 text-white shadow-[0_0_20px_-6px_var(--glow-1)]'
                      : 'border-white/12 bg-[#0B1020]/80 text-[#B4BED8] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((cat, idx) => (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-panel rounded-3xl p-6 transition-all hover:accent-border-glow"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-lg font-bold text-white">{cat.label}</h3>
                <span className="font-mono text-xs text-[var(--accent-3)]">
                  {String(cat.items.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-white/12 bg-[#060916]/90 px-3 py-2 text-xs font-medium text-[#E5ECFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-3)]/60 hover:text-white hover:shadow-[0_0_16px_-6px_var(--glow-3)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
