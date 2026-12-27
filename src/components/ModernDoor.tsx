import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ModernDoorProps {
  label: string;
  isOpen: boolean;
  hingeSide?: 'left' | 'right';
  accentColor?: string;
  onToggle?: () => void;
  children?: ReactNode;
  signPosition?: 'top' | 'left' | 'right';
  size?: 'main' | 'room';
}

/**
 * Modern luxury charcoal/walnut door with crisp 3D swinging perspective,
 * horizontal architectural grooves, brushed metallic lever handle,
 * oak jamb frame, and glowing translucent floating room sign (just like the reference video).
 */
export function ModernDoor({
  label,
  isOpen,
  hingeSide = 'left',
  accentColor = '#2563EB',
  onToggle,
  children,
  size = 'room',
}: ModernDoorProps) {
  const rotateTarget = isOpen ? (hingeSide === 'left' ? -102 : 102) : 0;

  return (
    <div className="relative flex flex-col items-center">
      {/* Translucent Floating Architectural Room Sign */}
      <motion.div
        animate={{ y: isOpen ? -3 : 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="mb-3 flex flex-col items-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1 shadow-[0_8px_22px_-12px_rgba(15,23,42,0.22)] backdrop-blur-md">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }}
          />
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0F172A]">
            {label}
          </span>
        </div>
        <span
          aria-hidden="true"
          className="h-3 w-[1.5px]"
          style={{ background: `linear-gradient(180deg, ${accentColor}, transparent)` }}
        />
      </motion.div>

      {/* Light Oak Wooden Door Jamb + Interior Cavity */}
      <div
        className={`relative rounded-t-md border-x-[10px] border-t-[10px] border-[#C9A882] bg-gradient-to-b from-[#FAF8F4] to-[#EFEAE1] shadow-[0_24px_48px_-22px_rgba(15,23,42,0.28)] ${
          size === 'main'
            ? 'h-[290px] w-[196px] sm:h-[340px] sm:w-[228px]'
            : 'h-[250px] w-[166px] sm:h-[295px] sm:w-[196px]'
        }`}
        style={{ perspective: '1100px' }}
      >
        {/* Interior content revealed when door swings open */}
        <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#F8FAFC] to-[#F1ECE3] p-3 text-center">
          {children}
        </div>

        {/* 3D Swinging Modern Charcoal/Walnut Door Panel */}
        <motion.button
          type="button"
          onClick={onToggle}
          aria-label={isOpen ? `Close ${label} door` : `Open ${label} door`}
          animate={{ rotateY: rotateTarget }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: hingeSide === 'left' ? 'left center' : 'right center',
            transformStyle: 'preserve-3d',
          }}
          className="group absolute inset-0 z-10 flex cursor-pointer flex-col justify-evenly rounded-t-sm border border-[#1E1C1A] bg-gradient-to-br from-[#2B2927] via-[#1F1D1B] to-[#171514] px-3 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#7C3AED]/50"
        >
          {/* Sleek horizontal grooves */}
          {[0, 1, 2, 3, 4, 5].map((groove) => (
            <span
              key={groove}
              aria-hidden="true"
              className="block h-[1px] w-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
            />
          ))}

          {/* Modern brushed-steel lever handle */}
          <span
            aria-hidden="true"
            className={`absolute top-[52%] flex items-center gap-1 ${
              hingeSide === 'left' ? 'right-3 flex-row-reverse' : 'left-3'
            }`}
          >
            <span className="h-5 w-2 rounded-sm bg-gradient-to-b from-[#E2E8F0] to-[#94A3B8] shadow-sm" />
            <span className="h-2 w-7 rounded-full bg-gradient-to-r from-[#F1F5F9] via-[#CBD5E1] to-[#94A3B8] shadow-md transition-transform duration-200 group-hover:scale-105" />
          </span>

          {/* Subtle status LED strip at door edge */}
          <span
            aria-hidden="true"
            className={`absolute bottom-3 rounded-full px-2 py-0.5 font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-white/90 ${
              hingeSide === 'left' ? 'right-2.5' : 'left-2.5'
            }`}
            style={{ backgroundColor: `${accentColor}CC` }}
          >
            {isOpen ? 'Close' : 'Open'}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
