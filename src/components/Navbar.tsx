import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#areas', label: 'Six Areas' },
  { href: '#spotlight', label: 'Explore Build' },
  { href: '#skill-deck', label: 'Pick a Skill' },
  { href: '#rail', label: 'The Rail' },
  { href: '#journey', label: 'Journey' },
] as const;

interface NavbarProps {
  onReplayCurtain: () => void;
}

export function Navbar({ onReplayCurtain }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex flex-col leading-none">
          <span className="font-serif-display text-[22px] font-semibold tracking-[0.14em] text-[#141110] transition-colors group-hover:text-[#9B1C31]">
            {PROFILE.name.toUpperCase()}
          </span>
          <span className="mt-0.5 font-mono text-[8.5px] font-medium uppercase tracking-[0.26em] text-[#8B7D72]">
            Developer · Studio
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#3F3A36] transition-colors hover:text-[#9B1C31]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onReplayCurtain}
            className="rounded-full border border-stone-300 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5C534C] transition-colors hover:border-[#C6922B] hover:text-[#92400E]"
          >
            Curtain
          </button>
          <a
            href="#contact"
            className="btn-crimson inline-flex items-center justify-center rounded-full px-5 py-2 text-[12.5px] font-semibold"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-[#141110] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-stone-200 bg-white px-5 py-5 shadow-lg lg:hidden"
          >
            <nav className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#141110] hover:bg-[#FDFAF5] hover:text-[#9B1C31]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-crimson mt-2 rounded-full px-5 py-2.5 text-center text-[13.5px] font-semibold"
              >
                Contact
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
