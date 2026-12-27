import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Code2,
  Compass,
  Github,
  Layers,
  Mail,
  Plus,
  X,
} from 'lucide-react';
import {
  HOUSE_ROOMS,
  JOURNEY,
  PROFILE,
  PROJECTS,
  SKILLS,
  type RoomId,
} from '../data/portfolio';

interface RoomModalProps {
  roomId: RoomId | null;
  onClose: () => void;
  onSelectRoom: (roomId: RoomId) => void;
}

const ROOM_ICONS = {
  projects: Compass,
  tech: Layers,
  upcoming: Plus,
  journey: Award,
  contact: Mail,
} as const;

export function RoomModal({ roomId, onClose, onSelectRoom }: RoomModalProps) {
  const roomIndex = roomId ? HOUSE_ROOMS.findIndex((r) => r.id === roomId) : -1;
  const room = roomIndex >= 0 ? HOUSE_ROOMS[roomIndex] : null;
  const prevRoom = roomIndex >= 0 ? HOUSE_ROOMS[(roomIndex - 1 + HOUSE_ROOMS.length) % HOUSE_ROOMS.length] : null;
  const nextRoom = roomIndex >= 0 ? HOUSE_ROOMS[(roomIndex + 1) % HOUSE_ROOMS.length] : null;

  useEffect(() => {
    if (!room) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [room, onClose]);

  const jumpToSection = (sectionId: string) => {
    onClose();
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <AnimatePresence>
      {room && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/45 backdrop-blur-sm"
          />

          {/* Modal panel — slides open like stepping through a doorway */}
          <motion.div
            key={room.id}
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-[0_36px_90px_-24px_rgba(15,23,42,0.35)]"
          >
            {/* Colorful top doorway accent bar */}
            <div
              className="h-2 w-full"
              style={{
                background: `linear-gradient(90deg, ${room.accentFrom}, ${room.accentTo})`,
              }}
            />

            {/* Header */}
            <div
              className="relative border-b border-slate-100 px-6 pb-5 pt-6 sm:px-8"
              style={{
                background: `linear-gradient(135deg, ${room.softBg} 0%, #FFFFFF 70%)`,
              }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close room"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>

              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]"
                  style={{
                    backgroundColor: room.softBg,
                    borderColor: room.border,
                    color: room.text,
                  }}
                >
                  <span>Room {room.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{room.floor}</span>
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3.5 pr-10">
                {(() => {
                  const Icon = ROOM_ICONS[room.id];
                  return (
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                      style={{
                        background: `linear-gradient(135deg, ${room.accentFrom}, ${room.accentTo})`,
                      }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                  );
                })()}
                <div>
                  <h3
                    id="room-modal-title"
                    className="font-display text-[24px] font-bold leading-tight tracking-[-0.025em] text-[#0F172A] sm:text-[28px]"
                  >
                    {room.name}
                  </h3>
                  <p className="text-[13.5px] font-medium text-[#64748B]">{room.subtitle}</p>
                </div>
              </div>
            </div>

            {/* Room interactive body */}
            <div className="space-y-5 px-6 py-6 sm:px-8">
              <p className="text-[15px] leading-[1.7] text-[#334155]">{room.description}</p>

              {/* Dynamic content inside each room */}
              {room.id === 'projects' && (
                <div className="rounded-2xl border border-[#BFDBFE] bg-[#F8FAFF] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                        Featured Build
                      </p>
                      <p className="mt-0.5 font-display text-[20px] font-bold text-[#0F172A]">
                        {PROJECTS[0].title}
                      </p>
                      <p className="text-[13px] text-slate-600">{PROJECTS[0].tagline}</p>
                    </div>
                    <span className="rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#047857]">
                      {PROJECTS[0].type}
                    </span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-[#475569]">
                    {PROJECTS[0].description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {PROJECTS[0].focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-[#BFDBFE] bg-white px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#1D4ED8]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      href={PROJECTS[0].liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-colorful inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </a>
                    <a
                      href={PROJECTS[0].githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] font-semibold text-[#0F172A] hover:border-[#2563EB]"
                    >
                      <Github className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              )}

              {room.id === 'tech' && (
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {SKILLS.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-[#DDD6FE] bg-[#FAF8FF] p-3"
                    >
                      <div className="flex items-center gap-1.5">
                        <Code2 className="h-3.5 w-3.5 text-[#7C3AED]" strokeWidth={2} />
                        <p className="font-display text-[13.5px] font-bold text-[#0F172A]">
                          {skill.name}
                        </p>
                      </div>
                      <p className="mt-1 font-mono text-[10px] font-medium text-[#6D28D9]">
                        {skill.stage}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {room.id === 'upcoming' && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      slot: 'Slot 02',
                      title: 'Next Web Build',
                      detail: 'Full-stack or interactive React project in planning.',
                      color: 'border-[#FBCFE8] bg-[#FDF2F8] text-[#BE185D]',
                    },
                    {
                      slot: 'Slot 03',
                      title: 'Python / AI-ML Lab',
                      detail: 'Practical automation scripts and machine learning exploration.',
                      color: 'border-[#FED7AA] bg-[#FFF7ED] text-[#C2410C]',
                    },
                  ].map((item) => (
                    <div key={item.slot} className={`rounded-2xl border p-4 ${item.color}`}>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                        {item.slot} · Open
                      </p>
                      <p className="mt-1.5 font-display text-[16px] font-bold text-[#0F172A]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[13px] text-[#475569]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {room.id === 'journey' && (
                <div className="space-y-2.5">
                  {JOURNEY.map((step) => (
                    <div
                      key={step.id}
                      className="rounded-xl border border-[#A7F3D0] bg-[#F4FDF9] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#047857]">
                          {step.index} · {step.category}
                        </span>
                      </div>
                      <p className="mt-1 font-display text-[15px] font-bold text-[#0F172A]">
                        {step.title}
                      </p>
                      <p className="text-[12.5px] text-[#475569]">{step.subtitle}</p>
                    </div>
                  ))}
                </div>
              )}

              {room.id === 'contact' && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 transition-colors hover:border-[#60A5FA]"
                  >
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase text-[#1D4ED8]">
                        GitHub
                      </p>
                      <p className="mt-0.5 text-[13.5px] font-bold text-[#0F172A]">
                        {PROFILE.links.githubLabel}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#2563EB]" />
                  </a>
                  <div className="rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
                    <p className="font-mono text-[10px] font-semibold uppercase text-[#C2410C]">
                      Email (placeholder)
                    </p>
                    <p className="mt-0.5 truncate text-[13.5px] font-bold text-[#0F172A]">
                      {PROFILE.links.emailPlaceholder}
                    </p>
                  </div>
                </div>
              )}

              {/* Room navigation controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-2">
                  {prevRoom && (
                    <button
                      type="button"
                      onClick={() => onSelectRoom(prevRoom.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>{prevRoom.shortLabel}</span>
                    </button>
                  )}
                  {nextRoom && (
                    <button
                      type="button"
                      onClick={() => onSelectRoom(nextRoom.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                    >
                      <span>{nextRoom.shortLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => jumpToSection(room.sectionId)}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]"
                  style={{
                    background: `linear-gradient(90deg, ${room.accentFrom}, ${room.accentTo})`,
                  }}
                >
                  <span>Walk to Full Room</span>
                  <ArrowDownRight className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
