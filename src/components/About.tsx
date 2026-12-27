import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title="Curiosity driven by"
              accentWord="building."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="glass-panel mt-8 rounded-2xl p-6"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#60A5FA]/25 bg-[#3B82F6]/10 text-[#60A5FA]">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#93A3BC]">
                    Current Education
                  </p>
                  <p className="mt-1 font-display text-[16px] font-semibold text-[#F4F6FB]">
                    {PROFILE.degree}
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#A5B0C5]">
                    {PROFILE.university}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#6B768C]">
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
              className="space-y-5 text-[15.5px] leading-[1.82] text-[#A5B0C5] sm:text-[16.5px]"
            >
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Editorial hairline 2x2 grid */}
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2">
              {PROFILE.aboutPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="bg-[#090C13] p-6 transition-colors duration-200 hover:bg-[#0E131F]"
                >
                  <span className="font-mono text-[11px] font-medium text-[#60A5FA]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 font-display text-[17px] font-semibold tracking-[-0.015em] text-[#F4F6FB]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-[#93A3BC]">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
