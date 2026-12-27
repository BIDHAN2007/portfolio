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
      {/* Soft ambient lighting behind composition */}
      <div
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full blur-[90px] sm:h-[340px] sm:w-[340px]"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(139,92,246,0.16) 45%, rgba(34,211,238,0.06) 72%, transparent 100%)',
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
          className="orbit-ring-1 absolute inset-0 rounded-full border border-white/12"
          style={{
            boxShadow: 'inset 0 0 40px rgba(59,130,246,0.08)',
          }}
        >
          <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#60A5FA] shadow-[0_0_16px_rgba(96,165,250,0.85)]" />
        </div>

        {/* Counter-rotating violet/cyan meridian ring */}
        <div
          className="orbit-ring-2 absolute inset-7 rounded-full border border-[#8B5CF6]/25"
          style={{
            boxShadow: 'inset 0 0 32px rgba(139,92,246,0.08)',
          }}
        >
          <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#22D3EE] shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
        </div>

        {/* Inner dashed precision ring */}
        <div
          className="absolute inset-16 rounded-full border border-dashed border-white/10"
          style={{ transform: 'translateZ(-18px)' }}
        />

        {/* Central glassmorphic core */}
        <div
          className="float-gentle glass-panel relative flex h-44 w-44 flex-col items-center justify-center rounded-3xl sm:h-48 sm:w-48"
          style={{
            transform: 'translateZ(36px)',
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.12), 0 30px 70px -20px rgba(0,0,0,0.85), 0 0 55px -18px rgba(59,130,246,0.35)',
          }}
        >
          <div
            className="absolute inset-[1px] rounded-[23px] opacity-55"
            style={{
              background:
                'radial-gradient(circle at 25% 20%, rgba(96,165,250,0.18), transparent 55%), radial-gradient(circle at 80% 80%, rgba(139,92,246,0.18), transparent 55%)',
            }}
          />

          <span className="relative font-display text-[58px] font-bold leading-none tracking-[-0.05em] text-white sm:text-[66px]">
            B<span className="accent-gradient-text">.</span>
          </span>
          <span className="relative mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#93A3BC]">
            DEV · BCA
          </span>

          <div className="relative mt-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
            <span className="font-mono text-[9.5px] tracking-[0.1em] text-[#CBD5E1]">
              EXPLORING
            </span>
          </div>
        </div>

        {/* Floating corner node chips */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="glass-panel absolute -left-2 top-8 flex items-center gap-2 rounded-xl px-3 py-2 sm:-left-6 sm:top-10"
          style={{ transform: 'translateZ(60px)' }}
        >
          <Code2 className="h-3.5 w-3.5 text-[#60A5FA]" strokeWidth={1.8} />
          <span className="font-mono text-[10.5px] text-[#E2E8F0]">Web Dev</span>
        </motion.div>

        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="glass-panel absolute -right-2 top-16 flex items-center gap-2 rounded-xl px-3 py-2 sm:-right-6 sm:top-14"
          style={{ transform: 'translateZ(50px)' }}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" strokeWidth={1.8} />
          <span className="font-mono text-[10.5px] text-[#E2E8F0]">AI / ML</span>
        </motion.div>

        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="glass-panel absolute bottom-10 -left-1 flex items-center gap-2 rounded-xl px-3 py-2 sm:-left-4 sm:bottom-12"
          style={{ transform: 'translateZ(48px)' }}
        >
          <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.8} />
          <span className="font-mono text-[10.5px] text-[#E2E8F0]">Security</span>
        </motion.div>

        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="glass-panel absolute bottom-6 -right-1 flex items-center gap-2 rounded-xl px-3 py-2 sm:-right-5 sm:bottom-8"
          style={{ transform: 'translateZ(64px)' }}
        >
          <Cpu className="h-3.5 w-3.5 text-[#60A5FA]" strokeWidth={1.8} />
          <span className="font-mono text-[10.5px] text-[#E2E8F0]">Python</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
