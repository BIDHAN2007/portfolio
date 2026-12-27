import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Compass,
  Copy,
  Github,
  Linkedin,
  Mail,
  Plus,
  Sparkles,
} from 'lucide-react';
import {
  JOURNEY,
  PROFILE,
  PROJECTS,
  SKILLS,
  type SkillCategory,
} from '../data/portfolio';
import { GuideBot, type BotPose } from './GuideBot';
import { ModernDoor } from './ModernDoor';
import type { ModalPayload } from './TourModals';

interface HouseTourProps {
  onOpenModal: (payload: ModalPayload) => void;
}

export const TOUR_STOPS = [
  { id: 'entrance', label: 'Main Door', progress: 0.02 },
  { id: 'projects', label: 'Projects', progress: 0.27 },
  { id: 'tech', label: 'Tech Stack', progress: 0.48 },
  { id: 'stairs', label: 'Upstairs', progress: 0.6 },
  { id: 'study', label: 'Study Room', progress: 0.72 },
  { id: 'contact', label: 'Contact', progress: 0.85 },
  { id: 'goodbye', label: 'Goodbye', progress: 0.97 },
] as const;

type SceneId =
  | 'main-open'
  | 'projects-door'
  | 'projects-show'
  | 'projects-shut'
  | 'tech-show'
  | 'stairs-climb'
  | 'study-show'
  | 'contact-show'
  | 'goodbye';

const SKILL_CUBE_STYLE: Record<SkillCategory, string> = {
  all: 'from-slate-50 to-white border-slate-200 text-slate-700',
  programming: 'from-[#EFF6FF] to-white border-[#BFDBFE] text-[#1D4ED8] shadow-[0_10px_22px_-12px_rgba(37,99,235,0.45)]',
  frontend: 'from-[#FDF2F8] to-white border-[#FBCFE8] text-[#BE185D] shadow-[0_10px_22px_-12px_rgba(236,72,153,0.45)]',
  backend: 'from-[#F5F3FF] to-white border-[#DDD6FE] text-[#6D28D9] shadow-[0_10px_22px_-12px_rgba(124,58,237,0.45)]',
  interests: 'from-[#ECFDF5] to-white border-[#A7F3D0] text-[#047857] shadow-[0_10px_22px_-12px_rgba(5,150,105,0.42)]',
};

function getScene(p: number): SceneId {
  if (p < 0.11) return 'main-open';
  if (p < 0.18) return 'projects-door';
  if (p < 0.34) return 'projects-show';
  if (p < 0.4) return 'projects-shut';
  if (p < 0.56) return 'tech-show';
  if (p < 0.65) return 'stairs-climb';
  if (p < 0.79) return 'study-show';
  if (p < 0.91) return 'contact-show';
  return 'goodbye';
}

export function scrollToTourProgress(progress: number) {
  const el = document.getElementById('house-tour');
  if (!el) return;
  const maxScroll = el.offsetHeight - window.innerHeight;
  const targetY = el.offsetTop + Math.max(0, Math.min(1, progress)) * maxScroll;
  window.scrollTo({ top: targetY, behavior: 'smooth' });
}

