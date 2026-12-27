import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Calendar,
  Code2,
  Compass,
  Database,
  Github,
  Layers,
  Plus,
  Users,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

interface SpotlightItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  badge: string;
  gradient: string;
  softBg: string;
  textColor: string;
  borderColor: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  icon: typeof Compass;
}

const SPOTLIGHT_ITEMS: SpotlightItem[] = [
  {
    id: 'programming',
    title: 'Core Languages',
    category: 'Programming',
    tagline: 'Python · C · Java · JavaScript',
    description:
      'Strong computer science foundations written across structured, object-oriented, and dynamic languages—focused on clean logic and problem-solving.',
    badge: 'Core Study',
    gradient: 'from-[#1D4ED8] via-[#2563EB] to-[#3B82F6]',
    softBg: '#EFF6FF',
    textColor: '#1D4ED8',
    borderColor: '#BFDBFE',
    tags: ['Python', 'C', 'Java', 'JavaScript'],
    icon: Code2,
  },
  {
    id: 'frontend',
    title: 'Frontend Craft',
    category: 'Web UI',
    tagline: 'HTML · CSS · React',
    description:
      'Designing responsive, smooth, accessible web interfaces with modern React components and polished interactive styling.',
    badge: 'Learning',
    gradient: 'from-[#0F766E] via-[#0D9488] to-[#0891B2]',
    softBg: '#ECFEFF',
    textColor: '#0F766E',
    borderColor: '#99F6E4',
    tags: ['HTML5', 'CSS3', 'React', 'Responsive UI'],
    icon: Layers,
  },
  {
    id: 'campusconnect',
    title: PROJECTS[0].title,
    category: 'Featured Build',
    tagline: PROJECTS[0].tagline,
    description: PROJECTS[0].description,
    badge: 'Live Platform',
    gradient: 'from-[#9B1C31] via-[#BE123C] to-[#E11D48]',
    softBg: '#FFF1F2',
    textColor: '#9B1C31',
    borderColor: '#FECDD3',
    tags: [...PROJECTS[0].focusAreas],
    liveUrl: PROJECTS[0].liveUrl,
    githubUrl: PROJECTS[0].githubUrl,
    icon: Compass,
  },
  {
    id: 'backend',
    title: 'Backend Basics',
    category: 'Server & Data',
    tagline: 'PHP · Databases · Request Lifecycle',
    description:
      'Understanding server-side scripting, relational data modeling, and how modern web applications store and deliver information.',
    badge: 'Fundamentals',
    gradient: 'from-[#5B21B6] via-[#7C3AED] to-[#9333EA]',
    softBg: '#F5F3FF',
    textColor: '#6D28D9',
    borderColor: '#DDD6FE',
    tags: ['PHP', 'Databases', 'Server Logic'],
    icon: Database,
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    category: 'Credential',
    tagline: 'Tech Mahindra Foundation · 10 Hours',
    description:
      'Completed a 10-hour online Cybersecurity course through Tech Mahindra Foundation via Skill India Digital Hub.',
    badge: 'Completed',
    gradient: 'from-[#065F46] via-[#047857] to-[#10B981]',
    softBg: '#ECFDF5',
    textColor: '#047857',
    borderColor: '#A7F3D0',
    tags: ['10-Hr Course', 'Skill India Digital Hub', 'Security Basics'],
    icon: Award,
  },
  {
    id: 'next-build',
    title: 'Next Build',
    category: 'Open Slot',
    tagline: 'Upcoming Web / AI-ML / Python Project',
    description:
      'Reserved slot for the next live project as Bidhan continues shipping new ideas across full-stack web, Python, automation, and AI/ML.',
    badge: 'Upcoming',
    gradient: 'from-[#B45309] via-[#D97706] to-[#F59E0B]',
    softBg: '#FFFBEB',
    textColor: '#B45309',
    borderColor: '#FDE68A',
    tags: ['Slot 02', 'Python', 'AI / ML', 'Automation'],
    githubUrl: PROFILE.links.github,
    icon: Plus,
  },
];

