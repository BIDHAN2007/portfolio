import { motion } from 'framer-motion';
import { Award, BarChart3, Code2, DoorOpen, GraduationCap } from 'lucide-react';
import { JOURNEY, type JourneyItem, type RoomId } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface ExperienceProps {
  onOpenRoom?: (roomId: RoomId) => void;
}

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

export function Experience({ onOpenRoom }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 bg-gradient-to-b from-[#FAFBFD] via-[#F5F3FF]/45 to-[#FAFBFD] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="05"
            eyebrow="Upper Floor · Study & Archive"
            title="Education, growth &"
            accentWord="credentials."
            description="Upstairs sits the sunlit study holding my degree progress, self-directed study, data analytics exploration, and verified coursework."
          />

          {onOpenRoom && (
            <button
              type="button"
              onClick={() => onOpenRoom('journey')}
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-2 font-mono text-[12px] font-semibold text-[#047857] shadow-sm transition-colors hover:bg-[#D1FAE5]"
            >
              <DoorOpen className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Open Study Room</span>
            </button>
          )}
        </div>

        {/* KAGE-inspired Chapter Room Directory Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((item, idx) => {
            const Icon = ITEM_ICON[item.id] ?? Code2;
            const nodeColor = NODE_GRADIENT[item.id] ?? NODE_GRADIENT.bca;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white ${nodeColor}`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <span className="font-mono text-[11px] font-bold text-slate-400">
                      CH {item.index}
                    </span>
                  </div>

                  <span
                    className={`mt-4 inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${CATEGORY_BADGE[item.category]}`}
                  >
                    {item.category}
                  </span>

                  <h3 className="mt-3 font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-medium text-[#64748B]">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-[#334155]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
