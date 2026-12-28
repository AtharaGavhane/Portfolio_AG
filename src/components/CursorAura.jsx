import React, { useEffect, useRef, useState } from 'react';
import { CODE_SNIPPETS } from '../data/portfolio';

export default function CursorAura({ accent }) {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 768) return;

    const handleMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = canvas.getContext('2d');
    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const count = isMobile ? 18 : 42;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.35 - 0.08,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [accent]);

  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle drifting particles */}
      <canvas ref={canvasRef} className="h-full w-full opacity-55" />

      {/* Desktop cursor spotlight aura */}
      <div
        className="hidden md:block absolute h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          left: pos.x,
          top: pos.y,
          background: 'radial-gradient(circle, var(--glow-1) 0%, var(--glow-2) 28%, transparent 66%)',
          opacity: 0.22,
          filter: 'blur(42px)',
        }}
      />

      {/* Ambient blurred floating code snippets (desktop only) */}
      <div className="hidden lg:block">
        {CODE_SNIPPETS.map((snippet, idx) => (
          <div
            key={snippet}
            className="absolute font-mono text-[11px] tracking-tight text-[#8DA2D6]/[0.11] select-none whitespace-nowrap animate-float-slow"
            style={{
              top: `${12 + idx * 14}%`,
              left: idx % 2 === 0 ? `${3 + (idx * 2)}%` : undefined,
              right: idx % 2 === 1 ? `${3 + (idx * 1.5)}%` : undefined,
              animationDelay: `${idx * 0.9}s`,
              animationDuration: `${7 + (idx % 3) * 2}s`,
            }}
          >
            {snippet}
          </div>
        ))}
      </div>
    </div>
  );
}
