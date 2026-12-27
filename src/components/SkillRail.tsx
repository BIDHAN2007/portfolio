import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Compass } from 'lucide-react';
import { JOURNEY, PROJECTS, SKILLS, type JourneyItem, type ProjectItem, type SkillItem } from '../data/portfolio';

interface RailEntry {
  id: string;
  label: string;
  sublabel: string;
  badge: string;
  gradient: string;
  stripeColor: string;
  icon: typeof Code2;
  onInspect: () => void;
}

interface SkillRailProps {
  onSelectSkill: (skill: SkillItem) => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectJourney: (item: JourneyItem) => void;
}

const RAIL_COLORS = [
  { gradient: 'from-[#1D4ED8] via-[#3B82F6] to-[#60A5FA]', stripe: '#FACC15' },
  { gradient: 'from-[#9B1C31] via-[#BE123C] to-[#FB7185]', stripe: '#FDE68A' },
  { gradient: 'from-[#0F766E] via-[#14B8A6] to-[#5EEAD4]', stripe: '#FFFFFF' },
  { gradient: 'from-[#B45309] via-[#F59E0B] to-[#FCD34D]', stripe: '#78350F' },
  { gradient: 'from-[#6D28D9] via-[#8B5CF6] to-[#C4B5FD]', stripe: '#FCE7F3' },
  { gradient: 'from-[#065F46] via-[#059669] to-[#34D399]', stripe: '#ECFDF5' },
  { gradient: 'from-[#0E7490] via-[#06B6D4] to-[#67E8F9]', stripe: '#FFFFFF' },
] as const;

