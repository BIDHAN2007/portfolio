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
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${pointerX}% ${pointerY}%, rgba(124, 58, 237, 0.08), rgba(236, 72, 153, 0.05) 38%, transparent 72%)`;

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
      className="relative flex min-h-screen items-center overflow-hidden bg-[#FAFBFD] pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      {/* Colorful pastel watercolor mesh blobs & crisp light grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0 opacity-90" />
        <motion.div
          className="absolute inset-0 transition-opacity duration-500"
          style={prefersReduced ? undefined : { background: spotlight }}
        />
        <div
          className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full opacity-55 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #93C5FD 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-12 right-[-80px] h-[440px] w-[440px] rounded-full opacity-50 blur-[115px]"
          style={{ background: 'radial-gradient(circle, #C4B5FD 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-24 left-1/3 h-[380px] w-[380px] rounded-full opacity-45 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #FBCFE8 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-8 right-1/4 h-[320px] w-[320px] rounded-full opacity-40 blur-[105px]"
          style={{ background: 'radial-gradient(circle, #FDE68A 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 left-10 h-[260px] w-[260px] rounded-full opacity-35 blur-[95px]"
          style={{ background: 'radial-gradient(circle, #A5F3FC 0%, transparent 70%)' }}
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
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#7C3AED]/20 bg-white/85 px-3.5 py-1.5 shadow-[0_8px_22px_-14px_rgba(124,58,237,0.35)] backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#059669] to-[#0891B2] shadow-[0_0_8px_rgba(5,150,105,0.55)]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.13em] text-[#334155]">
                {PROFILE.profession} · BCA Honours
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.55rem,5.8vw,4.6rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#0F172A]"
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
              className="mt-6 flex min-h-[28px] flex-wrap items-center gap-2 font-mono text-[13px] text-[#475569] sm:text-[14px]"
            >
              <span className="font-semibold text-[#7C3AED]">&gt; exploring</span>
              <div className="relative h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.rotatingInterests[interestIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block rounded-md bg-gradient-to-r from-[#EFF6FF] via-[#F5F3FF] to-[#FDF2F8] px-2 font-semibold text-[#1E293B]"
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
              className="mt-5 max-w-xl text-[15.5px] leading-[1.72] text-[#475569] sm:text-[17px]"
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
                  className="btn-colorful group inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold"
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
                  className="group inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/85 px-6 py-3 text-[14px] font-semibold text-[#0F172A] shadow-[0_8px_20px_-14px_rgba(15,23,42,0.2)] backdrop-blur-md transition-all duration-200 hover:border-[#7C3AED]/45 hover:bg-[#F5F3FF]"
                >
                  <span>Contact Me</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#7C3AED] transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </a>
              </Magnetic>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-200/80 pt-6"
            >
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#2563EB]"
              >
                <Github className="h-4 w-4 text-[#0F172A]" strokeWidth={1.85} />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.links.linkedinPlaceholder}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#7C3AED]"
              >
                <Linkedin className="h-4 w-4 text-[#0284C7]" strokeWidth={1.85} />
                <span>
                  LinkedIn{' '}
                  <span className="font-mono text-[11px] text-slate-400">(placeholder)</span>
                </span>
              </a>
            </motion.div>
          </div>

          {/* Right column: Abstract colorful 3D-inspired interactive orb */}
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
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-[#7C3AED] sm:flex"
      >
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em]">
          Scroll
        </span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-6 w-[2px] rounded-full bg-gradient-to-b from-[#2563EB] via-[#EC4899] to-transparent"
        />
      </motion.a>
    </section>
  );
}
