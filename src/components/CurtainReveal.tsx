import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

interface CurtainRevealProps {
  open: boolean;
  onComplete: () => void;
}

export function CurtainReveal({ open, onComplete }: CurtainRevealProps) {
  const prefersReduced = useReducedMotion();
  const [parting, setParting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setParting(false);
    const delay = prefersReduced ? 200 : 1200;
    const t1 = window.setTimeout(() => setParting(true), delay);
    const t2 = window.setTimeout(() => onComplete(), delay + (prefersReduced ? 200 : 1150));
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [open, onComplete, prefersReduced]);

  const handleSkip = () => {
    setParting(true);
    window.setTimeout(onComplete, 900);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          onClick={handleSkip}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleSkip()}
          aria-label="Enter portfolio showcase"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[200] cursor-pointer overflow-hidden"
        >
          {/* Left Velvet Curtain Panel */}
          <motion.div
            animate={{ x: parting ? '-104%' : '0%' }}
            transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
            className="curtain-pleat-left absolute inset-y-0 left-0 w-1/2 shadow-[8px_0_40px_rgba(0,0,0,0.45)]"
          >
            <div className="gold-border-strip absolute inset-y-0 right-0 w-4 border-x border-[#FCE29A]/70 sm:w-5" />
            <div className="gold-border-strip absolute inset-x-0 bottom-0 h-5 border-t border-[#FCE29A]/70" />
          </motion.div>

          {/* Right Velvet Curtain Panel */}
          <motion.div
            animate={{ x: parting ? '104%' : '0%' }}
            transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
            className="curtain-pleat-right absolute inset-y-0 right-0 w-1/2 shadow-[-8px_0_40px_rgba(0,0,0,0.45)]"
          >
            <div className="gold-border-strip absolute inset-y-0 left-0 w-4 border-x border-[#FCE29A]/70 sm:w-5" />
            <div className="gold-border-strip absolute inset-x-0 bottom-0 h-5 border-t border-[#FCE29A]/70" />
          </motion.div>

          {/* Top Ornate Valance Drape */}
          <motion.div
            animate={{ y: parting ? '-105%' : '0%' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-20 flex-col sm:h-28"
          >
            <div className="relative flex-1 bg-gradient-to-b from-[#5A0A18] via-[#8F152A] to-[#6E0E1F] shadow-xl">
              <div className="gold-border-strip absolute inset-x-0 bottom-0 h-3.5 border-t border-[#FCE29A]/80" />
            </div>
          </motion.div>

          {/* Centered Luxury Gold Emblem */}
          <motion.div
            animate={{ opacity: parting ? 0 : 1, scale: parting ? 0.92 : 1 }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
          >
            <p className="font-serif-display text-[clamp(3.2rem,9vw,6.8rem)] font-medium tracking-[0.22em] text-[#FCE29A] drop-shadow-[0_10px_28px_rgba(0,0,0,0.6)]">
              {PROFILE.name.toUpperCase()}
            </p>
            <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.42em] text-[#F5D68A]/90 sm:text-[12px]">
              SOFTWARE · DEVELOPER · STUDIO
            </p>
            <span className="mt-8 rounded-full border border-[#FCE29A]/45 bg-black/25 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FCE29A]/90 backdrop-blur-sm">
              Click anywhere to open
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
