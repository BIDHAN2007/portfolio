import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDownRight, ArrowRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroOrb } from './HeroOrb';
import { Magnetic } from './Magnetic';

export function Hero() {
  const [interestIndex, setInterestIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(38);
  const spotlight = useMotionTemplate`radial-gradient(640px circle at ${pointerX}% ${pointerY}%, rgba(59, 130, 246, 0.13), rgba(139, 92, 246, 0.06) 40%, transparent 72%)`;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % PROFILE.rotatingInterests.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      {/* Background atmospheric lighting & fine grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0 opacity-85" />
        <motion.div
          className="absolute inset-0 transition-opacity duration-500"
          style={prefersReduced ? undefined : { background: spotlight }}
        />
        <div
          className="absolute -top-40 left-1/4 h-[460px] w-[460px] rounded-full opacity-25 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-1/5 h-[420px] w-[420px] rounded-full opacity-20 blur-[140px]"
          style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Typography & CTA */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_10px_rgba(34,211,238,0.85)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#CBD5E1]">
                {PROFILE.profession} · BCA Honours
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.55rem,5.8vw,4.6rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#F4F6FB]"
            >
              <span className="block">{PROFILE.heroHeadingLine1}</span>
              <span className="accent-gradient-text mt-1 block">
                {PROFILE.heroHeadingLine2}
              </span>
            </motion.h1>

            {/* Animated rotating focus line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex min-h-[28px] flex-wrap items-center gap-2 font-mono text-[13px] text-[#93A3BC] sm:text-[14px]"
            >
              <span className="text-[#6B768C]">&gt; exploring</span>
              <div className="relative h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.rotatingInterests[interestIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block font-medium text-[#E2E8F0]"
                  >
                    {PROFILE.rotatingInterests[interestIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-[15.5px] leading-[1.72] text-[#A5B0C5] sm:text-[17px]"
            >
              {PROFILE.heroSupporting}
            </motion.p>

            {/* Action buttons with magnetic effect */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#6366F1] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(59,130,246,0.6)] transition-all duration-200 hover:shadow-[0_14px_34px_-8px_rgba(99,102,241,0.7)]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-6 py-3 text-[14px] font-medium text-[#F4F6FB] backdrop-blur-md transition-all duration-200 hover:border-[#60A5FA]/45 hover:bg-white/[0.08]"
                >
                  <span>Contact Me</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#93A3BC] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
                    strokeWidth={1.8}
                  />
                </a>
              </Magnetic>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/8 pt-6"
            >
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#93A3BC] transition-colors hover:text-white"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.links.linkedinPlaceholder}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#93A3BC] transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                <span>
                  LinkedIn{' '}
                  <span className="font-mono text-[11px] text-[#6B768C]">(placeholder)</span>
                </span>
              </a>
            </motion.div>
          </div>

          {/* Right column: Abstract 3D-inspired interactive orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <HeroOrb />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[#6B768C] transition-colors hover:text-[#CBD5E1]"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-6 w-[1px] bg-gradient-to-b from-[#60A5FA]/70 to-transparent"
        />
      </motion.a>
    </section>
  );
}
