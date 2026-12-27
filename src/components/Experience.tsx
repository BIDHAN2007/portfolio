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

const CATEGORY_BADGE: Record<JourneyItem['category'], string> = {
  Education: 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#93C5FD]',
  Learning: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#C4B5FD]',
  Credential: 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#67E8F9]',
};

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              index="04"
              eyebrow="Learning Journey"
              title="Education, growth & "
              accentWord="credentials."
              description="My current foundation in software development and technology—focused on academic rigor, consistent self-study, and verified coursework."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="relative pl-8 sm:pl-10">
              {/* Vertical gradient timeline line */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#3B82F6]/60 via-[#8B5CF6]/40 to-transparent sm:left-[15px]"
              />

              <div className="space-y-6">
                {JOURNEY.map((item, idx) => {
                  const Icon = ITEM_ICON[item.id] ?? Code2;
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
                      {/* Timeline node dot */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-[#0A0D14] text-[#60A5FA] shadow-[0_0_18px_-2px_rgba(59,130,246,0.5)] sm:-left-10 sm:h-8 sm:w-8"
                      >
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.7} />
                      </span>

                      <div className="glass-panel glass-panel-hover rounded-2xl p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium ${CATEGORY_BADGE[item.category]}`}
                          >
                            {item.category}
                          </span>
                          <span className="font-mono text-[11px] text-[#6B768C]">
                            STEP {item.index}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#F4F6FB]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] font-medium text-[#93A3BC]">
                          {item.subtitle}
                        </p>

                        <p className="mt-3 text-[14px] leading-[1.7] text-[#A5B0C5]">
                          {item.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-[#CBD5E1]"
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
