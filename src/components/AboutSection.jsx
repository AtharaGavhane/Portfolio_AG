import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Zap, Award } from 'lucide-react';
import TiltCard from './TiltCard';
import { PROFILE } from '../data/portfolio';

const ICONS = {
  brain: Brain,
  code: Code2,
  zap: Zap,
  award: Award,
};

function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const dur = 1100;
          const step = (now) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left editorial headline & narrative */}
          <motion.div
            initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
              // About Me
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.98] tracking-tight text-white">
              ABOUT <span className="block gradient-text">ME.</span>
            </h2>
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#C6D0E8]">
              {PROFILE.about}
            </p>

            {/* Real-numbers-only counters */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-2xl p-5 transition-all hover:accent-border-glow"
                >
                  <p className="font-display text-3xl sm:text-4xl font-extrabold gradient-text">
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix || ''}
                      suffix={stat.suffix || ''}
                    />
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#B4BED8]">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 4 highlight cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {PROFILE.highlights.map((item, idx) => {
              const Icon = ICONS[item.icon] || Code2;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard className="glass-panel group h-full rounded-3xl p-6 transition-all hover:accent-border-glow">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-[#0B1020] shadow-[0_0_24px_-6px_var(--glow-1)] transition-transform duration-300 group-hover:scale-110"
                    >
                      <Icon className="h-6 w-6 text-[var(--accent-3)]" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B4BED8]">
                      {item.description}
                    </p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
