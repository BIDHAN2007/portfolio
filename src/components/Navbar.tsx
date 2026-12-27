import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { scrollToTourProgress, TOUR_STOPS } from './HouseTour';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 shadow-[0_6px_30px_-18px_rgba(15,23,42,0.18)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* Colorful scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[2.5px] w-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] via-60% via-[#EC4899] to-[#F59E0B]"
      />

      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Monogram */}
        <button
          type="button"
          onClick={() => scrollToTourProgress(0)}
          className="group inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#EC4899] p-[1.5px] shadow-[0_6px_16px_-6px_rgba(124,58,237,0.45)] transition-transform duration-200 group-hover:scale-105">
            <span className="flex h-full w-full items-center justify-center rounded-[10.5px] bg-white font-display text-[15px] font-bold tracking-[-0.04em] text-[#0F172A]">
              B<span className="text-[#7C3AED]">.</span>
            </span>
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-[-0.02em] text-[#0F172A] sm:inline">
            {PROFILE.name}
          </span>
        </button>

        {/* Desktop Room Jump Navigation */}
        <nav
          aria-label="House tour rooms"
          className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-white/85 p-1 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.18)] backdrop-blur-md lg:flex"
        >
          {TOUR_STOPS.map((stop) => (
            <button
              key={stop.id}
              type="button"
              onClick={() => scrollToTourProgress(stop.progress)}
              className="rounded-full px-3 py-1.5 text-[12.5px] font-medium text-slate-600 transition-colors hover:bg-[#F5F3FF] hover:text-[#4C1D95]"
            >
              {stop.label}
            </button>
          ))}
        </nav>

        {/* Quick CTA */}
        <div className="hidden items-center lg:flex">
          <button
            type="button"
            onClick={() => scrollToTourProgress(0.85)}
            className="btn-colorful inline-flex items-center justify-center rounded-full px-4 py-2 text-[12.5px] font-semibold"
          >
            Contact
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-[#0F172A] shadow-sm backdrop-blur-md lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-4.5 w-4.5" strokeWidth={1.8} />
          ) : (
            <Menu className="h-4.5 w-4.5" strokeWidth={1.8} />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-slate-200 bg-white/95 px-5 pb-6 pt-3 shadow-lg backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile room navigation" className="flex flex-col gap-1">
              {TOUR_STOPS.map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => {
                    scrollToTourProgress(stop.progress);
                    setMobileOpen(false);
                  }}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] font-medium text-slate-700 transition-colors hover:bg-[#F5F3FF] hover:text-[#4C1D95]"
                >
                  <span>{stop.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#EC4899]" />
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
