import { motion } from 'framer-motion';
import { Award, BarChart3, Code2, GraduationCap } from 'lucide-react';
import { JOURNEY, type JourneyItem } from '../data/portfolio';

interface JourneySectionProps {
  onSelectJourney: (item: JourneyItem) => void;
}

const ICONS = {
  bca: GraduationCap,
  'dev-learning': Code2,
  'data-analytics': BarChart3,
  cybersecurity: Award,
} as const;

export function JourneySection({ onSelectJourney }: JourneySectionProps) {
  return (
    <section id="journey" className="w-full border-t border-stone-200/80 bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#9B1C31]">
              Education &amp; Credentials
            </p>
            <h2 className="mt-2 font-serif-display text-[clamp(2.2rem,5vw,3.5rem)] font-medium leading-[1.06] text-[#141110]">
              The <span className="italic text-[#9B1C31]">Journey</span> So Far.
            </h2>
          </div>
          <p className="max-w-sm text-[14px] text-[#5C534C]">
            Click any milestone card to read the full story of my BCA Honours degree, study areas, and verified course work.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((item, idx) => {
            const Icon = ICONS[item.id as keyof typeof ICONS] ?? Code2;
            const accents = [
              'border-[#BFDBFE] hover:border-[#2563EB] bg-[#F8FAFF]',
              'border-[#FECDD3] hover:border-[#9B1C31] bg-[#FFF8F9]',
              'border-[#FDE68A] hover:border-[#D97706] bg-[#FFFDF5]',
              'border-[#A7F3D0] hover:border-[#047857] bg-[#F4FDF9]',
            ][idx % 4];
            const iconColor = [
              'text-[#1D4ED8] bg-white',
              'text-[#9B1C31] bg-white',
              'text-[#B45309] bg-white',
              'text-[#047857] bg-white',
            ][idx % 4];

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onSelectJourney(item)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`group flex flex-col justify-between rounded-2xl border p-6 text-left shadow-[0_14px_28px_-20px_rgba(20,17,16,0.16)] transition-all duration-200 hover:-translate-y-1 ${accents}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-sm ${iconColor}`}>
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <span className="font-mono text-[10.5px] font-bold text-stone-400">
                      {item.index}
                    </span>
                  </div>
                  <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9B1C31]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-serif-display text-[19px] font-semibold leading-snug text-[#141110]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#5C534C]">{item.subtitle}</p>
                </div>
                <span className="mt-5 font-mono text-[10.5px] font-semibold text-[#141110] group-hover:text-[#9B1C31]">
                  Read more →
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
