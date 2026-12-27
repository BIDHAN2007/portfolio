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

const STAGE_STYLE: Record<SkillItem['stage'], string> = {
  'Core Study': 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#93C5FD]',
  Learning: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#C4B5FD]',
  Fundamentals: 'border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#67E8F9]',
  Exploring: 'border-white/14 bg-white/[0.04] text-[#CBD5E1]',
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const visibleSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Skills & Technologies"
            title="Foundations and"
            accentWord="areas of learning."
            description="An honest view of the languages, web technologies, and emerging fields I am actively studying and exploring—without inflated scores or invented certifications."
          />

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-[#0A0E17]/80 p-1.5 backdrop-blur-md"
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
                  className={`relative rounded-xl px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                    isSelected ? 'text-white' : 'text-[#93A3BC] hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skillFilterActive"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-white/15 bg-gradient-to-r from-[#3B82F6]/25 to-[#8B5CF6]/20"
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
              return (
                <motion.article
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#93A3BC] transition-colors group-hover:border-[#60A5FA]/35 group-hover:text-[#60A5FA]">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.7} />
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium ${STAGE_STYLE[skill.stage]}`}
                      >
                        {skill.stage}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#F4F6FB]">
                      {skill.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#93A3BC]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/6 pt-3">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B768C]">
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