export function SkillRail({
  onSelectSkill,
  onSelectProject,
  onSelectJourney,
}: SkillRailProps) {
  const [mode, setMode] = useState<'skills' | 'journey'>('skills');
  const [activeIndex, setActiveIndex] = useState<number>(3);

  const skillItems: RailEntry[] = SKILLS.slice(0, 7).map((s, idx) => ({
    id: s.name,
    label: s.name,
    sublabel: s.categoryLabel,
    badge: s.stage,
    gradient: RAIL_COLORS[idx % RAIL_COLORS.length].gradient,
    stripeColor: RAIL_COLORS[idx % RAIL_COLORS.length].stripe,
    icon: Code2,
    onInspect: () => onSelectSkill(s),
  }));

  const journeyItems: RailEntry[] = [
    {
      id: PROJECTS[0].id,
      label: PROJECTS[0].title,
      sublabel: PROJECTS[0].tagline,
      badge: PROJECTS[0].type,
      gradient: RAIL_COLORS[1].gradient,
      stripeColor: RAIL_COLORS[1].stripe,
      icon: Compass,
      onInspect: () => onSelectProject(PROJECTS[0]),
    },
    ...JOURNEY.map((j, idx) => ({
      id: j.id,
      label: j.category === 'Education' ? 'BCA Honours' : j.category === 'Credential' ? 'Cybersecurity' : j.title.split(' ')[0],
      sublabel: j.title,
      badge: j.category,
      gradient: RAIL_COLORS[(idx + 2) % RAIL_COLORS.length].gradient,
      stripeColor: RAIL_COLORS[(idx + 2) % RAIL_COLORS.length].stripe,
      icon: Award,
      onInspect: () => onSelectJourney(j),
    })),
  ];

  const items = mode === 'skills' ? skillItems : journeyItems;
  const safeActive = Math.min(activeIndex, items.length - 1);
  const current = items[safeActive];

  return (
    <section
      id="rail"
      className="w-full overflow-hidden border-t border-stone-200/80 bg-gradient-to-b from-[#FFFFFF] via-[#FDFAF5] to-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading + Toggle Tabs (frames 00:13–00:14) */}
        <div className="mb-14 flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <h2 className="font-serif-display text-[clamp(2.3rem,5.2vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.025em] text-[#141110]">
            Every {mode === 'skills' ? 'skill' : 'milestone'},{' '}
            <span className="italic text-[#9B1C31]">on the rail.</span>
          </h2>

          <div className="inline-flex rounded-full border border-stone-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => {
                setMode('skills');
                setActiveIndex(3);
              }}
              className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                mode === 'skills'
                  ? 'bg-[#9B1C31] text-white'
                  : 'text-[#5C534C] hover:text-[#141110]'
              }`}
            >
              Skills Rail
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('journey');
                setActiveIndex(0);
              }}
              className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                mode === 'journey'
                  ? 'bg-[#9B1C31] text-white'
                  : 'text-[#5C534C] hover:text-[#141110]'
              }`}
            >
              Projects &amp; Journey
            </button>
          </div>
        </div>

        {/* Sleek Brushed Metallic Hanging Rail */}
        <div className="relative mx-auto pt-8">
          <div
            aria-hidden="true"
            className="h-2.5 w-full rounded-full bg-gradient-to-b from-[#E5E2DC] via-[#A8A29E] to-[#78716C] shadow-[0_6px_14px_rgba(20,17,16,0.18)]"
          />

          {/* Hanging Drape Cards (focused sharp card pops forward, others gently blur/fade!) */}
          <div className="no-scrollbar -mt-1 flex items-start justify-center gap-3 overflow-x-auto pb-8 pt-2 sm:gap-5">
            {items.map((entry, idx) => {
              const isFocused = idx === safeActive;
              const Icon = entry.icon;
              return (
                <motion.button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    if (isFocused) {
                      entry.onInspect();
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  animate={{
                    scale: isFocused ? 1.08 : 0.9,
                    opacity: isFocused ? 1 : 0.42,
                    y: isFocused ? 10 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  style={{
                    filter: isFocused ? 'blur(0px)' : 'blur(1.8px)',
                  }}
                  className="group relative flex shrink-0 flex-col items-center focus:outline-none"
                >
                  {/* Wooden/Brass Hanger Hook */}
                  <div aria-hidden="true" className="flex flex-col items-center">
                    <span className="h-5 w-[2px] bg-[#92400E]" />
                    <span className="h-3 w-20 rounded-t-full border-t-[4px] border-x-[3px] border-[#B45309] bg-transparent sm:w-24" />
                  </div>

                  {/* Hanging Woven Card */}
                  <div
                    className={`relative flex h-[210px] w-[112px] flex-col items-center justify-between overflow-hidden rounded-b-xl rounded-t-sm bg-gradient-to-b p-3 text-white shadow-[0_24px_38px_-14px_rgba(20,17,16,0.34)] sm:h-[246px] sm:w-[138px] ${entry.gradient} ${
                      isFocused ? 'ring-2 ring-[#C6922B]/80 ring-offset-2' : ''
                    }`}
                  >
                    {/* Checkered woven zari top stripe */}
                    <div
                      aria-hidden="true"
                      className="h-2 w-full rounded-sm opacity-65"
                      style={{
                        background: `repeating-linear-gradient(90deg, ${entry.stripeColor} 0 8px, transparent 8px 16px)`,
                      }}
                    />

                    <div className="flex flex-col items-center text-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="mt-3 font-serif-display text-[15px] font-semibold leading-tight sm:text-[17px]">
                        {entry.label}
                      </p>
                    </div>

                    <div
                      aria-hidden="true"
                      className="h-2 w-full rounded-sm opacity-75"
                      style={{
                        background: `repeating-linear-gradient(90deg, ${entry.stripeColor} 0 8px, transparent 8px 16px)`,
                      }}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Focused Item Caption & Inspect CTA (frame 00:13–00:14 bottom bar) */}
        {current && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 flex max-w-md flex-col items-center text-center"
          >
            <p className="font-serif-display text-[26px] font-medium text-[#141110]">
              {current.label}
            </p>
            <p className="mt-1 text-[13.5px] text-[#5C534C]">{current.sublabel}</p>
            <span className="mt-2 rounded-full border border-[#E7C160] bg-[#FDF8EB] px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#92400E]">
              {current.badge}
            </span>
            <button
              type="button"
              onClick={current.onInspect}
              className="btn-crimson mt-4 inline-flex items-center gap-2 rounded-full px-6 py-2 text-[12.5px] font-semibold uppercase tracking-[0.12em]"
            >
              <span>Inspect Item</span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
