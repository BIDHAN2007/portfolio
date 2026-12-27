import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Code2 } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolio';

interface PickASkillProps {
  onSelectSkill: (skill: SkillItem) => void;
}

// Vibrant poster deck palette directly inspired by ZARIYA frames 00:10–00:12
const POSTER_COLORS = [
  { bg: 'from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB]', word: '#FACC15' }, // Palace Cobalt
  { bg: 'from-[#B45309] via-[#D97706] to-[#F59E0B]', word: '#FFFBEB' }, // Bengal Gold
  { bg: 'from-[#881337] via-[#BE185D] to-[#E11D48]', word: '#FDE68A' }, // Kanchi Rani
  { bg: 'from-[#9A3412] via-[#C2410C] to-[#EA580C]', word: '#FEF3C7' }, // Sunset Zari
  { bg: 'from-[#065F46] via-[#0F766E] to-[#0D9488]', word: '#ECFDF5' }, // Koora Emerald
  { bg: 'from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]', word: '#FDE047' }, // Murshidabad Red
  { bg: 'from-[#155E75] via-[#0E7490] to-[#06B6D4]', word: '#ECFEFF' }, // Monsoon Teal
  { bg: 'from-[#4C1D95] via-[#6D28D9] to-[#7C3AED]', word: '#FCE7F3' }, // Royal Plum
] as const;

export function PickASkill({ onSelectSkill }: PickASkillProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const nudge = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section id="skill-deck" className="w-full overflow-hidden bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#9B1C31]">
              The Tech Collection · {SKILLS.length} Cards
            </p>
            <h2 className="mt-2 font-serif-display text-[clamp(2.4rem,5.4vw,4rem)] font-medium leading-[1.02] tracking-[-0.025em] text-[#141110]">
              Pick a <span className="italic text-[#9B1C31]">Skill</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Scroll skills left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#141110] transition-colors hover:border-[#9B1C31] hover:text-[#9B1C31]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Scroll skills right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#141110] transition-colors hover:border-[#9B1C31] hover:text-[#9B1C31]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Scrollable Colorful Tall Poster Cards (frames 00:10–00:12) */}
      <div
        ref={scrollRef}
        className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]"
      >
        {SKILLS.map((skill, idx) => {
          const palette = POSTER_COLORS[idx % POSTER_COLORS.length];
          const displayWord = skill.name.toUpperCase().replace('FUNDAMENTALS', '').replace('LEARNING', '').trim();
          return (
            <motion.button
              key={skill.name}
              type="button"
              onClick={() => onSelectSkill(skill)}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className={`group relative flex h-[340px] w-[228px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b p-5 text-left text-white shadow-[0_22px_40px_-20px_rgba(20,17,16,0.38)] sm:h-[372px] sm:w-[248px] ${palette.bg}`}
            >
              {/* Decorative fine gold editorial inner frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-xl border border-white/20"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80">
                  {String(idx + 1).padStart(2, '0')} · {skill.categoryLabel}
                </span>
                <Code2 className="h-4 w-4 text-white/75" />
              </div>

              {/* Giant Bold Condensed Poster Title (exact ZARIYA poster vibe!) */}
              <div className="relative z-10 my-auto">
                <p
                  className="font-poster text-[clamp(2.35rem,3.4vw,3rem)] leading-[0.92] uppercase break-words"
                  style={{ color: palette.word }}
                >
                  {displayWord}
                </p>
                <p className="mt-3 line-clamp-3 text-[12px] leading-[1.5] text-white/85">
                  {skill.description}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-3">
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em]">
                  {skill.stage}
                </span>
                <span className="font-mono text-[10.5px] font-semibold text-white/95">
                  Details →
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
