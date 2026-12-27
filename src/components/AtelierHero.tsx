import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

const TICKER_ITEMS = [
  'PYTHON',
  'REACT',
  'JAVA',
  'JAVASCRIPT',
  'C PROGRAMMING',
  'HTML5 & CSS3',
  'PHP BACKEND',
  'AI & MACHINE LEARNING',
  'CYBERSECURITY',
  'AUTOMATION',
  'DATABASES',
  'CAMPUSCONNECT',
] as const;

interface AtelierHeroProps {
  onOpenCampusConnect: () => void;
}

export function AtelierHero({ onOpenCampusConnect }: AtelierHeroProps) {
  return (
    <section id="home" className="w-full overflow-hidden pt-[68px]">
      {/* Warm Editorial Atelier Showcase Banner (frames 00:01–00:03) */}
      <div className="relative flex min-h-[78vh] w-full items-center overflow-hidden bg-gradient-to-br from-[#2B0C14] via-[#4D1420] to-[#1F0B10] px-5 py-16 sm:px-10 lg:min-h-[82vh]">
        {/* Warm golden chandelier / showroom light glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[15%] h-[420px] w-[420px] rounded-full opacity-45 blur-[110px]"
          style={{
            background: 'radial-gradient(circle, #F6CE73 0%, #D97706 42%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[8%] h-[360px] w-[360px] rounded-full opacity-35 blur-[105px]"
          style={{
            background: 'radial-gradient(circle, #EC4899 0%, #9B1C31 50%, transparent 72%)',
          }}
        />
        {/* Subtle vertical atelier shelving lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(90deg, #F6CE73 1px, transparent 1px), linear-gradient(180deg, #F6CE73 1px, transparent 1px)',
            backgroundSize: '120px 120px',
          }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
          {/* Left luxury serif headline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F0D080]/35 bg-white/10 px-3.5 py-1 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F0D080]" />
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#FCE8B2]">
                {PROFILE.profession} · BCA Honours
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-serif-display text-[clamp(2.8rem,6.4vw,5.1rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#FFFBF4]"
            >
              Built by hand,{' '}
              <span className="italic text-[#F2CF78]">line by line.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-5 max-w-xl text-[15.5px] leading-[1.72] text-[#F3E6D8]/85 sm:text-[17px]"
            >
              {PROFILE.heroSupporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#spotlight"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2CF78] px-6 py-3 text-[13.5px] font-semibold text-[#2A0D13] shadow-[0_12px_28px_-10px_rgba(242,207,120,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <span>Explore the Build</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </a>
              <a
                href="#skill-deck"
                className="inline-flex items-center gap-2 rounded-full border border-[#F2CF78]/40 bg-white/10 px-6 py-3 text-[13.5px] font-medium text-[#FFFBF4] backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <span>Pick a Skill</span>
              </a>
            </motion.div>
          </div>

          {/* Right featured atelier showcase cards (warm colorful jewel tones) */}
          <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
            <motion.button
              type="button"
              onClick={onOpenCampusConnect}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="group col-span-2 flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F2CF78]/35 bg-gradient-to-br from-[#9B1C31] via-[#7A1426] to-[#4A0B17] p-6 text-left shadow-2xl transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2CF78]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FCE29A]">
                  <Compass className="h-3 w-3" />
                  <span>Featured Live Build</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#FCE29A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="mt-6">
                <p className="font-serif-display text-[28px] font-semibold italic leading-none text-[#FFFBF4]">
                  {PROJECTS[0].title}
                </p>
                <p className="mt-1.5 text-[13px] text-[#F3E6D8]/80">{PROJECTS[0].tagline}</p>
              </div>
            </motion.button>

            <a
              href="#skill-deck"
              className="rounded-2xl border border-[#F2CF78]/25 bg-gradient-to-br from-[#0F766E] to-[#115E59] p-4 text-white shadow-xl transition-transform hover:-translate-y-1"
            >
              <Code2 className="h-5 w-5 text-[#99F6E4]" />
              <p className="mt-4 font-serif-display text-[20px] font-semibold leading-tight">
                13 Skills
              </p>
              <p className="text-[11.5px] text-teal-100/80">Poster Deck</p>
            </a>

            <a
              href="#rail"
              className="rounded-2xl border border-[#F2CF78]/25 bg-gradient-to-br from-[#1D4ED8] to-[#1E3A8A] p-4 text-white shadow-xl transition-transform hover:-translate-y-1"
            >
              <Sparkles className="h-5 w-5 text-[#BFDBFE]" />
              <p className="mt-4 font-serif-display text-[20px] font-semibold leading-tight">
                The Rail
              </p>
              <p className="text-[11.5px] text-blue-100/80">Interactive View</p>
            </a>

            <a
              href="#journey"
              className="col-span-2 flex items-center justify-between rounded-2xl border border-[#F2CF78]/25 bg-gradient-to-r from-[#B45309] via-[#92400E] to-[#78350F] px-5 py-3.5 text-white shadow-xl transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4.5 w-4.5 text-[#FDE68A]" />
                <span className="text-[13px] font-medium">
                  BCA Honours · 10-Hr Cybersecurity Course
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#FDE68A]" />
            </a>
          </div>
        </div>
      </div>

      {/* Crimson & Gold Marquee Ticker Strip (directly below hero, just like frame 00:02–00:04!) */}
      <div className="overflow-hidden border-y border-[#E7C160]/40 bg-[#7A1224] py-2.5 text-[#FCE8B2]">
        <div className="marquee-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-5 px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em]"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF78]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
