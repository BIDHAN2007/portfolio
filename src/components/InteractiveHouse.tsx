import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Compass,
  DoorOpen,
  Layers,
  Mail,
  Plus,
} from 'lucide-react';
import { HOUSE_ROOMS, type HouseRoom, type RoomId } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface InteractiveHouseProps {
  onOpenRoom: (roomId: RoomId) => void;
}

const ROOM_ICON: Record<RoomId, typeof Compass> = {
  projects: Compass,
  tech: Layers,
  upcoming: Plus,
  journey: Award,
  contact: Mail,
};

function RoomDoorTile({
  room,
  onOpen,
}: {
  room: HouseRoom;
  onOpen: (roomId: RoomId) => void;
}) {
  const [opening, setOpening] = useState(false);
  const Icon = ROOM_ICON[room.id];

  const handleClick = () => {
    setOpening(true);
    window.setTimeout(() => {
      onOpen(room.id);
      window.setTimeout(() => setOpening(false), 450);
    }, 320);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group relative flex h-full min-h-[168px] w-full flex-col justify-between overflow-hidden rounded-2xl border-2 bg-white p-4 text-left shadow-[0_14px_30px_-18px_rgba(15,23,42,0.2)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_22px_44px_-18px_rgba(124,58,237,0.28)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#7C3AED]/40 sm:p-5"
      style={{ borderColor: room.border }}
    >
      {/* Glowing interior background visible when doors slide apart */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, ${room.softBg} 0%, #FFFFFF 100%)`,
        }}
      />

      {/* Sliding translucent shoji door overlay */}
      <motion.div
        aria-hidden="true"
        animate={{ x: opening ? '-100%' : '0%' }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-slate-200/70 bg-gradient-to-br from-white/55 to-slate-100/25 opacity-0 transition-all duration-300 group-hover:-translate-x-2 group-hover:opacity-100"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: opening ? '100%' : '0%' }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-slate-200/70 bg-gradient-to-bl from-white/55 to-slate-100/25 opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100"
      />

      {/* Top colorful strip */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5"
        style={{
          background: `linear-gradient(90deg, ${room.accentFrom}, ${room.accentTo})`,
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-2">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${room.accentFrom}, ${room.accentTo})`,
          }}
        >
          <Icon className="h-4.5 w-4.5" strokeWidth={2} />
        </span>

        <span
          className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]"
          style={{
            backgroundColor: room.softBg,
            borderColor: room.border,
            color: room.text,
          }}
        >
          <span>{room.index}</span>
          <DoorOpen className="h-3 w-3" strokeWidth={2} />
        </span>
      </div>

      <div className="relative z-10 mt-4">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
          {room.floor}
        </p>
        <h3 className="mt-0.5 font-display text-[18px] font-bold tracking-[-0.02em] text-[#0F172A]">
          {room.name}
        </h3>
        <p className="mt-1 text-[12.5px] leading-[1.5] text-[#475569]">{room.subtitle}</p>
      </div>

      <div className="relative z-10 mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5">
        <span
          className="font-mono text-[10.5px] font-semibold"
          style={{ color: room.text }}
        >
          Click to open door →
        </span>
      </div>
    </button>
  );
}

export function InteractiveHouse({ onOpenRoom }: InteractiveHouseProps) {
  const upperRooms = HOUSE_ROOMS.filter((r) => r.floor === 'Upper Floor');
  const groundRooms = HOUSE_ROOMS.filter((r) => r.floor === 'Ground Floor');
  const courtyardRoom = HOUSE_ROOMS.find((r) => r.floor === 'Courtyard')!;

  return (
    <section
      id="house"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#EFF6FF]/65 via-[#FAFBFD] to-[#FDF2F8]/55 py-24 sm:py-32"
    >
      {/* Subtle sun glow behind cutaway */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[14%] h-72 w-72 rounded-full opacity-45 blur-[85px]"
        style={{ background: 'radial-gradient(circle, #FDBA74 0%, #F9A8D4 55%, transparent 100%)' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Interactive House"
            title="Walk every floor &"
            accentWord="open any room."
            description="Click any glowing doorway to open an interactive room view—or keep scrolling down to tour the full ground floor, technology room, upper floor, and courtyard."
          />
        </div>

        {/* Architectural Cutaway + Right Vertical Typography (inspired by sample video 00:11-00:13) */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-11"
          >
            {/* Sloped Colorful House Roof */}
            <svg viewBox="0 0 1000 84" className="-mb-1 w-full drop-shadow-[0_12px_20px_rgba(37,99,235,0.18)]" aria-hidden="true">
              <defs>
                <linearGradient id="cutawayRoof" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1E3A8A" />
                  <stop offset="50%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
                <linearGradient id="cutawayTrim" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="35%" stopColor="#7C3AED" />
                  <stop offset="70%" stopColor="#EC4899" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>
              <path d="M12,72 Q260,34 500,8 Q740,34 988,72 L958,82 Q500,52 42,82 Z" fill="url(#cutawayRoof)" />
              <rect x="44" y="74" width="912" height="7" rx="3.5" fill="url(#cutawayTrim)" />
            </svg>

            {/* Two-Floor Architectural Interior Frame */}
            <div className="mx-auto w-[94%] rounded-b-3xl border-x-[6px] border-b-[10px] border-[#CBD5E1]/70 bg-gradient-to-b from-[#FFFDF9] via-[#F8FAFF] to-[#F1F5F9] p-4 shadow-[0_32px_70px_-28px_rgba(15,23,42,0.22)] sm:p-7">
              {/* UPPER FLOOR */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#EC4899] to-[#059669]" />
                    <span>Upper Floor · Next Builds &amp; Study</span>
                  </span>
                  <span className="hidden font-mono text-[10.5px] text-slate-400 sm:inline">
                    LEVEL 02
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {upperRooms.map((room) => (
                    <RoomDoorTile key={room.id} room={room} onOpen={onOpenRoom} />
                  ))}
                </div>
              </div>

              {/* Timber Floor Divider Beam */}
              <div className="my-6 flex items-center gap-3">
                <span className="h-2.5 flex-1 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#FDBA74] to-[#FBCFE8] shadow-inner" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Stairway
                </span>
                <span className="h-2.5 flex-1 rounded-full bg-gradient-to-r from-[#BFDBFE] via-[#DDD6FE] to-[#A7F3D0] shadow-inner" />
              </div>

              {/* GROUND FLOOR */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB]">
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]" />
                    <span>Ground Floor · Projects &amp; Tech Stack</span>
                  </span>
                  <span className="hidden font-mono text-[10.5px] text-slate-400 sm:inline">
                    LEVEL 01
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {groundRooms.map((room) => (
                    <RoomDoorTile key={room.id} room={room} onOpen={onOpenRoom} />
                  ))}
                  <RoomDoorTile room={courtyardRoom} onOpen={onOpenRoom} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Vertical Architectural Typography */}
          <div
            aria-hidden="true"
            className="hidden items-center justify-center lg:col-span-1 lg:flex"
          >
            <span className="vertical-label select-none font-display text-[44px] font-bold tracking-[0.18em] text-slate-200">
              ROOMS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
