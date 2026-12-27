import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Database, Layers, Shield, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory, type SkillItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICON: Record<SkillItem['category'], typeof Code2> = {
  programming: Terminal,
  frontend: Layers,
  backend: Database,
  interests: Shield,
};

const CATEGORY_THEME: Record<
  SkillItem['category'],
  { iconBox: string; cardHover: string; stripe: string; label: string }
> = {
  programming: {
    iconBox: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]',
    cardHover: 'hover:border-[#93C5FD] hover:shadow-[0_20px_42px_-22px_rgba(37,99,235,0.3)]',
    stripe: 'from-[#2563EB] to-[#38BDF8]',
    label: 'text-[#2563EB]',
  },
  frontend: {
    iconBox: 'bg-[#FDF2F8] text-[#DB2777] border-[#FBCFE8]',
    cardHover: 'hover:border-[#F9A8D4] hover:shadow-[0_20px_42px_-22px_rgba(236,72,153,0.3)]',
    stripe: 'from-[#EC4899] to-[#F97316]',
    label: 'text-[#DB2777]',
  },
  backend: {
    iconBox: 'bg-[#F5F3FF] text-[#7C3AED] border-[#DDD6FE]',
    cardHover: 'hover:border-[#C4B5FD] hover:shadow-[0_20px_42px_-22px_rgba(124,58,237,0.3)]',
    stripe: 'from-[#7C3AED] to-[#6366F1]',
    label: 'text-[#7C3AED]',
  },
  interests: {
    iconBox: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
    cardHover: 'hover:border-[#6EE7B7] hover:shadow-[0_20px_42px_-22px_rgba(5,150,105,0.28)]',
    stripe: 'from-[#059669] to-[#0891B2]',
    label: 'text-[#059669]',
  },
};

const STAGE_STYLE: Record<SkillItem['stage'], string> = {
  'Core Study': 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]',
  Learning: 'border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]',
  Fundamentals: 'border-[#A5F3FC] bg-[#ECFEFF] text-[#0E7490]',
  Exploring: 'border-[#FED7AA] bg-[#FFF7ED] text-[#C2410C]',
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const visibleSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 bg-gradient-to-b from-[#F4F7FC]/70 via-[#FAFBFD] to-[#FDF4F8]/50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Ground Floor · Technology Workshop"
            title="Foundations and"
            accentWord="areas of learning."
            description="An honest view of the languages, web technologies, and emerging fields I am actively studying and exploring—without inflated scores or invented certifications."
          />

          {/* Interactive colorful category filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white/90 p-1.5 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.2)] backdrop-blur-md"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                    isSelected ? 'text-white' : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skillFilterActive"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] shadow-[0_6px_16px_-6px_rgba(124,58,237,0.55)]"
                    />
                  )}
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => {
              const Icon = CATEGORY_ICON[skill.category];
              const theme = CATEGORY_THEME[skill.category];
              return (
                <motion.article
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_14px_30px_-22px_rgba(15,23,42,0.16)] transition-all duration-200 ${theme.cardHover}`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${theme.stripe}`}
                  />
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${theme.iconBox}`}
                      >
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${STAGE_STYLE[skill.stage]}`}
                      >
                        {skill.stage}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[19px] font-bold tracking-[-0.02em] text-[#0F172A]">
                      {skill.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#475569]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3">
                    <span
                      className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] ${theme.label}`}
                    >
                      {skill.categoryLabel}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
