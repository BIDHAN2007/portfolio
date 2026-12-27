import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Garden' },
  { id: 'about', label: 'Gate' },
  { id: 'house', label: 'House' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Tech' },
  { id: 'experience', label: 'Upper Floor' },
  { id: 'contact', label: 'Courtyard' },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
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

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/82 shadow-[0_6px_30px_-18px_rgba(15,23,42,0.18)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* Colorful scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[2.5px] w-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] via-60% via-[#EC4899] to-[#F59E0B]"
      />

      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Monogram */}
        <a
          href="#home"
          onClick={() => setActiveId('home')}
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
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-white/85 p-1 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.18)] backdrop-blur-md lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#4C1D95]' : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#7C3AED]/20 bg-gradient-to-r from-[#EFF6FF] via-[#F5F3FF] to-[#FDF2F8]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop quick CTA */}
        <div className="hidden items-center lg:flex">
          <a
            href="#house"
            className="btn-colorful inline-flex items-center justify-center rounded-full px-4 py-2 text-[12.5px] font-semibold"
          >
            Enter House
          </a>
        </div>

        {/* Mobile menu button */}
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

      {/* Mobile navigation drawer */}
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
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'border border-[#7C3AED]/25 bg-gradient-to-r from-[#EFF6FF] via-[#F5F3FF] to-[#FDF2F8] text-[#4C1D95]'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#EC4899]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