export function TryTheBuild() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = SPOTLIGHT_ITEMS.find((item) => item.id === selectedId) ?? null;

  return (
    <section id="spotlight" className="w-full border-y border-stone-200/80 bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimatePresence mode="wait">
          {!selected ? (
            /* LINEUP VIEW (frame 00:05 — centered card taller, flanking cards smaller + right thumbnail bar!) */
            <motion.div
              key="lineup"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-serif-display text-[clamp(2.4rem,5.4vw,4rem)] font-medium leading-[1.02] tracking-[-0.025em] text-[#141110]">
                    Explore the <span className="italic text-[#9B1C31]">Build.</span>
                  </h2>
                  <p className="mt-2.5 text-[15px] text-[#5C534C]">
                    Six pillars, styled front to back. Tap any piece to step inside its spotlight view.
                  </p>
                </div>
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9B1C31]">
                  Interactive Showcase
                </span>
              </div>

              <div className="grid items-end gap-4 lg:grid-cols-12">
                {/* 6 Standing Cards with center highlight (CampusConnect index 2) */}
                <div className="grid grid-cols-2 items-end gap-3 sm:grid-cols-3 lg:col-span-11 lg:grid-cols-6">
                  {SPOTLIGHT_ITEMS.map((item, idx) => {
                    const Icon = item.icon;
                    const isCenter = idx === 2;
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        whileHover={{ y: -8, scale: 1.02 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                        className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b p-4 text-left text-white shadow-[0_20px_36px_-18px_rgba(20,17,16,0.34)] ${item.gradient} ${
                          isCenter
                            ? 'h-[310px] sm:h-[340px] ring-2 ring-[#F2CF78]/80'
                            : idx === 1 || idx === 3
                              ? 'h-[270px] sm:h-[296px]'
                              : 'h-[248px] sm:h-[268px]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em]">
                            {item.badge}
                          </span>
                        </div>

                        <div className="my-auto flex flex-col items-center text-center">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-sm transition-transform group-hover:scale-110">
                            <Icon className="h-6 w-6" strokeWidth={1.8} />
                          </span>
                          <p className="mt-3 font-serif-display text-[19px] font-semibold leading-tight">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[11px] leading-snug text-white/80">
                            {item.category}
                          </p>
                        </div>

                        <span className="w-full rounded-full bg-white/95 py-1.5 text-center font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#141110]">
                          Inspect →
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Mini Right-Side Vertical Thumbnail Picker (frame 00:05) */}
                <div className="hidden flex-col gap-2 lg:col-span-1 lg:flex">
                  {SPOTLIGHT_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      title={item.title}
                      className={`h-10 w-full rounded-lg bg-gradient-to-br opacity-80 transition-all hover:scale-105 hover:opacity-100 ${item.gradient}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            /* ISOLATED SPOTLIGHT DETAIL VIEW (frames 00:06–00:08 — Back button + giant spotlight + right switcher!) */
            <motion.div
              key={`detail-${selected.id}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="mb-8 inline-flex items-center gap-2 font-serif-display text-[18px] font-medium text-[#141110] transition-colors hover:text-[#9B1C31]"
              >
                <ArrowLeft className="h-4.5 w-4.5" />
                <span>Back to all showcase pieces</span>
              </button>

              <div className="grid items-center gap-8 lg:grid-cols-12">
                {/* Giant Centered Featured Card */}
                <div className="lg:col-span-5">
                  <div
                    className={`relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white shadow-[0_32px_68px_-22px_rgba(20,17,16,0.4)] ${selected.gradient}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/20 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]">
                        {selected.badge}
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/80">
                        {selected.category}
                      </span>
                    </div>

                    <div className="my-8 flex flex-col items-center text-center">
                      {(() => {
                        const Icon = selected.icon;
                        return (
                          <span className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/35 bg-white/15 backdrop-blur-sm">
                            <Icon className="h-9 w-9" strokeWidth={1.7} />
                          </span>
                        );
                      })()}
                      <h3 className="mt-5 font-serif-display text-[36px] font-semibold leading-tight">
                        {selected.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] text-white/85">{selected.tagline}</p>
                    </div>

                    <div className="h-1 w-full rounded-full bg-white/25" />
                  </div>
                </div>

                {/* Details + Live Preview Mockup for CampusConnect */}
                <div className="lg:col-span-6">
                  <span
                    className="inline-flex rounded-full border px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
                    style={{
                      backgroundColor: selected.softBg,
                      borderColor: selected.borderColor,
                      color: selected.textColor,
                    }}
                  >
                    {selected.category}
                  </span>
                  <h3 className="mt-3 font-serif-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] text-[#141110]">
                    {selected.title}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[#5C534C]">
                    {selected.tagline}
                  </p>
                  <p className="mt-5 text-[15.5px] leading-[1.78] text-[#3F3A36]">
                    {selected.description}
                  </p>

                  {selected.id === 'campusconnect' && (
                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-[#9B1C31]">
                        <Calendar className="h-4 w-4" />
                        <p className="mt-1 text-[12px] font-bold">Events</p>
                      </div>
                      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[#B45309]">
                        <Users className="h-4 w-4" />
                        <p className="mt-1 text-[12px] font-bold">Communities</p>
                      </div>
                      <div className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-[#0F766E]">
                        <ArrowUpRight className="h-4 w-4" />
                        <p className="mt-1 text-[12px] font-bold">Register</p>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {selected.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-stone-200 bg-[#FDFAF5] px-3 py-1 font-mono text-[11px] font-medium text-[#3F3A36]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-crimson inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
                      >
                        <span>Open Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {selected.githubUrl && (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#141110] transition-colors hover:border-[#9B1C31] hover:text-[#9B1C31]"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right-side Quick Switcher Thumbnails (frame 00:07) */}
                <div className="flex flex-row gap-2 overflow-x-auto lg:col-span-1 lg:flex-col">
                  {SPOTLIGHT_ITEMS.map((item) => {
                    const active = item.id === selected.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        title={item.title}
                        className={`h-11 min-w-[44px] rounded-xl bg-gradient-to-br transition-all lg:w-full ${item.gradient} ${
                          active
                            ? 'ring-2 ring-[#9B1C31] ring-offset-2 scale-105'
                            : 'opacity-50 hover:opacity-90'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
