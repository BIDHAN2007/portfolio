import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, DoorOpen } from 'lucide-react';
import { HOUSE_ROOMS, PROFILE, type RoomId } from '../data/portfolio';
import { PetalDrift } from './PetalDrift';

interface HeroProps {
  onOpenRoom: (roomId: RoomId) => void;
}

export function Hero({ onOpenRoom }: HeroProps) {
  const [doorOpen, setDoorOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Layered scroll parallax depths (inspired by KAGE sample video)
  const sunY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const farMtnY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const houseY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -68]);
  const frontHillY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const handleDoorClick = () => {
    setDoorOpen(true);
    window.setTimeout(() => {
      onOpenRoom('projects');
      window.setTimeout(() => setDoorOpen(false), 600);
    }, 520);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#E0F2FE] via-[#F8FAFF] to-[#FFF5F7] pt-24 pb-10 sm:pt-28"
    >
      {/* Drifting cherry-blossom petals */}
      <PetalDrift />

      {/* SKY: Soft clouds & glowing rising coral-gold sun */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: sunY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div
          className="absolute right-[10%] top-[10%] h-[230px] w-[230px] rounded-full sm:h-[310px] sm:w-[310px]"
          style={{
            background:
              'radial-gradient(circle, #FED7AA 0%, #FDBA74 28%, #FDA4AF 62%, rgba(251,207,232,0) 100%)',
            boxShadow: '0 0 110px 30px rgba(253, 186, 116, 0.35)',
          }}
        />
        <div className="absolute left-[8%] top-[18%] h-10 w-36 rounded-full bg-white/80 blur-[1px] sm:h-12 sm:w-48" />
        <div className="absolute left-[14%] top-[15%] h-10 w-24 rounded-full bg-white/90 blur-[0.5px] sm:w-32" />
        <div className="absolute right-[26%] top-[22%] h-9 w-40 rounded-full bg-white/75 blur-[1px] sm:w-52" />
        <div className="absolute left-[46%] top-[12%] h-7 w-28 rounded-full bg-white/65 blur-[1px]" />
      </motion.div>

      {/* FAR MOUNTAINS (cobalt, teal & soft lavender ridges) */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: farMtnY }}
        className="pointer-events-none absolute inset-x-0 bottom-[16%] z-[2] h-[44%]"
      >
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="mtnBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="mtnMid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#818CF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path
            d="M0,250 Q180,100 390,190 T820,130 T1210,185 T1440,120 L1440,420 L0,420 Z"
            fill="url(#mtnBack)"
          />
          <path
            d="M0,285 Q240,155 480,225 T980,175 T1440,235 L1440,420 L0,420 Z"
            fill="url(#mtnMid)"
          />
        </svg>
      </motion.div>

      {/* TOP EDITORIAL INTRO COPY */}
      <div className="relative z-30 mx-auto flex w-full max-w-6xl items-start justify-between px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-sm"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-white/85 px-3 py-1 shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#059669] to-[#0891B2]" />
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#334155]">
              {PROFILE.profession}
            </span>
          </div>
          <h2 className="font-display text-[clamp(1.25rem,2.2vw,1.7rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[#0F172A]">
            Step through the door into{' '}
            <span className="accent-gradient-text">my digital house.</span>
          </h2>
          <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#475569]">
            Click the front door to enter my projects directly, or scroll gently through every room and floor below.
          </p>
        </motion.div>

        {/* Right-edge vertical editorial marker */}
        <div
          aria-hidden="true"
          className="vertical-label hidden select-none font-mono text-[11px] font-semibold uppercase tracking-[0.42em] text-[#7C3AED]/65 sm:block"
        >
          PORTFOLIO · BCA
        </div>
      </div>

      {/* GIANT SANDWICHED DISPLAY WORDMARK */}
      <motion.div
        style={prefersReduced ? undefined : { y: titleY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[30%] z-[8] flex items-center justify-center px-4 sm:top-[27%]"
      >
        <span
          className="select-none text-center font-display text-[clamp(4.4rem,18.5vw,15rem)] font-bold leading-none tracking-[0.06em] text-white/95"
          style={{
            textShadow:
              '0 18px 48px rgba(37, 99, 235, 0.22), 0 4px 16px rgba(124, 58, 237, 0.16)',
          }}
        >
          BIDHAN
        </span>
      </motion.div>

      {/* CENTERPIECE: SUNLIT ARCHITECTURAL HOUSE PAVILION WITH INTERACTIVE SELF-CLICK DOOR */}
      <motion.div
        style={prefersReduced ? undefined : { y: houseY }}
        className="relative z-[14] mx-auto mt-auto flex w-full max-w-lg flex-col items-center px-4 pt-12 sm:pt-16"
      >
        <div className="relative w-full max-w-[390px] sm:max-w-[430px]">
          {/* Soft ambient glow behind the house */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(251,191,36,0.28) 0%, rgba(236,72,153,0.18) 55%, transparent 100%)',
            }}
          />

          {/* Curved Cobalt-Slate Roof */}
          <svg
            viewBox="0 0 440 112"
            className="relative z-10 -mb-1 w-full drop-shadow-[0_14px_24px_rgba(30,58,138,0.22)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroRoof" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="55%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
              <linearGradient id="heroRoofTrim" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="50%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            <path
              d="M8,96 Q110,68 220,16 Q330,68 432,96 L402,106 Q220,86 38,106 Z"
              fill="url(#heroRoof)"
            />
            <path d="M180,22 Q220,6 260,22 L252,32 Q220,20 188,32 Z" fill="#1E293B" />
            <rect x="42" y="99" width="356" height="6" rx="3" fill="url(#heroRoofTrim)" />
          </svg>

          {/* House Main Facade */}
          <div className="relative mx-auto w-[84%] rounded-b-lg border-x-[6px] border-t-4 border-[#92400E]/20 bg-gradient-to-b from-[#FFFDF9] to-[#F8FAFC] px-6 pb-0 pt-5 shadow-[0_26px_55px_-20px_rgba(15,23,42,0.32)]">
            {/* Upper glowing shoji transom windows */}
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-5 w-14 rounded-md border border-[#F59E0B]/40 bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] shadow-[0_0_14px_rgba(251,191,36,0.35)]" />
              <span className="h-6 w-20 rounded-md border border-[#EC4899]/35 bg-gradient-to-br from-[#FCE7F3] via-[#FEF3C7] to-[#DBEAFE] shadow-[0_0_18px_rgba(236,72,153,0.28)]" />
              <span className="h-5 w-14 rounded-md border border-[#38BDF8]/40 bg-gradient-to-br from-[#E0F2FE] to-[#BAE6FD] shadow-[0_0_14px_rgba(56,189,248,0.35)]" />
            </div>

            {/* INTERACTIVE SELF-CLICK DOUBLE FRONT DOOR */}
            <div className="relative mx-auto flex flex-col items-center">
              <button
                type="button"
                onClick={handleDoorClick}
                aria-label="Open house door to enter Projects Hall"
                className="group relative h-[126px] w-[132px] overflow-hidden rounded-t-2xl border-[5px] border-[#9A3412]/70 bg-gradient-to-b from-[#FEF3C7] via-[#FDE68A] to-[#FB923C] shadow-[inset_0_0_30px_rgba(245,158,11,0.55),0_10px_28px_-10px_rgba(234,88,12,0.45)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#EC4899]/50 sm:h-[138px] sm:w-[144px]"
              >
                {/* Warm interior glow revealed when doors open */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
                  <DoorOpen className="h-6 w-6 text-[#9A3412]" strokeWidth={2} />
                  <span className="mt-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#7C2D12]">
                    Welcome In
                  </span>
                </div>

                {/* Left sliding shoji panel */}
                <motion.div
                  animate={{ x: doorOpen ? '-92%' : '0%' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 left-0 grid w-1/2 grid-cols-1 grid-rows-3 border-r-2 border-[#7C2D12]/60 bg-gradient-to-b from-[#B45309] to-[#7C2D12] p-1.5 transition-transform duration-300 group-hover:-translate-x-[12%]"
                >
                  <span className="m-0.5 rounded-sm bg-[#FEF3C7]/90" />
                  <span className="m-0.5 rounded-sm bg-[#FDE68A]/85" />
                  <span className="m-0.5 rounded-sm bg-[#9A3412]/40" />
                  <span
                    aria-hidden="true"
                    className="absolute right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#FDE047] shadow-sm"
                  />
                </motion.div>

                {/* Right sliding shoji panel */}
                <motion.div
                  animate={{ x: doorOpen ? '92%' : '0%' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 right-0 grid w-1/2 grid-cols-1 grid-rows-3 border-l-2 border-[#7C2D12]/60 bg-gradient-to-b from-[#B45309] to-[#7C2D12] p-1.5 transition-transform duration-300 group-hover:translate-x-[12%]"
                >
                  <span className="m-0.5 rounded-sm bg-[#FEF3C7]/90" />
                  <span className="m-0.5 rounded-sm bg-[#FDE68A]/85" />
                  <span className="m-0.5 rounded-sm bg-[#9A3412]/40" />
                  <span
                    aria-hidden="true"
                    className="absolute left-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#FDE047] shadow-sm"
                  />
                </motion.div>

                {/* Cue pill */}
                <AnimatePresence>
                  {!doorOpen && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-x-2 bottom-2 rounded-full bg-white/95 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#7C3AED] shadow-md"
                    >
                      Click Door
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Porch lanterns */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-2 top-8 flex flex-col items-center sm:left-4"
              >
                <span className="h-3 w-[1.5px] bg-[#78350F]" />
                <span className="h-6 w-4 rounded-full bg-gradient-to-b from-[#FDE047] to-[#FB923C] shadow-[0_0_16px_rgba(251,146,60,0.7)]" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-8 flex flex-col items-center sm:right-4"
              >
                <span className="h-3 w-[1.5px] bg-[#78350F]" />
                <span className="h-6 w-4 rounded-full bg-gradient-to-b from-[#FDE047] to-[#F472B6] shadow-[0_0_16px_rgba(244,114,182,0.65)]" />
              </div>
            </div>
          </div>

          {/* Stone steps base */}
          <div className="mx-auto h-3 w-[90%] rounded-b-sm bg-[#CBD5E1] shadow-sm" />
          <div className="mx-auto h-3 w-[96%] rounded-b-md bg-[#94A3B8]/80 shadow-md" />
        </div>
      </motion.div>

      {/* FOREGROUND EMERALD HILL + WINDING PATH */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: frontHillY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[18] h-[23%] sm:h-[26%]"
      >
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="hillLeft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="hillRight" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          <path d="M0,120 Q280,10 640,130 T1440,155 L1440,240 L0,240 Z" fill="url(#hillLeft)" />
          <path d="M0,175 Q520,105 940,85 T1440,40 L1440,240 L0,240 Z" fill="url(#hillRight)" opacity="0.92" />
          <path d="M685,125 L755,125 L840,240 L600,240 Z" fill="#F8FAFC" opacity="0.72" />
        </svg>
      </motion.div>

      {/* Swaying Sakura / Blossom framing branches */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 220"
        className="sway-slow pointer-events-none absolute left-0 top-14 z-[19] hidden w-48 sm:block lg:w-64"
      >
        <path d="M-10,20 Q75,55 155,48 Q195,44 230,72" stroke="#78350F" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M60,44 Q98,92 145,104" stroke="#78350F" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <circle cx="95" cy="48" r="18" fill="#F9A8D4" opacity="0.92" />
        <circle cx="122" cy="40" r="14" fill="#FDA4AF" opacity="0.9" />
        <circle cx="152" cy="52" r="20" fill="#FBCFE8" opacity="0.92" />
        <circle cx="182" cy="46" r="15" fill="#F472B6" opacity="0.82" />
        <circle cx="216" cy="68" r="13" fill="#FDA4AF" opacity="0.88" />
        <circle cx="105" cy="86" r="16" fill="#FECDD3" opacity="0.9" />
        <circle cx="138" cy="100" r="14" fill="#F9A8D4" opacity="0.88" />
        <circle cx="48" cy="34" r="17" fill="#FBCFE8" opacity="0.9" />
        <circle cx="26" cy="58" r="15" fill="#FDA4AF" opacity="0.85" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 260 220"
        className="sway-slow-right pointer-events-none absolute bottom-10 right-0 z-[19] hidden w-44 sm:block lg:w-60"
      >
        <path d="M270,180 Q180,145 100,155 Q58,162 24,128" stroke="#78350F" strokeWidth="5.5" fill="none" strokeLinecap="round" />
        <circle cx="188" cy="152" r="20" fill="#F9A8D4" opacity="0.92" />
        <circle cx="152" cy="144" r="16" fill="#FBCFE8" opacity="0.94" />
        <circle cx="115" cy="154" r="19" fill="#FDA4AF" opacity="0.9" />
        <circle cx="76" cy="146" r="16" fill="#F472B6" opacity="0.82" />
        <circle cx="38" cy="130" r="14" fill="#FECDD3" opacity="0.92" />
        <circle cx="222" cy="166" r="18" fill="#FDA4AF" opacity="0.9" />
      </svg>

      {/* BOTTOM BAR: Numbered Room / Chapter Strip + Action Button */}
      <div className="relative z-30 mx-auto mt-6 flex w-full max-w-6xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {HOUSE_ROOMS.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => onOpenRoom(room.id)}
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0F172A] shadow-md backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#7C3AED]"
            >
              <span style={{ color: room.accentFrom }}>{room.index}</span>
              <span className="hidden text-slate-600 group-hover:text-[#0F172A] sm:inline">
                {room.shortLabel}
              </span>
            </button>
          ))}
        </div>

        <a
          href="#house"
          className="btn-colorful inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
        >
          <span>Explore the House</span>
          <ArrowDownRight className="h-4 w-4" strokeWidth={2.2} />
        </a>
      </div>
    </section>
  );
}
