import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, BookOpenCheck, Sparkles, Rocket, Eye } from 'lucide-react';
import TiltCard from './TiltCard';
import ImageLightboxModal from './ImageLightboxModal';
import { ACHIEVEMENTS } from '../data/portfolio';

const ICON_MAP = {
  shield: ShieldCheck,
  book: BookOpenCheck,
  sparkles: Sparkles,
  rocket: Rocket,
};

export default function AchievementsSection() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [brokenImages, setBrokenImages] = useState({});

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-3)]">
              // Recognition
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Achievements &amp; <span className="gradient-text">Certifications</span>
            </h2>
          </div>
          <p className="text-sm text-[#B4BED8]">
            Click &ldquo;View Certificate&rdquo; on any card to inspect it full-size.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Sparkles;
            const hasImage = item.certificateImage && !brokenImages[item.title];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
              >
                <TiltCard className="glass-panel group flex h-full flex-col overflow-hidden rounded-3xl transition-all hover:accent-border-glow">
                  {/* Unique certificate image preview (object-cover, clean aspect ratio, zero distortion) */}
                  {hasImage && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(item)}
                      className="relative block aspect-[16/11] w-full overflow-hidden border-b border-white/10 bg-[#060916] focus:outline-none cursor-pointer"
                    >
                      <img
                        src={item.certificateImage}
                        alt={`${item.title} certificate`}
                        loading="lazy"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.title]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-1)]/40 bg-[var(--accent-1)]/15 shadow-[0_0_20px_-6px_var(--glow-1)]">
                        <Icon className="h-5 w-5 text-[var(--accent-3)]" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AA8CC]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#B4BED8]">
                      {item.description}
                    </p>

                    {hasImage && (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(item)}
                        className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-3)] hover:text-white transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Certificate
                      </button>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full-Resolution Uncropped Certificate Popup */}
      <ImageLightboxModal
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert ? selectedCert.title : ''}
        subtitle={selectedCert ? selectedCert.description : ''}
        imageUrl={selectedCert ? selectedCert.certificateImage : ''}
      />
    </section>
  );
}
