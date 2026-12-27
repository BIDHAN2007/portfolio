import { motion } from 'framer-motion';
import { Award, BarChart3, Code2, GraduationCap } from 'lucide-react';
import { JOURNEY, type JourneyItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const ITEM_ICON: Record<string, typeof GraduationCap> = {
  bca: GraduationCap,
  'dev-learning': Code2,
  'data-analytics': BarChart3,
  cybersecurity: Award,
};

const NODE_GRADIENT: Record<string, string> = {
  bca: 'from-[#2563EB] to-[#38BDF8] shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)]',
  'dev-learning': 'from-[#7C3AED] to-[#A855F7] shadow-[0_8px_20px_-6px_rgba(124,58,237,0.55)]',
  'data-analytics': 'from-[#EC4899] to-[#F97316] shadow-[0_8px_20px_-6px_rgba(236,72,153,0.5)]',
  cybersecurity: 'from-[#059669] to-[#0891B2] shadow-[0_8px_20px_-6px_rgba(5,150,105,0.5)]',
};

const CATEGORY_BADGE: Record<JourneyItem['category'], string> = {
  Education: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]',
  Learning: 'border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]',
  Credential: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
};

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 bg-gradient-to-b from-[#FAFBFD] via-[#F5F3FF]/45 to-[#FAFBFD] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              index="04"
              eyebrow="Learning Journey"
              title="Education, growth &"
              accentWord="credentials."
              description="My current foundation in software development and technology—focused on academic rigor, consistent self-study, and verified coursework."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="relative pl-9 sm:pl-12">
              {/* Colorful vertical gradient timeline rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[#2563EB] via-[#7C3AED] via-55% via-[#EC4899] to-[#059669] opacity-60 sm:left-[15px]"
              />

              <div className="space-y-6">
                {JOURNEY.map((item, idx) => {
                  const Icon = ITEM_ICON[item.id] ?? Code2;
                  const nodeColor = NODE_GRADIENT[item.id] ?? NODE_GRADIENT.bca;
                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, x: -12, y: 12 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative"
                    >
                      {/* Colorful timeline node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-9 top-6 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-white ring-4 ring-[#FAFBFD] sm:-left-12 sm:h-8 sm:w-8 ${nodeColor}`}
                      >
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} />
                      </span>

                      <div className="glass-panel glass-panel-hover rounded-2xl p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${CATEGORY_BADGE[item.category]}`}
                          >
                            {item.category}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-slate-400">
                            STEP {item.index}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-[19px] font-bold tracking-[-0.02em] text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] font-medium text-[#64748B]">
                          {item.subtitle}
                        </p>

                        <p className="mt-3 text-[14px] leading-[1.7] text-[#475569]">
                          {item.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#334155]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
