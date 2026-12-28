import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PreloaderDoor({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('loading'); // 'loading' | 'opening' | 'done'

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setStage('done');
      onComplete?.();
      return;
    }

    let frame;
    const start = performance.now();
    const duration = 1250;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setStage('opening'), 140);
        setTimeout(() => {
          setStage('done');
          onComplete?.();
        }, 1020);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  if (stage === 'done') return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {/* Left studio door */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: stage === 'opening' ? '-100%' : '0%' }}
          transition={{ duration: 0.85, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 border-r border-white/10"
          style={{
            background:
              'linear-gradient(125deg, #05060C 0%, #0A0F20 75%, #111834 100%)',
          }}
        >
          <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--accent-3)] to-transparent opacity-80" />
        </motion.div>

        {/* Right studio door */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: stage === 'opening' ? '100%' : '0%' }}
          transition={{ duration: 0.85, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 border-l border-white/10"
          style={{
            background:
              'linear-gradient(235deg, #05060C 0%, #0A0F20 75%, #111834 100%)',
          }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--accent-2)] to-transparent opacity-80" />
        </motion.div>

        {/* Center flare seam when doors open */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0.4 }}
          animate={{
            opacity: stage === 'opening' ? [0, 1, 0] : 0,
            scaleY: stage === 'opening' ? 1 : 0.4,
          }}
          transition={{ duration: 0.85 }}
          className="absolute inset-y-0 w-24 blur-2xl"
          style={{
            background:
              'linear-gradient(180deg, transparent, var(--accent-3), var(--accent-1), transparent)',
          }}
        />

        {/* Progress readout card */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: stage === 'opening' ? 0 : 1,
            scale: stage === 'opening' ? 0.92 : 1,
          }}
          transition={{ duration: 0.35 }}
          className="relative z-10 flex flex-col items-center gap-5 px-6"
        >
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-[#0B1020]/90 shadow-[0_0_50px_-10px_var(--glow-1)]">
            <span className="font-display text-3xl font-extrabold tracking-tight text-white">
              AG<span className="text-[var(--accent-3)]">.</span>
            </span>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#9AA8CC]">
              Opening 3D Studio
            </p>
            <div className="h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-[width] duration-100 ease-out"
                style={{
                  width: `${progress}%`,
                  background:
                    'linear-gradient(90deg, var(--accent-1), var(--accent-2), var(--accent-3))',
                  boxShadow: '0 0 14px var(--glow-3)',
                }}
              />
            </div>
            <span className="font-mono text-xs text-[#F5F7FF] tabular-nums">{progress}%</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
