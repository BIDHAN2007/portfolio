import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Code2, Cpu, ShieldCheck, Sparkles } from 'lucide-react';
import { useRef } from 'react';

export function HeroOrb() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 160,
    damping: 22,
  });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto flex h-[340px] w-full max-w-[440px] items-center justify-center sm:h-[420px] lg:h-[460px]"
      style={{ perspective: '1200px' }}
      aria-hidden="true"
    >
      {/* Colorful pastel glow behind composition */}
      <div
        className="pointer-events-none absolute h-[300px] w-[300px] rounded-full blur-[72px] sm:h-[360px] sm:w-[360px]"
        style={{
          background:
            'conic-gradient(from 120deg, rgba(37,99,235,0.28), rgba(124,58,237,0.28), rgba(236,72,153,0.25), rgba(245,158,11,0.22), rgba(8,145,178,0.24), rgba(37,99,235,0.28))',
        }}
      />

      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[360px] sm:w-[360px]"
      >
        {/* Outer precision orbital ring */}
        <div
          className="orbit-ring-1 absolute inset-0 rounded-full border-[1.5px] border-[#2563EB]/30"
          style={{
            boxShadow: 'inset 0 0 36px rgba(37,99,235,0.08)',
          }}
        >
          <span className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#2563EB] shadow-[0_0_14px_rgba(37,99,235,0.75)]" />
        </div>

        {/* Counter-rotating pink/violet meridian ring */}
        <div
          className="orbit-ring-2 absolute inset-7 rounded-full border-[1.5px] border-[#EC4899]/35"
          style={{
            boxShadow: 'inset 0 0 30px rgba(236,72,153,0.08)',
          }}
        >
          <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#EC4899] shadow-[0_0_12px_rgba(236,72,153,0.7)]" />
        </div>

        {/* Inner dashed teal ring */}
        <div
          className="absolute inset-16 rounded-full border border-dashed border-[#0891B2]/35"
          style={{ transform: 'translateZ(-18px)' }}
        />

        {/* Central light frosted core */}
        <div
          className="float-gentle relative flex h-44 w-44 flex-col items-center justify-center rounded-3xl border border-white/90 bg-white/90 backdrop-blur-xl sm:h-48 sm:w-48"
          style={{
            transform: 'translateZ(36px)',
            boxShadow:
              '0 28px 60px -22px rgba(124,58,237,0.28), 0 12px 28px -12px rgba(37,99,235,0.2), inset 0 1px 0 rgba(255,255,255,1)',
          }}
        >
          <div
            className="absolute inset-[2px] rounded-[22px] opacity-90"
            style={{
              background:
                'radial-gradient(circle at 20% 18%, rgba(219,234,254,0.85), transparent 55%), radial-gradient(circle at 82% 80%, rgba(252,231,243,0.85), transparent 55%), radial-gradient(circle at 80% 18%, rgba(237,233,254,0.75), transparent 50%)',
            }}
          />

          <span className="relative font-display text-[58px] font-bold leading-none tracking-[-0.05em] text-[#0F172A] sm:text-[66px]">
            B<span className="accent-gradient-text">.</span>
          </span>
          <span className="relative mt-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#475569]">
            DEV · BCA
          </span>

          <div className="relative mt-4 flex items-center gap-1.5 rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
            <span className="font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[#047857]">
              EXPLORING
            </span>
          </div>
        </div>

        {/* Floating colorful corner chips */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-2 top-8 flex items-center gap-2 rounded-xl border border-[#BFDBFE] bg-white/95 px-3 py-2 shadow-[0_12px_28px_-14px_rgba(37,99,235,0.45)] backdrop-blur-md sm:-left-6 sm:top-10"
          style={{ transform: 'translateZ(60px)' }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
            <Code2 className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <span className="font-mono text-[10.5px] font-semibold text-[#1E3A8A]">Web Dev</span>
        </motion.div>

        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="absolute -right-2 top-16 flex items-center gap-2 rounded-xl border border-[#DDD6FE] bg-white/95 px-3 py-2 shadow-[0_12px_28px_-14px_rgba(124,58,237,0.45)] backdrop-blur-md sm:-right-6 sm:top-14"
          style={{ transform: 'translateZ(50px)' }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F5F3FF] text-[#7C3AED]">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <span className="font-mono text-[10.5px] font-semibold text-[#4C1D95]">AI / ML</span>
        </motion.div>

        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="absolute bottom-10 -left-1 flex items-center gap-2 rounded-xl border border-[#A7F3D0] bg-white/95 px-3 py-2 shadow-[0_12px_28px_-14px_rgba(5,150,105,0.45)] backdrop-blur-md sm:-left-4 sm:bottom-12"
          style={{ transform: 'translateZ(48px)' }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#059669]">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <span className="font-mono text-[10.5px] font-semibold text-[#065F46]">Security</span>
        </motion.div>

        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="absolute bottom-6 -right-1 flex items-center gap-2 rounded-xl border border-[#FED7AA] bg-white/95 px-3 py-2 shadow-[0_12px_28px_-14px_rgba(234,88,12,0.42)] backdrop-blur-md sm:-right-5 sm:bottom-8"
          style={{ transform: 'translateZ(64px)' }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#EA580C]">
            <Cpu className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <span className="font-mono text-[10.5px] font-semibold text-[#9A3412]">Python</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