export function HouseTour({ onOpenModal }: HouseTourProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [manualMainOpen, setManualMainOpen] = useState<boolean | null>(null);
  const [manualRoomToggle, setManualRoomToggle] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setProgress(latest);
    if (latest > 0.05 && latest < 0.9) {
      setManualMainOpen(null);
    }
  });

  const scene = getScene(progress);

  // Derived Bot pose, facing direction, speech, and room door states
  let botPose: BotPose = 'wave';
  let botFacing: 'left' | 'right' | 'front' = 'front';
  let botSpeech = "Hi! I'm Bidhan's Guide Bot. Scroll down and follow me inside!";
  let floorBadge = 'GROUND FLOOR · MAIN FOYER';
  let botX = '0%';

  let mainDoorOpen = manualMainOpen ?? true;
  let projectsDoorOpen = manualRoomToggle.projects ?? false;

  switch (scene) {
    case 'main-open':
      botPose = 'wave';
      botFacing = 'front';
      botSpeech = "Welcome to Bidhan's house! Scroll down & follow me inside.";
      floorBadge = 'GROUND FLOOR · MAIN ENTRANCE';
      mainDoorOpen = manualMainOpen ?? true;
      break;
    case 'projects-door':
      botPose = 'door-right';
      botFacing = 'right';
      botSpeech = 'Opening the Projects room for you...';
      floorBadge = 'GROUND FLOOR · HALLWAY';
      mainDoorOpen = false;
      projectsDoorOpen = true;
      botX = '-10%';
      break;
    case 'projects-show':
      botPose = 'present-right';
      botFacing = 'right';
      botSpeech = 'Here is the Project Showcase! Click any card to inspect it.';
      floorBadge = 'GROUND FLOOR · PROJECTS ROOM';
      projectsDoorOpen = true;
      botX = '-4%';
      break;
    case 'projects-shut':
      botPose = 'door-left';
      botFacing = 'left';
      botSpeech = 'Shutting the Projects door—come check the opposite room!';
      floorBadge = 'GROUND FLOOR · CROSSING HALLWAY';
      projectsDoorOpen = false;
      botX = '8%';
      break;
    case 'tech-show':
      botPose = 'present-left';
      botFacing = 'left';
      botSpeech = 'Opposite room: Tech Skills & Stack! Click any glowing cube.';
      floorBadge = 'GROUND FLOOR · TECH SKILLS ROOM';
      botX = '4%';
      break;
    case 'stairs-climb':
      botPose = 'climb';
      botFacing = 'right';
      botSpeech = 'Shutting Tech door—follow me up to the First Floor!';
      floorBadge = 'STAIRCASE · GOING UPSTAIRS';
      break;
    case 'study-show':
      botPose = 'present-right';
      botFacing = 'right';
      botSpeech = 'First Floor: Education, learning & Cybersecurity course!';
      floorBadge = 'FIRST FLOOR · KNOWLEDGE & ACHIEVEMENTS';
      break;
    case 'contact-show':
      botPose = 'both-open';
      botFacing = 'front';
      botSpeech = "First Floor opposite room: Bidhan's Contact & details!";
      floorBadge = 'FIRST FLOOR · CONTACT SUITE';
      break;
    case 'goodbye':
      botPose = 'goodbye';
      botFacing = 'front';
      botSpeech = 'Thanks for visiting! Closing the main door—goodbye 👋';
      floorBadge = 'GROUND FLOOR · MAIN DOOR';
      mainDoorOpen = manualMainOpen ?? progress < 0.965;
      break;
  }

  // Smooth stair climbing interpolation inside stairs-climb (0.56 -> 0.65)
  const stairT = Math.max(0, Math.min(1, (progress - 0.56) / 0.09));
  const climbLeftPct = 18 + stairT * 46;
  const climbBottomPct = 12 + stairT * 42;

  const activeStopIndex =
    scene === 'main-open'
      ? 0
      : scene === 'projects-door' || scene === 'projects-show' || scene === 'projects-shut'
        ? 1
        : scene === 'tech-show'
          ? 2
          : scene === 'stairs-climb'
            ? 3
            : scene === 'study-show'
              ? 4
              : scene === 'contact-show'
                ? 5
                : 6;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.emailPlaceholder);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="house-tour" ref={wrapperRef} className="relative h-[760vh] w-full bg-[#FAF8F4]">
      {/* Sticky Full-Viewport Modern Architectural House Stage */}
      <div className="sticky top-0 flex h-screen w-full flex-col overflow-hidden bg-gradient-to-b from-[#FAF8F4] via-[#FFFFFF] to-[#F4EFE7]">
        {/* Architectural Recessed Ceiling Lights & Daylight Skylight */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-32">
          <div className="mx-auto h-16 w-[70%] rounded-b-full bg-gradient-to-b from-[#E0F2FE]/80 via-[#FFFFFF]/70 to-transparent blur-sm" />
          <div className="absolute left-[18%] top-[76px] h-2 w-10 rounded-full bg-amber-100 shadow-[0_0_26px_8px_rgba(253,230,138,0.65)]" />
          <div className="absolute left-1/2 top-[76px] h-2 w-12 -translate-x-1/2 rounded-full bg-amber-50 shadow-[0_0_32px_10px_rgba(253,230,138,0.55)]" />
          <div className="absolute right-[18%] top-[76px] h-2 w-10 rounded-full bg-amber-100 shadow-[0_0_26px_8px_rgba(253,230,138,0.65)]" />
        </div>

        {/* Modern Pale Oak Flooring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[17%] border-t border-[#D6C5B0]/70"
          style={{
            background:
              'linear-gradient(180deg, #E8DCCB 0%, #DFD0BC 48%, #D3C1A8 100%)',
          }}
        >
          <div
            className="h-full w-full opacity-25"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent 0, transparent 110px, rgba(120,80,40,0.35) 111px)',
            }}
          />
        </div>

        {/* Top Scene Floor Tag + Scroll Hint */}
        <div className="relative z-20 mx-auto mt-[76px] flex w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <motion.div
            key={floorBadge}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1 shadow-sm backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899]" />
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0F172A]">
              {floorBadge}
            </span>
          </motion.div>

          <span className="hidden rounded-full border border-slate-200/80 bg-white/85 px-3 py-1 font-mono text-[10.5px] font-semibold text-slate-500 backdrop-blur-md sm:inline-flex">
            {Math.round(progress * 100)}% TOUR
          </span>
        </div>

        {/* Right-Edge Quick Jump Room Rail */}
        <aside
          aria-label="Room progress navigation"
          className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 rounded-full border border-slate-200/80 bg-white/85 p-1.5 shadow-[0_14px_30px_-14px_rgba(15,23,42,0.2)] backdrop-blur-md md:flex"
        >
          {TOUR_STOPS.map((stop, idx) => {
            const active = idx === activeStopIndex;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => scrollToTourProgress(stop.progress)}
                title={stop.label}
                aria-label={`Jump to ${stop.label}`}
                className="group relative flex h-5 w-5 items-center justify-center rounded-full focus:outline-none"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    active
                      ? 'h-3 w-3 bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#EC4899] shadow-[0_0_10px_rgba(124,58,237,0.55)]'
                      : 'h-2 w-2 bg-slate-300 group-hover:bg-[#7C3AED]'
                  }`}
                />
                <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#0F172A] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  {stop.label}
                </span>
              </button>
            );
          })}
        </aside>

        {/* ========== MAIN CHOREOGRAPHED ROOM STAGE ========== */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-5 pb-[10vh] sm:px-8">
          <AnimatePresence mode="wait">
            {/* SCENE 0: MAIN DOOR GREETING */}
            {scene === 'main-open' && (
              <motion.div
                key="scene-main-open"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col items-center justify-center gap-6 md:flex-row md:gap-12"
              >
                {/* Modern Dark Main Entry Door */}
                <ModernDoor
                  label="BIDHAN · MAIN DOOR"
                  isOpen={mainDoorOpen}
                  hingeSide="left"
                  accentColor="#2563EB"
                  size="main"
                  onToggle={() => setManualMainOpen((prev) => !(prev ?? true))}
                >
                  <div className="flex flex-col items-center gap-2 p-2">
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D4ED8]">
                      Welcome Home
                    </span>
                    <p className="font-display text-[22px] font-bold leading-tight text-[#0F172A]">
                      {PROFILE.name}&apos;s House
                    </p>
                    <p className="text-[11.5px] text-slate-600">{PROFILE.profession}</p>
                    <button
                      type="button"
                      onClick={() => scrollToTourProgress(0.27)}
                      className="btn-colorful mt-2 inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-semibold"
                    >
                      <span>Enter Inside</span>
                      <ArrowDown className="h-3 w-3" />
                    </button>
                  </div>
                </ModernDoor>

                {/* Guide Bot Greeting + Intro Title */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left">
                  <GuideBot
                    pose={botPose}
                    facing={botFacing}
                    speech={botSpeech}
                    bubbleSide="top"
                  />
                  <div className="mt-4 max-w-sm">
                    <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0F172A]">
                      Walk through my{' '}
                      <span className="accent-gradient-text">interactive house.</span>
                    </h1>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#475569]">
                      Scroll down to follow the bot room by room: Projects, Tech Stack, Upstairs Study, Achievements, and Contact.
                    </p>
                    <button
                      type="button"
                      onClick={() => scrollToTourProgress(0.27)}
                      className="btn-colorful mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold"
                    >
                      <span>Follow Bot Inside</span>
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 1: WALKING TO PROJECTS DOOR (OPENING) */}
            {scene === 'projects-door' && (
              <motion.div
                key="scene-projects-door"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col items-center justify-center gap-8 md:flex-row md:gap-14"
              >
                <motion.div animate={{ x: botX }} transition={{ duration: 0.45 }}>
                  <GuideBot pose={botPose} facing={botFacing} speech={botSpeech} />
                </motion.div>

                <ModernDoor
                  label="PROJECTS"
                  isOpen={projectsDoorOpen}
                  hingeSide="right"
                  accentColor="#2563EB"
                  onToggle={() =>
                    setManualRoomToggle((prev) => ({ ...prev, projects: !projectsDoorOpen }))
                  }
                >
                  <div className="p-2">
                    <Compass className="mx-auto h-7 w-7 text-[#2563EB]" />
                    <p className="mt-2 font-display text-[17px] font-bold text-[#0F172A]">
                      Project Wall
                    </p>
                    <p className="mt-1 text-[11.5px] text-slate-500">
                      Stepping inside...
                    </p>
                  </div>
                </ModernDoor>
              </motion.div>
            )}

            {/* SCENE 2: INSIDE PROJECTS ROOM (WALNUT FLOATING SHELF SHOWCASE) */}
            {scene === 'projects-show' && (
              <motion.div
                key="scene-projects-show"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid w-full items-center gap-6 lg:grid-cols-12 lg:gap-10"
              >
                {/* Guide Bot Presenting Left */}
                <div className="flex flex-col items-center lg:col-span-4">
                  <GuideBot pose={botPose} facing={botFacing} speech={botSpeech} />
                  <p className="mt-3 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#1D4ED8]">
                    Click any project card on the wall
                  </p>
                </div>

                {/* Warm Walnut Wood Floating Showcase Wall (like reference video 00:02!) */}
                <div className="rounded-3xl border-[6px] border-[#C9A882]/70 bg-gradient-to-br from-[#8B5E3C] via-[#7C5335] to-[#634128] p-5 shadow-[0_32px_68px_-24px_rgba(15,23,42,0.38),inset_0_2px_18px_rgba(255,220,170,0.18)] sm:p-7 lg:col-span-8">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#1D4ED8] shadow-sm">
                      <Compass className="h-3.5 w-3.5" />
                      <span>Projects Showcase Shelf</span>
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-100/90">
                      Interactive
                    </span>
                  </div>

                  {/* Shelf Row 1: Featured Live Platform */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => onOpenModal({ kind: 'project', item: PROJECTS[0] })}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-5 text-left shadow-[0_18px_36px_-14px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-12px_rgba(37,99,235,0.45)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#047857]">
                          Live Platform
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#2563EB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <div className="mt-4 rounded-xl bg-gradient-to-br from-[#EFF6FF] via-[#F5F3FF] to-[#FDF2F8] p-3">
                        <p className="font-display text-[20px] font-bold text-[#0F172A]">
                          {PROJECTS[0].title}
                        </p>
                        <p className="text-[12px] font-medium text-slate-600">
                          {PROJECTS[0].tagline}
                        </p>
                      </div>
                      <p className="mt-3 text-[12px] font-semibold text-[#2563EB]">
                        Click to open project details →
                      </p>
                    </button>

                    {/* Shelf Slot 2: Honest Next Build Slot */}
                    <button
                      type="button"
                      onClick={() => onOpenModal({ kind: 'upcoming' })}
                      className="group flex flex-col justify-between rounded-2xl border border-dashed border-amber-200/80 bg-white/85 p-5 text-left shadow-[0_18px_36px_-14px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-1.5 hover:bg-white"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2F8] text-[#DB2777]">
                        <Plus className="h-5 w-5" />
                      </span>
                      <div className="mt-4">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#BE185D]">
                          Slot 02 · Open
                        </p>
                        <p className="mt-0.5 font-display text-[19px] font-bold text-[#0F172A]">
                          Next Build Coming
                        </p>
                        <p className="mt-1 text-[12px] text-slate-600">
                          Web, Python, AI/ML or Security build slot.
                        </p>
                      </div>
                      <p className="mt-3 text-[12px] font-semibold text-[#BE185D]">
                        Inspect slot →
                      </p>
                    </button>
                  </div>

                  {/* Glowing Wooden Shelf Ledge */}
                  <div className="mt-5 h-3 w-full rounded-full bg-gradient-to-b from-[#D4A373] to-[#5C3A21] shadow-[0_8px_18px_rgba(0,0,0,0.35),0_-4px_14px_rgba(254,243,199,0.5)]" />
                </div>
              </motion.div>
            )}

            {/* SCENE 3: SHUTTING PROJECTS DOOR & CROSSING TO OPPOSITE ROOM */}
            {scene === 'projects-shut' && (
              <motion.div
                key="scene-projects-shut"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.4 }}
                className="flex w-full flex-col items-center justify-center gap-8 md:flex-row md:gap-14"
              >
                <ModernDoor
                  label="PROJECTS"
                  isOpen={false}
                  hingeSide="right"
                  accentColor="#2563EB"
                />
                <GuideBot pose={botPose} facing={botFacing} speech={botSpeech} />
                <ModernDoor
                  label="TECH SKILLS"
                  isOpen={false}
                  hingeSide="left"
                  accentColor="#7C3AED"
                />
              </motion.div>
            )}

            {/* SCENE 4: OPPOSITE ROOM — TECH SKILLS & TECHNOLOGIES (GLOWING CUBE SHELVES!) */}
            {scene === 'tech-show' && (
              <motion.div
                key="scene-tech-show"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid w-full items-center gap-6 lg:grid-cols-12 lg:gap-8"
              >
                {/* Glowing Backlit Technology Cube Shelves (just like reference video 00:05!) */}
                <div className="order-2 rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_28px_60px_-24px_rgba(124,58,237,0.22)] sm:p-7 lg:order-1 lg:col-span-8">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#F5F3FF] px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#6D28D9]">
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Tech Skills &amp; Technologies</span>
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold text-slate-400">
                      {SKILLS.length} Illuminated Cubes
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                    {SKILLS.map((skill, idx) => (
                      <motion.button
                        key={skill.name}
                        type="button"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.03 }}
                        onClick={() => onOpenModal({ kind: 'skill', item: skill })}
                        className={`group flex flex-col justify-between rounded-2xl border bg-gradient-to-br p-3 text-left transition-all duration-200 hover:-translate-y-1 hover:scale-[1.03] ${SKILL_CUBE_STYLE[skill.category]}`}
                      >
                        <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] opacity-80">
                          {skill.stage}
                        </span>
                        <span className="mt-2 font-display text-[14px] font-bold leading-tight text-[#0F172A]">
                          {skill.name}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                  {/* Illuminated Shelf Bar */}
                  <div className="mt-4 h-1.5 w-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] via-55% via-[#EC4899] to-[#059669] opacity-70" />
                </div>

                {/* Guide Bot Presenting Right Side */}
                <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-4">
                  <GuideBot pose={botPose} facing={botFacing} speech={botSpeech} />
                  <p className="mt-3 rounded-full border border-[#DDD6FE] bg-[#F5F3FF] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#6D28D9]">
                    Click any tech cube to inspect
                  </p>
                </div>
              </motion.div>
            )}

            {/* SCENE 5: MODERN FLOATING GLASS STAIRCASE — CLIMBING TO FIRST FLOOR */}
            {scene === 'stairs-climb' && (
              <motion.div
                key="scene-stairs-climb"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                className="relative h-[430px] w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#F8FAFF] via-[#FFFFFF] to-[#FDF2F8] shadow-[0_30px_64px_-28px_rgba(15,23,42,0.2)] sm:h-[470px]"
              >
                {/* Upper Landing Label */}
                <div className="absolute right-6 top-5 inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#047857]">
                  <span>First Floor ↑</span>
                </div>
                <div className="absolute bottom-5 left-6 inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#1D4ED8]">
                  <span>Ground Floor</span>
                </div>

                {/* Sleek Floating Timber & Glass Stair Treads */}
                <div aria-hidden="true" className="absolute inset-0">
                  {[0, 1, 2, 3, 4, 5, 6].map((step) => (
                    <div
                      key={step}
                      className="absolute h-4 w-28 rounded-md bg-gradient-to-r from-[#C9A882] to-[#9A6F46] shadow-[0_10px_18px_-6px_rgba(120,80,40,0.38)] sm:w-36"
                      style={{
                        left: `${12 + step * 10.5}%`,
                        bottom: `${14 + step * 10.5}%`,
                      }}
                    />
                  ))}
                  {/* Translucent glass balustrade */}
                  <svg viewBox="0 0 800 460" className="pointer-events-none absolute inset-0 h-full w-full">
                    <line
                      x1="120"
                      y1="350"
                      x2="680"
                      y2="75"
                      stroke="#7C3AED"
                      strokeOpacity="0.4"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <polygon
                      points="120,350 680,75 680,145 120,410"
                      fill="#93C5FD"
                      fillOpacity="0.16"
                    />
                  </svg>
                </div>

                {/* Bot physically climbing up the stairs as user scrolls */}
                <div
                  className="absolute z-20 transition-all duration-150"
                  style={{
                    left: `${climbLeftPct}%`,
                    bottom: `${climbBottomPct}%`,
                    transform: 'translate(-50%, 0) scale(0.84)',
                  }}
                >
                  <GuideBot pose={botPose} facing={botFacing} speech={botSpeech} />
                </div>
              </motion.div>
            )}

            {/* SCENE 6: FIRST FLOOR ROOM 1 — KNOWLEDGE & ACHIEVEMENTS */}
            {scene === 'study-show' && (
              <motion.div
                key="scene-study-show"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid w-full items-center gap-6 lg:grid-cols-12 lg:gap-10"
              >
                <div className="flex flex-col items-center lg:col-span-4">
                  <GuideBot pose={botPose} facing={botFacing} speech={botSpeech} />
                  <p className="mt-3 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#047857]">
                    Click any framed achievement
                  </p>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
                  {JOURNEY.map((item, idx) => {
                    const colors = [
                      'border-[#BFDBFE] bg-[#EFF6FF]/85 text-[#1D4ED8]',
                      'border-[#DDD6FE] bg-[#F5F3FF]/85 text-[#6D28D9]',
                      'border-[#FBCFE8] bg-[#FDF2F8]/85 text-[#BE185D]',
                      'border-[#A7F3D0] bg-[#ECFDF5]/85 text-[#047857]',
                    ][idx % 4];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenModal({ kind: 'journey', item })}
                        className={`group flex flex-col justify-between rounded-2xl border-2 p-5 text-left shadow-[0_14px_30px_-18px_rgba(15,23,42,0.18)] transition-all duration-200 hover:-translate-y-1 hover:bg-white ${colors}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                            <Award className="h-3.5 w-3.5" />
                            <span>{item.category}</span>
                          </span>
                          <span className="font-mono text-[10.5px] font-bold opacity-70">
                            {item.index}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-[17px] font-bold leading-snug text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[12px] text-slate-600">{item.subtitle}</p>
                        <p className="mt-3 text-[11.5px] font-semibold">Open frame →</p>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* SCENE 7: FIRST FLOOR OPPOSITE — CONTACT & PERSONAL DETAILS */}
            {scene === 'contact-show' && (
              <motion.div
                key="scene-contact-show"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col items-center justify-center gap-6 md:flex-row md:gap-10"
              >
                <GuideBot pose={botPose} facing={botFacing} speech={botSpeech} />

                {/* Floating Glass Contact Card (just like reference video 00:09!) */}
                <div className="w-full max-w-md rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_32px_70px_-24px_rgba(124,58,237,0.28)] backdrop-blur-xl sm:p-7">
                  <div className="flex items-center gap-3.5 border-b border-slate-100 pb-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#EC4899] font-display text-[20px] font-bold text-white shadow-md">
                      B.
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
                        Contact &amp; Personal Details
                      </p>
                      <h3 className="font-display text-[22px] font-bold text-[#0F172A]">
                        {PROFILE.name}
                      </h3>
                      <p className="text-[12px] text-slate-500">{PROFILE.profession}</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center justify-between rounded-xl border border-[#FBCFE8] bg-[#FDF2F8]/70 px-3.5 py-2.5">
                      <div className="min-w-0">
                        <p className="font-mono text-[9.5px] font-bold uppercase text-[#BE185D]">
                          Email (placeholder)
                        </p>
                        <p className="truncate text-[13px] font-semibold text-[#0F172A]">
                          {PROFILE.links.emailPlaceholder}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#F9A8D4] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#BE185D]"
                      >
                        {copied ? <Check className="h-3 w-3 text-[#059669]" /> : <Copy className="h-3 w-3" />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={PROFILE.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2.5 text-[12.5px] font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE]"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                      <a
                        href={PROFILE.links.linkedinPlaceholder}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-xl border border-[#DDD6FE] bg-[#F5F3FF] px-3 py-2.5 text-[12.5px] font-semibold text-[#6D28D9] hover:bg-[#EDE9FE]"
                      >
                        <Linkedin className="h-4 w-4" />
                        <span>LinkedIn</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenModal({ kind: 'message' })}
                      className="btn-colorful mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-semibold"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send a Message</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 8: BACK TO MAIN DOOR — GOODBYE & SHUT DOOR */}
            {scene === 'goodbye' && (
              <motion.div
                key="scene-goodbye"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col items-center justify-center gap-6 md:flex-row md:gap-12"
              >
                <GuideBot pose={botPose} facing={botFacing} speech={botSpeech} />

                <div className="flex flex-col items-center">
                  <ModernDoor
                    label="GOODBYE · MAIN DOOR"
                    isOpen={mainDoorOpen}
                    hingeSide="left"
                    accentColor="#EC4899"
                    size="main"
                    onToggle={() => setManualMainOpen((prev) => !(prev ?? false))}
                  >
                    <div className="p-2">
                      <Sparkles className="mx-auto h-7 w-7 text-[#EC4899]" />
                      <p className="mt-2 font-display text-[19px] font-bold text-[#0F172A]">
                        See You Soon!
                      </p>
                      <p className="mt-1 text-[11.5px] text-slate-600">
                        Thanks for visiting {PROFILE.name}&apos;s house.
                      </p>
                    </div>
                  </ModernDoor>

                  <button
                    type="button"
                    onClick={() => scrollToTourProgress(0)}
                    className="btn-colorful mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold"
                  >
                    <ArrowUp className="h-4 w-4" />
                    <span>Tour Again from Entrance</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Subtle Tour Progress Bar */}
        <div className="pointer-events-none relative z-20 mx-auto mb-4 w-[82%] max-w-md">
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-200/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] via-55% via-[#EC4899] to-[#F59E0B] transition-all duration-150"
              style={{ width: `${Math.max(4, progress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
