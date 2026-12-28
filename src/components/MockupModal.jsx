import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github } from 'lucide-react';
import TiltCard from './TiltCard';

export default function MockupModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[92] flex items-center justify-center bg-[#03040A]/90 backdrop-blur-xl p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} 3D Mockup`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl border border-white/15 bg-[#090E1E] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close mockup"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-3)]">
              3D Device Showcase · Project Preview
            </p>
            <h3 className="mt-1 pr-10 font-display text-2xl font-extrabold text-white">
              {project.title}
            </h3>

            {/* 3D Laptop + Phone Mockup Stage */}
            <div className="relative mt-7 flex items-center justify-center py-4 sm:py-8">
              {/* Laptop Frame */}
              <TiltCard maxTilt={9} className="w-full max-w-xl">
                <div className="rounded-t-2xl border-[6px] border-[#1A223D] bg-[#05060C] p-1 shadow-[0_30px_80px_-20px_var(--glow-1)]">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-lg">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mx-auto h-3.5 w-[108%] -ml-[4%] rounded-b-2xl bg-gradient-to-b from-[#2A355C] to-[#11172B] shadow-xl" />
              </TiltCard>

              {/* Floating Phone Frame */}
              <div className="hidden sm:block absolute -bottom-2 right-2 md:right-8 w-36 rounded-[26px] border-[5px] border-[#1C2647] bg-[#05060C] p-1 shadow-[0_24px_50px_-10px_rgba(0,0,0,0.95)] rotate-3">
                <div className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-white/15" />
                <div className="aspect-[9/16] w-full overflow-hidden rounded-[18px]">
                  <img
                    src={project.image}
                    alt={`${project.title} mobile preview`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-sm text-[#C4CDE6]">{project.description}</p>

            <div className="mt-5 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
