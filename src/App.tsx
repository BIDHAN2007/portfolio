import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft, Check, Compass, DoorOpen, Home, Mail, Award, Cloud } from 'lucide-react';
import { PROFILE } from './data/portfolio';
import { World3D, type ZoneId } from './components/World3D';
import { TourModals, type ModalPayload } from './components/TourModals';

const ZONE_META: Record<ZoneId, { title: string; hint: string; accent: string }> = {
  exterior: {
    title: 'Front Courtyard',
    hint: 'Click the PORTFOLIO door or press Explore to step inside · Move cursor to guide the avatar',
    accent: '#2563EB',
  },
  hallway: {
    title: 'Main Corridor',
    hint: 'Scroll down/up to walk the hallway · Click any colorful door to enter its 3D world',
    accent: '#7C3AED',
  },
  projects: {
    title: 'Projects Skyline',
    hint: 'Click any floating billboard card to inspect live demo & details',
    accent: '#1D4ED8',
  },
  achievements: {
    title: 'Achievements Vault',
    hint: 'Click any floating 3D showcase monitor to read credentials & milestones',
    accent: '#D97706',
  },
  about: {
    title: 'About & Skill Sky',
    hint: 'Click any floating colorful balloon to inspect that skill & learning stage',
    accent: '#0891B2',
  },
  contact: {
    title: 'Ocean Pier · Contact',
    hint: 'Click any wooden signpost to open GitHub, copy email, LinkedIn, or send a message',
    accent: '#BE123C',
  },
};

const QUICK_ZONES: { id: ZoneId; label: string; icon: typeof Home }[] = [
  { id: 'exterior', label: 'Door', icon: Home },
  { id: 'hallway', label: 'Hall', icon: DoorOpen },
  { id: 'projects', label: 'Projects', icon: Compass },
  { id: 'achievements', label: 'Awards', icon: Award },
  { id: 'about', label: 'Skills', icon: Cloud },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export function App() {
  const [zone, setZone] = useState<ZoneId>('exterior');
  const [modal, setModal] = useState<ModalPayload>(null);
  const [toast, setToast] = useState<string | null>(null);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.emailPlaceholder);
      setToast(`Copied placeholder email: ${PROFILE.links.emailPlaceholder}`);
    } catch {
      setToast(`Email (placeholder): ${PROFILE.links.emailPlaceholder}`);
    }
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const meta = ZONE_META[zone];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-screen w-screen overflow-hidden bg-[#E8F3FF] text-[#141110]">
        {/* Full-Viewport 3D PBR Colorful House World */}
        <World3D
          zone={zone}
          onZoneChange={setZone}
          onOpenModal={setModal}
          onCopyEmail={handleCopyEmail}
        />

        {/* Top-Left Brand + Back Button inside Sub-Worlds */}
        <div className="pointer-events-none fixed left-4 top-4 z-40 flex items-center gap-2.5 sm:left-6 sm:top-5">
          {zone !== 'exterior' && zone !== 'hallway' ? (
            <button
              type="button"
              onClick={() => setZone('hallway')}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-4 py-2 text-[12.5px] font-semibold text-[#141110] shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4 text-[#2563EB]" />
              <span>Back to Hallway</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setZone('exterior')}
              className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-white/90 px-3.5 py-1.5 shadow-lg backdrop-blur-md"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#EC4899] font-mono text-[11px] font-bold text-white">
                B.
              </span>
              <span className="text-[13px] font-bold tracking-[-0.01em] text-[#0F172A]">
                {PROFILE.name}
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500 sm:inline">
                · {meta.title}
              </span>
            </button>
          )}
        </div>

        {/* Top-Right Compact Room Switcher Pills */}
        <nav
          aria-label="3D house rooms"
          className="fixed right-4 top-4 z-40 hidden items-center gap-1 rounded-full border border-white/80 bg-white/88 p-1 shadow-lg backdrop-blur-md md:flex sm:right-6 sm:top-5"
        >
          {QUICK_ZONES.map((q) => {
            const Icon = q.icon;
            const active = zone === q.id;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setZone(q.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{q.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Contextual Bar + Exterior EXPLORE Button */}
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex flex-col items-center gap-2.5 px-4">
          {zone === 'exterior' && (
            <motion.button
              type="button"
              onClick={() => setZone('hallway')}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-white/70 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] px-7 py-3 text-[13.5px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_14px_34px_-10px_rgba(124,58,237,0.65)]"
            >
              <DoorOpen className="h-4.5 w-4.5" />
              <span>Explore House</span>
            </motion.button>
          )}

          {/* Subtle frosted caption pill */}
          <div className="pointer-events-auto flex max-w-xl items-center gap-2.5 rounded-full border border-white/75 bg-white/88 px-4 py-1.5 text-center shadow-lg backdrop-blur-md">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: meta.accent }}
            />
            <p className="text-[11.5px] font-medium text-[#1E293B] sm:text-[12px]">{meta.hint}</p>
          </div>

          {/* Mobile compact zone bar */}
          <div className="pointer-events-auto flex items-center gap-1 overflow-x-auto rounded-full border border-white/80 bg-white/90 p-1 shadow-lg backdrop-blur-md md:hidden">
            {QUICK_ZONES.map((q) => {
              const active = zone === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setZone(q.id)}
                  className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${
                    active ? 'bg-[#7C3AED] text-white' : 'text-slate-600'
                  }`}
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Copy Email Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="fixed left-1/2 top-20 z-50 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-[12.5px] font-semibold text-emerald-900 shadow-lg"
            >
              <Check className="h-4 w-4 text-emerald-600" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Detail Modals (Project, Skill, Achievement, Contact Message) */}
        <TourModals modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
