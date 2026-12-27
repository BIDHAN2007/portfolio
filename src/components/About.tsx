import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const PILLAR_STYLES = [
  {
    bar: 'from-[#2563EB] to-[#38BDF8]',
    num: 'text-[#2563EB] bg-[#EFF6FF] border-[#BFDBFE]',
    hover: 'hover:border-[#93C5FD] hover:bg-[#F8FAFF]',
  },
  {
    bar: 'from-[#7C3AED] to-[#A855F7]',
    num: 'text-[#7C3AED] bg-[#F5F3FF] border-[#DDD6FE]',
    hover: 'hover:border-[#C4B5FD] hover:bg-[#FBF9FF]',
  },
  {
    bar: 'from-[#EC4899] to-[#F97316]',
    num: 'text-[#DB2777] bg-[#FDF2F8] border-[#FBCFE8]',
    hover: 'hover:border-[#F9A8D4] hover:bg-[#FFF8FB]',
  },
  {
    bar: 'from-[#059669] to-[#0891B2]',
    num: 'text-[#059669] bg-[#ECFDF5] border-[#A7F3D0]',
    hover: 'hover:border-[#6EE7B7] hover:bg-[#F4FDF9]',
  },
] as const;

const HOUSE_STATS = [
  { value: '05', label: 'Interactive Rooms', color: 'text-[#2563EB]' },
  { value: '02', label: 'House Floors', color: 'text-[#7C3AED]' },
  { value: '13', label: 'Skills & Areas', color: 'text-[#DB2777]' },
  { value: '01', label: 'Live Platform', color: 'text-[#059669]' },
] as const;

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* KAGE-inspired Threshold Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {HOUSE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_12px_28px_-20px_rgba(15,23,42,0.16)]"
            >
              <p className={`font-display text-[32px] font-bold leading-none tracking-[-0.03em] sm:text-[38px] ${stat.color}`}>
                {stat.value}
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="The Gate · About"
              title="Curiosity driven by"
              accentWord="building."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="glass-panel mt-8 overflow-hidden rounded-2xl p-6"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)]">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.85} />
                </span>
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                    Current Education
                  </p>
                  <p className="mt-1 font-display text-[16px] font-bold text-[#0F172A]">
                    {PROFILE.degree}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-[#334155]">
                    {PROFILE.university}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#64748B]">
                    Affiliated with {PROFILE.affiliation}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="space-y-5 text-[15.5px] leading-[1.82] text-[#334155] sm:text-[16.5px]"
            >
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Colorful 2x2 pillar cards */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {PROFILE.aboutPillars.map((pillar, index) => {
                const style = PILLAR_STYLES[index % PILLAR_STYLES.length];
                return (
                  <motion.div
                    key={pillar.index}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className={`relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_14px_30px_-22px_rgba(15,23,42,0.18)] transition-all duration-200 ${style.hover}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${style.bar}`}
                    />
                    <span
                      className={`inline-flex items-center rounded-lg border px-2 py-0.5 font-mono text-[11px] font-semibold ${style.num}`}
                    >
                      {pillar.index}
                    </span>
                    <h3 className="mt-3 font-display text-[17px] font-bold tracking-[-0.015em] text-[#0F172A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#475569]">
                      {pillar.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
