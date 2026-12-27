import { motion } from 'framer-motion';
import {
  Code2,
  Compass,
  Database,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const AREAS = [
  {
    title: 'Programming',
    subtitle: 'Python · C · Java · JS',
    gradient: 'from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9]',
    accent: '#93C5FD',
    icon: Code2,
    href: '#skill-deck',
  },
  {
    title: 'Frontend',
    subtitle: 'HTML · CSS · React',
    gradient: 'from-[#9B1C31] via-[#BE123C] to-[#E11D48]',
    accent: '#FECDD3',
    icon: Layers,
    href: '#skill-deck',
  },
  {
    title: 'Backend',
    subtitle: 'PHP · Databases · Logic',
    gradient: 'from-[#0F766E] via-[#0D9488] to-[#0891B2]',
    accent: '#99F6E4',
    icon: Database,
    href: '#skill-deck',
  },
  {
    title: 'Live Projects',
    subtitle: 'CampusConnect Hub',
    gradient: 'from-[#B45309] via-[#D97706] to-[#F59E0B]',
    accent: '#FDE68A',
    icon: Compass,
    href: '#spotlight',
  },
  {
    title: 'AI & ML',
    subtitle: 'Data & Automation',
    gradient: 'from-[#5B21B6] via-[#7C3AED] to-[#A855F7]',
    accent: '#DDD6FE',
    icon: Sparkles,
    href: '#rail',
  },
  {
    title: 'Cybersecurity',
    subtitle: '10-Hr Credential',
    gradient: 'from-[#065F46] via-[#047857] to-[#10B981]',
    accent: '#A7F3D0',
    icon: ShieldCheck,
    href: '#journey',
  },
] as const;

export function SixAreas() {
  return (
    <section id="areas" className="w-full bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 text-center sm:text-left">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#9B1C31]">
            Six Disciplines of Craft
          </p>
          <h2 className="mt-2 font-serif-display text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#141110]">
            Six Areas. <span className="italic text-[#9B1C31]">Timeless Craft.</span>
          </h2>
        </div>

        {/* 6 Arched / Rounded Portrait Showcase Cards (frame 00:04) */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {AREAS.map((area, idx) => {
            const Icon = area.icon;
            return (
              <motion.a
                key={area.title}
                href={area.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group flex flex-col items-center text-center"
              >
                <div
                  className={`relative flex aspect-[3/4.2] w-full flex-col items-center justify-between overflow-hidden rounded-t-[999px] rounded-b-2xl bg-gradient-to-b p-5 text-white shadow-[0_18px_36px_-18px_rgba(20,17,16,0.3)] transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_26px_44px_-16px_rgba(20,17,16,0.38)] ${area.gradient}`}
                >
                  {/* Subtle ornate top arch inner border */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-t-[999px] rounded-b-xl border border-white/25"
                  />
                  <span className="relative mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                    0{idx + 1}
                  </span>
                  <span
                    className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-white/15 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
                    style={{ color: area.accent }}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <div className="relative">
                    <span className="block h-[1.5px] w-8 mx-auto bg-white/40 mb-2" />
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/85">
                      Explore
                    </span>
                  </div>
                </div>
                <p className="mt-3.5 font-serif-display text-[17px] font-semibold text-[#141110] transition-colors group-hover:text-[#9B1C31]">
                  {area.title}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#5C534C]">{area.subtitle}</p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
